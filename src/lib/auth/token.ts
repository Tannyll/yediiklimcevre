import { SignJWT } from "jose/jwt/sign";
import { jwtVerify } from "jose/jwt/verify";

export const ADMIN_SESSION_COOKIE = "yediiklim_admin_session";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface AdminSessionPayload {
  readonly email: string;
  readonly role: "admin";
}

function getEncodedSecret(): Uint8Array {
  const configured = process.env.AUTH_SECRET?.trim();
  if (configured && configured.length >= 16) {
    return new TextEncoder().encode(configured);
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("AUTH_SECRET ortam değişkeni üretim ortamında tanımlanmalıdır.");
  }

  return new TextEncoder().encode("yediiklim-dev-only-secret-change-in-production");
}

export async function signAdminSessionToken(payload: AdminSessionPayload): Promise<string> {
  return new SignJWT({ email: payload.email, role: payload.role })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SECONDS}s`)
    .sign(getEncodedSecret());
}

export async function verifyAdminSessionToken(
  token: string | undefined
): Promise<AdminSessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getEncodedSecret(), {
      algorithms: ["HS256"],
    });
    if (typeof payload.email === "string" && payload.role === "admin") {
      return { email: payload.email, role: "admin" };
    }
    return null;
  } catch {
    return null;
  }
}
