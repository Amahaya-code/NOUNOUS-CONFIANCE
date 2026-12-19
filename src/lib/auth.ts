import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

const SESSION_COOKIE = "nk_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 14;

export type PublicUser = {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  role: "PARENT" | "NANNY" | "ADMIN";
};

function scryptAsync(password: string, salt: Buffer, keyLength: number) {
  return new Promise<Buffer>((resolve, reject) => {
    scrypt(password, salt, keyLength, (error, key) => error ? reject(error) : resolve(key as Buffer));
  });
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const hash = await scryptAsync(password, salt, 64);
  return `scrypt$${salt.toString("base64url")}$${hash.toString("base64url")}`;
}

export async function verifyPassword(password: string, storedHash: string) {
  const [algorithm, saltText, hashText] = storedHash.split("$");
  if (algorithm !== "scrypt" || !saltText || !hashText) return false;
  try {
    const expected = Buffer.from(hashText, "base64url");
    const actual = await scryptAsync(password, Buffer.from(saltText, "base64url"), expected.length);
    return actual.length === expected.length && timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
}

function digestToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function createSession(userId: number) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1000);
  await prisma.session.create({ data: { tokenHash: digestToken(token), userId, expiresAt } });
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function destroySession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (token) await prisma.session.deleteMany({ where: { tokenHash: digestToken(token) } });
  cookieStore.delete(SESSION_COOKIE);
}

export async function getSessionUser(): Promise<PublicUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const session = await prisma.session.findUnique({
    where: { tokenHash: digestToken(token) },
    select: {
      expiresAt: true,
      user: { select: { id: true, name: true, email: true, phone: true, role: true, accountStatus: true } },
    },
  });
  if (!session) return null;
  if (session.expiresAt <= new Date()) {
    await prisma.session.deleteMany({ where: { tokenHash: digestToken(token) } });
    cookieStore.delete(SESSION_COOKIE);
    return null;
  }
  if (session.user.accountStatus !== "APPROVED" && session.user.role !== "ADMIN") {
    await prisma.session.deleteMany({ where: { tokenHash: digestToken(token) } });
    cookieStore.delete(SESSION_COOKIE);
    return null;
  }
  const { accountStatus: _accountStatus, ...user } = session.user;
  return user;
}

export async function requireRole(...roles: PublicUser["role"][]) {
  const user = await getSessionUser();
  if (!user) redirect("/connexion");
  if (!roles.includes(user.role)) redirect("/");
  return user;
}
