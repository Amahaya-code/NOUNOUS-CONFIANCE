import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

async function authorizeAdmin() {
  const user = await getSessionUser();
  return user?.role === "ADMIN" ? user : null;
}

export async function GET() {
  const admin = await authorizeAdmin();
  if (!admin) return NextResponse.json({ error: "Accès administrateur requis." }, { status: 403 });

  const accounts = await prisma.user.findMany({
    where: { accountStatus: "PENDING", role: { in: ["PARENT", "NANNY"] } },
    orderBy: { createdAt: "asc" },
    select: { id: true, name: true, email: true, phone: true, role: true, createdAt: true, nannyProfile: { select: { district: true, hourlyRate: true } } },
  });
  return NextResponse.json({ accounts });
}

export async function PATCH(request: Request) {
  const admin = await authorizeAdmin();
  if (!admin) return NextResponse.json({ error: "Accès administrateur requis." }, { status: 403 });

  let body: { id?: unknown; status?: unknown; note?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Données invalides." }, { status: 400 });
  }

  const id = Number(body.id);
  const status = body.status;
  const note = typeof body.note === "string" ? body.note.trim().slice(0, 2000) : "";
  if (!Number.isInteger(id) || id < 1 || (status !== "APPROVED" && status !== "REJECTED")) {
    return NextResponse.json({ error: "Décision invalide." }, { status: 400 });
  }
  if (status === "REJECTED" && note.length < 3) {
    return NextResponse.json({ error: "Ajoutez une note pour expliquer le refus." }, { status: 400 });
  }

  const result = await prisma.user.updateMany({
    where: { id, accountStatus: "PENDING", role: { in: ["PARENT", "NANNY"] } },
    data: { accountStatus: status, accountReviewNote: note || null, accountReviewedAt: new Date(), accountReviewedById: admin.id },
  });
  if (result.count === 0) return NextResponse.json({ error: "Ce compte a déjà été traité ou n’existe pas." }, { status: 404 });
  return NextResponse.json({ success: true });
}
