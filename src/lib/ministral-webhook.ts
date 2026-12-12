import crypto from "crypto";

/**
 * Ministral signup webhook: pure validation helpers.
 *
 * Contract: docs/MINISTRAL-WEBHOOK.md
 * The receiver route (src/app/api/hooks/ministral/route.ts) only queues the
 * event; it never sends WhatsApp or e-mail messages.
 */

export const MINISTRAL_SIGNUP_EVENT = "church.registered";
export const MINISTRAL_TIMESTAMP_TOLERANCE_SECONDS = 5 * 60;

export interface MinistralSignupData {
    eventId: string;
    event: string;
    occurredAt: Date;
    isTest: boolean;
    churchId: string;
    churchName: string;
    city: string | null;
    state: string | null;
    ownerName: string;
    ownerEmail: string;
    ownerWhatsapp: string | null;
    whatsappOptIn: boolean;
    plan: string | null;
    trialEndsAt: Date | null;
    source: string | null;
}

export type MinistralPayloadResult =
    | { ok: true; value: MinistralSignupData }
    | { ok: false; errors: string[] };

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requiredString(
    record: Record<string, unknown>,
    field: string,
    errors: string[],
    label = field
): string {
    const value = record[field];
    if (typeof value !== "string" || value.trim() === "") {
        errors.push(`${label} is required`);
        return "";
    }
    return value.trim();
}

function optionalString(
    record: Record<string, unknown>,
    field: string,
    errors: string[],
    label = field
): string | null {
    const value = record[field];
    if (value === undefined || value === null || value === "") return null;
    if (typeof value !== "string") {
        errors.push(`${label} must be a string`);
        return null;
    }
    return value.trim();
}

function optionalDate(
    record: Record<string, unknown>,
    field: string,
    errors: string[],
    label = field
): Date | null {
    const value = record[field];
    if (value === undefined || value === null || value === "") return null;
    if (typeof value !== "string") {
        errors.push(`${label} must be an ISO date string`);
        return null;
    }
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
        errors.push(`${label} must be a valid ISO date`);
        return null;
    }
    return date;
}

/**
 * Verify `X-Ministral-Signature: sha256=<hex HMAC-SHA256 of the raw body>`.
 * Returns false for any malformed header; comparison is constant-time.
 */
export function verifyMinistralSignature(
    rawBody: string,
    signatureHeader: string | null,
    secret: string
): boolean {
    if (!signatureHeader || !secret) return false;

    const match = /^sha256=([0-9a-fA-F]{64})$/.exec(signatureHeader.trim());
    if (!match) return false;

    const expected = crypto
        .createHmac("sha256", secret)
        .update(rawBody, "utf8")
        .digest();
    const provided = Buffer.from(match[1], "hex");

    return (
        provided.length === expected.length &&
        crypto.timingSafeEqual(provided, expected)
    );
}

/**
 * Verify `X-Ministral-Timestamp` (unix seconds) is within the tolerance
 * window, to limit replay of captured requests.
 */
export function isMinistralTimestampFresh(
    timestampHeader: string | null,
    nowSeconds: number = Math.floor(Date.now() / 1000),
    toleranceSeconds: number = MINISTRAL_TIMESTAMP_TOLERANCE_SECONDS
): boolean {
    if (!timestampHeader) return false;
    if (!/^\d+$/.test(timestampHeader.trim())) return false;

    const timestamp = Number(timestampHeader.trim());
    if (!Number.isSafeInteger(timestamp)) return false;

    return Math.abs(nowSeconds - timestamp) <= toleranceSeconds;
}

/**
 * Validate a parsed JSON payload against the church.registered contract.
 * Unknown extra fields are ignored (kept only in the stored raw payload).
 */
export function parseMinistralSignupPayload(
    payload: unknown
): MinistralPayloadResult {
    const errors: string[] = [];

    if (!isRecord(payload)) {
        return { ok: false, errors: ["payload must be a JSON object"] };
    }

    const event = requiredString(payload, "event", errors);
    if (event && event !== MINISTRAL_SIGNUP_EVENT) {
        errors.push(`event must be ${MINISTRAL_SIGNUP_EVENT}`);
    }

    const eventId = requiredString(payload, "event_id", errors);
    const occurredAt = optionalDate(payload, "occurred_at", errors);
    if (!occurredAt && !errors.some((e) => e.startsWith("occurred_at"))) {
        errors.push("occurred_at is required");
    }

    let isTest = false;
    if (payload.test !== undefined) {
        if (typeof payload.test !== "boolean") {
            errors.push("test must be a boolean");
        } else {
            isTest = payload.test;
        }
    }

    const data = payload.data;
    if (!isRecord(data)) {
        errors.push("data is required");
        return { ok: false, errors };
    }

    const churchId = requiredString(data, "church_id", errors, "data.church_id");
    const churchName = requiredString(data, "church_name", errors, "data.church_name");
    const city = optionalString(data, "city", errors, "data.city");
    const state = optionalString(data, "state", errors, "data.state");
    const plan = optionalString(data, "plan", errors, "data.plan");
    const source = optionalString(data, "source", errors, "data.source");
    const trialEndsAt = optionalDate(data, "trial_ends_at", errors, "data.trial_ends_at");

    const owner = data.owner;
    if (!isRecord(owner)) {
        errors.push("data.owner is required");
        return { ok: false, errors };
    }

    const ownerName = requiredString(owner, "name", errors, "data.owner.name");
    const ownerEmail = requiredString(owner, "email", errors, "data.owner.email");
    if (ownerEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ownerEmail)) {
        errors.push("data.owner.email must be a valid e-mail");
    }

    const ownerWhatsapp = optionalString(owner, "whatsapp", errors, "data.owner.whatsapp");
    if (ownerWhatsapp && !/^\+[1-9]\d{7,14}$/.test(ownerWhatsapp)) {
        errors.push("data.owner.whatsapp must be in E.164 format");
    }

    let whatsappOptIn = false;
    if (owner.whatsapp_opt_in !== undefined) {
        if (typeof owner.whatsapp_opt_in !== "boolean") {
            errors.push("data.owner.whatsapp_opt_in must be a boolean");
        } else {
            whatsappOptIn = owner.whatsapp_opt_in;
        }
    }

    if (errors.length > 0 || !occurredAt) {
        return { ok: false, errors };
    }

    return {
        ok: true,
        value: {
            eventId,
            event,
            occurredAt,
            isTest,
            churchId,
            churchName,
            city,
            state,
            ownerName,
            ownerEmail,
            ownerWhatsapp,
            whatsappOptIn,
            plan,
            trialEndsAt,
            source,
        },
    };
}
