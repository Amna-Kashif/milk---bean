import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "mb_admin";
const TTL_SECONDS = 60 * 60 * 8; // 8 hours

function secret() {
  const s = process.env.ADMIN_SESSION_SECRET;
  if (!s || s.length < 24) throw new Error("ADMIN_SESSION_SECRET is missing or too short");
  return s;
}

function sign(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

export function adminConfigured() {
  return Boolean(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD_HASH && (process.env.ADMIN_SESSION_SECRET ?? "").length >= 24);
}

/** Verifies email + password against ADMIN_EMAIL / ADMIN_PASSWORD_HASH ("scrypt:<salt>:<hash>"). */
export function verifyCredentials(email: string, password: string) {
  const expectedEmail = process.env.ADMIN_EMAIL ?? "";
  const stored = process.env.ADMIN_PASSWORD_HASH ?? "";
  const [scheme, salt, hash] = stored.split(":");
  if (!expectedEmail || scheme !== "scrypt" || !salt || !hash) return false;
  const emailOk = safeEqual(email.trim().toLowerCase(), expectedEmail.trim().toLowerCase());
  let passOk = false;
  try {
    const derived = scryptSync(password, salt, 64).toString("hex");
    passOk = safeEqual(derived, hash);
  } catch {
    passOk = false;
  }
  return emailOk && passOk;
}

export async function createSession() {
  const exp = Math.floor(Date.now() / 1000) + TTL_SECONDS;
  const payload = Buffer.from(JSON.stringify({ e: process.env.ADMIN_EMAIL, x: exp })).toString("base64url");
  const jar = await cookies();
  jar.set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: TTL_SECONDS,
  });
}

export async function destroySession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  if (!adminConfigured()) return false;
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig || !safeEqual(sig, sign(payload))) return false;
  try {
    const { e, x } = JSON.parse(Buffer.from(payload, "base64url").toString());
    return typeof x === "number" && x > Date.now() / 1000 && e === process.env.ADMIN_EMAIL;
  } catch {
    return false;
  }
}

/** For admin pages: redirects to the login screen when not signed in. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

/** For server actions: throws instead of redirecting, so nothing runs for an unauthenticated caller. */
export async function assertAdmin() {
  if (!(await isAdmin())) throw new Error("Unauthorized");
}
