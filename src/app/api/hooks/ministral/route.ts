import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser, isAdmin } from "@/lib/api-auth";
import { logger } from "@/lib/logger";
import {
    isMinistralTimestampFresh,
    parseMinistralSignupPayload,
    verifyMinistralSignature,
} from "@/lib/ministral-webhook";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Ministral signup webhook receiver + onboarding queue.
 * Contract: docs/MINISTRAL-WEBHOOK.md
 *
 * POST  — called by Ministral on church.registered. Validates HMAC +
 *         timestamp, queues the event and answers 202. Never sends
 *         WhatsApp or e-mail; processing happens outside this route.
 * GET   — admin only (x-api-key or session). Lists queued events.
 * PATCH — admin only. Marks an event PROCESSED / IGNORED / PENDING.
 */

const QUEUE_STATUSES = ["PENDING", "PROCESSED", "TEST", "IGNORED"] as const;
type QueueStatus = (typeof QUEUE_STATUSES)[number];

function json(body: Record<string, unknown>, status: number) {
    return NextResponse.json(body, { status });
}

async function requireAdmin(request: NextRequest) {
    const user = await getAuthenticatedUser(request);
    if (!user) {
        return {
            error: json(
                { status: false, message: "Unauthorized", error: "Unauthorized" },
                401
            ),
        };
    }
    if (!isAdmin(user.role)) {
        return {
            error: json(
                { status: false, message: "Forbidden: admin only", error: "Forbidden" },
                403
            ),
        };
    }
    return { user };
}

export async function POST(request: NextRequest) {
    const secret = process.env.MINISTRAL_WEBHOOK_SECRET;
    if (!secret) {
        // Fail closed: without a configured secret nothing is accepted.
        logger.error("MinistralWebhook", "MINISTRAL_WEBHOOK_SECRET is not configured");
        return json(
            { status: false, message: "Webhook receiver not configured", error: "Not configured" },
            503
        );
    }

    const rawBody = await request.text();

    if (!isMinistralTimestampFresh(request.headers.get("x-ministral-timestamp"))) {
        return json(
            { status: false, message: "Stale or invalid timestamp", error: "Invalid timestamp" },
            401
        );
    }

    if (!verifyMinistralSignature(rawBody, request.headers.get("x-ministral-signature"), secret)) {
        return json(
            { status: false, message: "Invalid signature", error: "Invalid signature" },
            401
        );
    }

    let payload: unknown;
    try {
        payload = JSON.parse(rawBody);
    } catch {
        return json(
            { status: false, message: "Body must be valid JSON", error: "Invalid JSON" },
            400
        );
    }

    const parsed = parseMinistralSignupPayload(payload);
    if (!parsed.ok) {
        return json(
            {
                status: false,
                message: "Invalid payload",
                error: "Invalid payload",
                details: parsed.errors,
            },
            400
        );
    }

    const eventHeader = request.headers.get("x-ministral-event");
    if (eventHeader && eventHeader !== parsed.value.event) {
        return json(
            { status: false, message: "Event header does not match payload", error: "Invalid payload" },
            400
        );
    }

    const data = parsed.value;
    const status: QueueStatus = data.isTest ? "TEST" : "PENDING";

    try {
        const created = await prisma.onboardingEvent.create({
            data: {
                eventId: data.eventId,
                event: data.event,
                churchId: data.churchId,
                churchName: data.churchName,
                city: data.city,
                state: data.state,
                ownerName: data.ownerName,
                ownerEmail: data.ownerEmail,
                ownerWhatsapp: data.ownerWhatsapp,
                whatsappOptIn: data.whatsappOptIn,
                plan: data.plan,
                trialEndsAt: data.trialEndsAt,
                source: data.source,
                payload: payload as object,
                status,
                occurredAt: data.occurredAt,
            },
            select: { id: true, eventId: true, status: true },
        });

        return json(
            { status: true, duplicate: false, data: created },
            202
        );
    } catch (error: unknown) {
        // Unique eventId: a retry of an already-queued event is a duplicate,
        // not an error. Answer 202 so the sender stops retrying.
        const code = (error as { code?: string })?.code;
        if (code === "P2002") {
            const existing = await prisma.onboardingEvent.findUnique({
                where: { eventId: data.eventId },
                select: { id: true, eventId: true, status: true },
            });
            return json(
                { status: true, duplicate: true, data: existing },
                202
            );
        }

        logger.error("MinistralWebhook", "Failed to queue onboarding event:", error);
        return json(
            { status: false, message: "Failed to queue event", error: "Internal error" },
            500
        );
    }
}

export async function GET(request: NextRequest) {
    const { error } = await requireAdmin(request);
    if (error) return error;

    const statusParam = request.nextUrl.searchParams.get("status") || "PENDING";
    if (!QUEUE_STATUSES.includes(statusParam as QueueStatus)) {
        return json(
            { status: false, message: `status must be one of ${QUEUE_STATUSES.join(", ")}`, error: "Invalid status" },
            400
        );
    }

    const limitParam = Number(request.nextUrl.searchParams.get("limit") || "50");
    const limit = Number.isFinite(limitParam)
        ? Math.min(Math.max(Math.trunc(limitParam), 1), 100)
        : 50;

    const events = await prisma.onboardingEvent.findMany({
        where: { status: statusParam },
        orderBy: { receivedAt: "asc" },
        take: limit,
    });

    return json({ status: true, data: events }, 200);
}

export async function PATCH(request: NextRequest) {
    const { error } = await requireAdmin(request);
    if (error) return error;

    let body: { id?: unknown; eventId?: unknown; status?: unknown };
    try {
        body = await request.json();
    } catch {
        return json(
            { status: false, message: "Body must be valid JSON", error: "Invalid JSON" },
            400
        );
    }

    const status = body.status;
    if (typeof status !== "string" || !QUEUE_STATUSES.includes(status as QueueStatus)) {
        return json(
            { status: false, message: `status must be one of ${QUEUE_STATUSES.join(", ")}`, error: "Invalid status" },
            400
        );
    }

    const where =
        typeof body.id === "string" && body.id
            ? { id: body.id }
            : typeof body.eventId === "string" && body.eventId
              ? { eventId: body.eventId }
              : null;
    if (!where) {
        return json(
            { status: false, message: "id or eventId is required", error: "Invalid payload" },
            400
        );
    }

    try {
        const updated = await prisma.onboardingEvent.update({
            where,
            data: {
                status,
                processedAt: status === "PENDING" ? null : new Date(),
            },
        });
        return json({ status: true, data: updated }, 200);
    } catch (error: unknown) {
        const code = (error as { code?: string })?.code;
        if (code === "P2025") {
            return json(
                { status: false, message: "Onboarding event not found", error: "Not found" },
                404
            );
        }
        logger.error("MinistralWebhook", "Failed to update onboarding event:", error);
        return json(
            { status: false, message: "Failed to update event", error: "Internal error" },
            500
        );
    }
}
