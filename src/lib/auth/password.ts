import crypto from "node:crypto";

function safeEqualStrings(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyScryptHash(plainPassword: string, storedHash: string): boolean {
  const delimiter = storedHash.includes(":") ? ":" : "$";
  const parts = storedHash.split(delimiter);
  if (parts.length !== 3 || parts[0] !== "scrypt") {
    return false;
  }

  const [, salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;

  const expectedBuffer = Buffer.from(expectedHex, "hex");
  const derivedBuffer = crypto.scryptSync(plainPassword, salt, expectedBuffer.length);
  if (derivedBuffer.length !== expectedBuffer.length) return false;

  return crypto.timingSafeEqual(derivedBuffer, expectedBuffer);
}

export function isAdminAuthConfigured(): boolean {
  const hasEmail = Boolean(process.env.ADMIN_EMAIL?.trim());
  const hasHash = Boolean(process.env.ADMIN_PASSWORD_HASH?.trim());
  const hasDevPassword =
    process.env.NODE_ENV !== "production" && Boolean(process.env.ADMIN_PASSWORD?.trim());
  const hasSecret =
    process.env.NODE_ENV !== "production" ||
    (process.env.AUTH_SECRET?.trim().length ?? 0) >= 16;

  return hasEmail && hasSecret && (hasHash || hasDevPassword);
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const expectedEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const normalizedInputEmail = email.trim().toLowerCase();

  if (!expectedEmail || !normalizedInputEmail || !password) {
    return false;
  }

  const emailMatches = safeEqualStrings(normalizedInputEmail, expectedEmail);
  const storedHash = process.env.ADMIN_PASSWORD_HASH?.trim();

  if (storedHash) {
    const passwordMatches = verifyScryptHash(password, storedHash);
    return emailMatches && passwordMatches;
  }

  if (process.env.NODE_ENV !== "production") {
    const devPassword = process.env.ADMIN_PASSWORD?.trim();
    if (!devPassword) return false;
    return emailMatches && safeEqualStrings(password, devPassword);
  }

  return false;
}
