import test from "node:test";
import assert from "node:assert/strict";
import crypto from "crypto";
import {
    isMinistralTimestampFresh,
    parseMinistralSignupPayload,
    verifyMinistralSignature,
} from "../ministral-webhook";

const SECRET = "test-secret-not-real";

function sign(body: string, secret = SECRET): string {
    const digest = crypto.createHmac("sha256", secret).update(body, "utf8").digest("hex");
    return `sha256=${digest}`;
}

function validPayload(overrides: Record<string, unknown> = {}) {
    return {
        event: "church.registered",
        event_id: "evt_test_123",
        occurred_at: "2026-12-12T13:00:00Z",
        test: false,
        data: {
            church_id: "church_123",
            church_name: "Igreja Exemplo",
            city: "Telêmaco Borba",
            state: "PR",
            owner: {
                name: "Nome da pessoa",
                email: "pessoa@exemplo.com",
                whatsapp: "+5542999999999",
                whatsapp_opt_in: true,
            },
            plan: "enterprise_trial",
            trial_ends_at: "2027-03-12T13:00:00Z",
            source: "vendas.ministral.app",
        },
        ...overrides,
    };
}

test("verifyMinistralSignature accepts a correct HMAC", () => {
    const body = JSON.stringify(validPayload());
    assert.strictEqual(verifyMinistralSignature(body, sign(body), SECRET), true);
});

test("verifyMinistralSignature rejects tampered body, wrong secret and malformed headers", () => {
    const body = JSON.stringify(validPayload());
    const signature = sign(body);

    assert.strictEqual(verifyMinistralSignature(body + " ", signature, SECRET), false);
    assert.strictEqual(verifyMinistralSignature(body, sign(body, "other-secret"), SECRET), false);
    assert.strictEqual(verifyMinistralSignature(body, null, SECRET), false);
    assert.strictEqual(verifyMinistralSignature(body, "sha256=xyz", SECRET), false);
    assert.strictEqual(verifyMinistralSignature(body, signature.replace("sha256=", ""), SECRET), false);
    assert.strictEqual(verifyMinistralSignature(body, signature, ""), false);
});

test("isMinistralTimestampFresh enforces the 5 minute window", () => {
    const now = 1_800_000_000;
    assert.strictEqual(isMinistralTimestampFresh(String(now), now), true);
    assert.strictEqual(isMinistralTimestampFresh(String(now - 299), now), true);
    assert.strictEqual(isMinistralTimestampFresh(String(now + 299), now), true);
    assert.strictEqual(isMinistralTimestampFresh(String(now - 301), now), false);
    assert.strictEqual(isMinistralTimestampFresh(String(now + 301), now), false);
    assert.strictEqual(isMinistralTimestampFresh(null, now), false);
    assert.strictEqual(isMinistralTimestampFresh("abc", now), false);
    assert.strictEqual(isMinistralTimestampFresh("1800000000.5", now), false);
});

test("parseMinistralSignupPayload accepts the contract payload", () => {
    const result = parseMinistralSignupPayload(validPayload());
    assert.strictEqual(result.ok, true);
    if (!result.ok) return;
    assert.strictEqual(result.value.eventId, "evt_test_123");
    assert.strictEqual(result.value.churchName, "Igreja Exemplo");
    assert.strictEqual(result.value.ownerWhatsapp, "+5542999999999");
    assert.strictEqual(result.value.whatsappOptIn, true);
    assert.strictEqual(result.value.isTest, false);
    assert.strictEqual(result.value.trialEndsAt?.toISOString(), "2027-03-12T13:00:00.000Z");
});

test("parseMinistralSignupPayload accepts whatsapp null and test events", () => {
    const payload = validPayload({ test: true });
    (payload.data.owner as Record<string, unknown>).whatsapp = null;
    delete (payload.data.owner as Record<string, unknown>).whatsapp_opt_in;

    const result = parseMinistralSignupPayload(payload);
    assert.strictEqual(result.ok, true);
    if (!result.ok) return;
    assert.strictEqual(result.value.isTest, true);
    assert.strictEqual(result.value.ownerWhatsapp, null);
    assert.strictEqual(result.value.whatsappOptIn, false);
});

test("parseMinistralSignupPayload rejects missing required fields", () => {
    const cases: Array<[string, unknown]> = [
        ["not an object", "nope"],
        ["wrong event", validPayload({ event: "trial.ending" })],
        ["missing event_id", validPayload({ event_id: "" })],
        ["missing occurred_at", validPayload({ occurred_at: undefined })],
        ["bad occurred_at", validPayload({ occurred_at: "ontem" })],
        ["missing data", validPayload({ data: undefined })],
    ];

    const noChurch = validPayload();
    delete (noChurch.data as Record<string, unknown>).church_name;
    cases.push(["missing church_name", noChurch]);

    const noOwner = validPayload();
    delete (noOwner.data as Record<string, unknown>).owner;
    cases.push(["missing owner", noOwner]);

    const badEmail = validPayload();
    (badEmail.data.owner as Record<string, unknown>).email = "sem-arroba";
    cases.push(["bad email", badEmail]);

    const badWhatsapp = validPayload();
    (badWhatsapp.data.owner as Record<string, unknown>).whatsapp = "42 99999-9999";
    cases.push(["whatsapp not E.164", badWhatsapp]);

    for (const [name, payload] of cases) {
        const result = parseMinistralSignupPayload(payload);
        assert.strictEqual(result.ok, false, `case "${name}" must be rejected`);
        if (!result.ok) assert.ok(result.errors.length > 0, `case "${name}" must explain why`);
    }
});
