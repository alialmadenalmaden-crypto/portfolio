import crypto from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "portfolio_admin_session";

function getAdminSecret(): string {
  return process.env.ADMIN_PASSWORD || "ali2026";
}

function getAllowedIdentifiers(): string[] {
  const candidates = [
    process.env.ADMIN_USERNAME,
    process.env.ADMIN_EMAIL,
  ]
    .map((v) => (v || "").trim().toLowerCase())
    .filter(Boolean);
  return candidates;
}

function signToken(secret: string): string {
  return crypto
    .createHmac("sha256", secret)
    .update("portfolio-admin-verified-v1")
    .digest("hex");
}

export function verifyPassword(input: string): boolean {
  const expected = getAdminSecret();
  if (!input || input.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(input), Buffer.from(expected));
}

export function verifyAdminCredentials(
  identifier: string,
  password: string
): boolean {
  const cleanIdentifier = (identifier || "").trim().toLowerCase();
  if (!cleanIdentifier) return false;

  const allowed = getAllowedIdentifiers();
  if (allowed.length > 0 && !allowed.includes(cleanIdentifier)) {
    return false;
  }

  return verifyPassword(password);
}

export function createSessionToken(): string {
  return signToken(getAdminSecret());
}

export async function isAdminAuthenticated(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;
    if (!token) return false;
    const expected = signToken(getAdminSecret());
    if (token.length !== expected.length) return false;
    return crypto.timingSafeEqual(Buffer.from(token), Buffer.from(expected));
  } catch {
    return false;
  }
}

export { COOKIE_NAME };
