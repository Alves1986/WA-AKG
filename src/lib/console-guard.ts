/**
 * Console guard — keep Signal session material out of the logs.
 *
 * The `libsignal` dependency prints the full session entry when a session
 * closes (`console.info("Closing session:", session)` in
 * libsignal/src/session_record.js), which dumps private key material
 * (privKey, rootKey, ephemeral key pairs, registrationId) in plain text
 * into the process logs. The Baileys pino logger level does not affect
 * that call — it goes straight to console.
 *
 * This module wraps console.* once, as early as possible in the server
 * entrypoint, and replaces any call that carries session material with a
 * single redacted line. Everything else passes through untouched, so
 * connection/disconnect logging (including statusCode) keeps working.
 */

const SENSITIVE_KEYS = new Set([
    "privKey",
    "rootKey",
    "ephemeralKeyPair",
    "currentRatchet",
    "signedIdentityKey",
    "noiseKey",
    "advSecretKey",
    "identityKey",
    "signedPreKey",
    "baseKey",
    "remoteIdentityKey",
    "lastRemoteEphemeralKey",
]);

const SENSITIVE_TEXT = /Closing session|SessionEntry|privKey|rootKey|ephemeralKeyPair|signedIdentityKey|noiseKey|advSecretKey/;

function hasSensitiveKeys(value: unknown, depth: number): boolean {
    if (depth > 3 || value === null || typeof value !== "object") return false;
    if (value instanceof Error) return false;
    for (const [key, nested] of Object.entries(value as Record<string, unknown>)) {
        if (SENSITIVE_KEYS.has(key)) return true;
        if (hasSensitiveKeys(nested, depth + 1)) return true;
    }
    return false;
}

function carriesSessionMaterial(args: unknown[]): boolean {
    return args.some((arg) => {
        if (typeof arg === "string") return SENSITIVE_TEXT.test(arg);
        return hasSensitiveKeys(arg, 0);
    });
}

const globalFlag = globalThis as unknown as { __waAkgConsoleGuard?: boolean };

if (!globalFlag.__waAkgConsoleGuard) {
    globalFlag.__waAkgConsoleGuard = true;
    const methods = ["log", "info", "warn", "error", "debug"] as const;
    for (const method of methods) {
        const original = console[method].bind(console);
        console[method] = (...args: unknown[]) => {
            if (carriesSessionMaterial(args)) {
                original("[redacted] Signal session material suppressed from logs");
                return;
            }
            original(...args);
        };
    }
}

export {};
