import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../src/generated/prisma/client";

function createAdapter() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not set.");
  }

  const url = new URL(databaseUrl);
  return new PrismaMariaDb({
    host: url.hostname,
    port: Number(url.port || 3306),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: url.pathname.replace(/^\//, ""),
  });
}

const prisma = new PrismaClient({ adapter: createAdapter() });

async function main() {
  const skills = [
    "cuisine béninoise",
    "soins du nourrisson",
    "aide aux devoirs",
    "premiers secours",
    "éveil de l'enfant",
  ];
  const languages = ["français", "fon", "yoruba", "anglais"];

  await prisma.$transaction([
    ...skills.map((name) => prisma.skill.upsert({ where: { name }, update: {}, create: { name } })),
    ...languages.map((name) => prisma.language.upsert({ where: { name }, update: {}, create: { name } })),
  ]);
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => prisma.$disconnect());
