import { NextResponse } from "next/server";
import { createSession, verifyPassword } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: { identifier?: unknown; password?: unknown; requiredRole?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Données invalides." }, { status: 400 });
  }

  const identifier = typeof body.identifier === "string" ? body.identifier.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!identifier || !password) return NextResponse.json({ error: "Saisissez votre identifiant et votre mot de passe." }, { status: 400 });

  const normalizedEmail = identifier.includes("@") ? identifier.toLowerCase() : null;
  const normalizedPhone = identifier.replace(/[\s().-]/g, "");
  const user = await prisma.user.findFirst({
    where: normalizedEmail ? { email: normalizedEmail } : { phone: normalizedPhone },
    select: { id: true, name: true, email: true, phone: true, role: true, accountStatus: true, passwordHash: true },
  });
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return NextResponse.json({ error: "Identifiant ou mot de passe incorrect." }, { status: 401 });
  }
  if (user.accountStatus === "PENDING" && user.role !== "ADMIN") {
    return NextResponse.json({ error: "Votre compte est en attente de validation par l’administrateur." }, { status: 403 });
  }
  if (user.accountStatus === "REJECTED" && user.role !== "ADMIN") {
    return NextResponse.json({ error: "Votre demande de compte a été refusée. Contactez l’équipe Kankpe." }, { status: 403 });
  }
  if (body.requiredRole === "ADMIN" && user.role !== "ADMIN") {
    return NextResponse.json({ error: "Ce compte n’a pas les droits administrateur." }, { status: 403 });
  }

  await createSession(user.id);
  const { passwordHash: _passwordHash, accountStatus: _accountStatus, ...publicUser } = user;
  return NextResponse.json({ user: publicUser });
}
