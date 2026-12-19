import { NextResponse } from "next/server";
import { hashPassword } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

const allowedSkills = ["cuisine béninoise", "soins du nourrisson", "aide aux devoirs", "premiers secours", "éveil de l'enfant"];
const allowedLanguages = ["français", "fon", "yoruba", "anglais"];

function normalizePhone(value: unknown) {
  if (typeof value !== "string") return null;
  const compact = value.trim().replace(/[\s().-]/g, "");
  return compact || null;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Données invalides." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const emailValue = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const email = emailValue || null;
  const phone = normalizePhone(body.phone);
  const password = typeof body.password === "string" ? body.password : "";
  const role = body.role;

  if (name.length < 2 || name.length > 100) return NextResponse.json({ error: "Indiquez votre nom complet." }, { status: 400 });
  if (!email && !phone) return NextResponse.json({ error: "Ajoutez un e-mail ou un numéro de téléphone." }, { status: 400 });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Adresse e-mail invalide." }, { status: 400 });
  if (phone && !/^\+?[0-9]{8,15}$/.test(phone)) return NextResponse.json({ error: "Numéro de téléphone invalide." }, { status: 400 });
  if (password.length < 8 || password.length > 200) return NextResponse.json({ error: "Le mot de passe doit contenir au moins 8 caractères." }, { status: 400 });
  if (role !== "PARENT" && role !== "NANNY") return NextResponse.json({ error: "Type de compte invalide." }, { status: 400 });

  const existing = await prisma.user.findFirst({ where: { OR: [...(email ? [{ email }] : []), ...(phone ? [{ phone }] : [])] }, select: { id: true } });
  if (existing) return NextResponse.json({ error: "Un compte utilise déjà cet e-mail ou ce téléphone." }, { status: 409 });

  let nannyProfile;
  if (role === "NANNY") {
    const district = typeof body.district === "string" ? body.district.trim() : "";
    const hourlyRate = Number(body.hourlyRate);
    const bio = typeof body.bio === "string" ? body.bio.trim().slice(0, 5000) : "";
    const videoUrl = typeof body.videoUrl === "string" ? body.videoUrl.trim() : "";
    if (!district || district.length > 100 || !Number.isInteger(hourlyRate) || hourlyRate < 500 || hourlyRate > 100000) {
      return NextResponse.json({ error: "Vérifiez le quartier et le tarif horaire." }, { status: 400 });
    }
    if (videoUrl && !/^https?:\/\//i.test(videoUrl)) return NextResponse.json({ error: "Le lien vidéo doit commencer par http:// ou https://." }, { status: 400 });

    const submittedSkills = Array.isArray(body.skills) ? body.skills.filter((item): item is string => typeof item === "string").map((item) => item.trim().toLocaleLowerCase("fr").replace(/[’‘]/g, "'")).filter((item) => allowedSkills.includes(item)) : [];
    const submittedLanguages = Array.isArray(body.languages) ? body.languages.filter((item): item is string => typeof item === "string").map((item) => item.trim().toLocaleLowerCase("fr")).filter((item) => allowedLanguages.includes(item)) : [];
    const skillRows = await Promise.all(submittedSkills.map((name) => prisma.skill.upsert({ where: { name }, update: {}, create: { name } })));
    const languageRows = await Promise.all(submittedLanguages.map((name) => prisma.language.upsert({ where: { name }, update: {}, create: { name } })));
    nannyProfile = { district, hourlyRate, ...(bio ? { bio } : {}), ...(videoUrl ? { videoUrl } : {}), skills: { connect: skillRows.map(({ id }) => ({ id })) }, languages: { connect: languageRows.map(({ id }) => ({ id })) } };
  }

  try {
    const user = await prisma.user.create({
      data: {
        name,
        email,
        phone,
        passwordHash: await hashPassword(password),
        role,
        accountStatus: "PENDING",
        ...(nannyProfile ? { nannyProfile: { create: nannyProfile } } : {}),
      },
      select: { id: true, name: true, email: true, phone: true, role: true },
    });
    return NextResponse.json({ user, pendingApproval: true }, { status: 201 });
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002") {
      return NextResponse.json({ error: "Un compte utilise déjà cet e-mail ou ce téléphone." }, { status: 409 });
    }
    console.error("Registration failed", error);
    return NextResponse.json({ error: "Impossible de créer le compte pour le moment." }, { status: 500 });
  }
}
