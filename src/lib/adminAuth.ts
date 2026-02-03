import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "crypto";

const COOKIE_NAME = "admin_session";
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function getSecret(): string {
  const s = process.env.ADMIN_SECRET;
  if (!s) return "change-me-in-production";
  return s;
}

function sign(payload: string): string {
  const secret = getSecret();
  const hmac = createHmac("sha256", secret).update(payload).digest("hex");
  return `${payload}.${hmac}`;
}

function verify(token: string): boolean {
  const secret = getSecret();
  const i = token.lastIndexOf(".");
  if (i === -1) return false;
  const payload = token.slice(0, i);
  const sig = token.slice(i + 1);
  const expected = createHmac("sha256", secret).update(payload).digest("hex");
  if (sig.length !== expected.length) return false;
  try {
    return timingSafeEqual(Buffer.from(sig, "hex"), Buffer.from(expected, "hex"));
  } catch {
    return false;
  }
}

export async function setAdminCookie(): Promise<void> {
  const payload = JSON.stringify({ t: Date.now(), admin: true });
  const b64 = Buffer.from(payload).toString("base64url");
  const value = sign(b64);
  const c = await cookies();
  c.set(COOKIE_NAME, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60,
    path: "/",
  });
}

export async function clearAdminCookie(): Promise<void> {
  const c = await cookies();
  c.delete(COOKIE_NAME);
}

export async function isAdmin(): Promise<boolean> {
  const c = await cookies();
  const token = c.get(COOKIE_NAME)?.value;
  if (!token) return false;
  if (!verify(token)) return false;
  try {
    const b64 = token.split(".")[0];
    const payload = JSON.parse(Buffer.from(b64, "base64url").toString());
    if (!payload?.t || Date.now() - payload.t > MAX_AGE_MS) return false;
    return true;
  } catch {
    return false;
  }
}

/** For cookie value: payload is base64 of JSON. */
export function createAdminToken(): string {
  const payload = JSON.stringify({ t: Date.now(), admin: true });
  const b64 = Buffer.from(payload).toString("base64url");
  return sign(b64);
}

export function verifyAdminToken(token: string): boolean {
  if (!verify(token)) return false;
  try {
    const b64 = token.split(".")[0];
    const payload = JSON.parse(Buffer.from(b64, "base64url").toString());
    if (!payload?.t || Date.now() - payload.t > MAX_AGE_MS) return false;
    return true;
  } catch {
    return false;
  }
}
