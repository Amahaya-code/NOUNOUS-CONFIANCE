import "dotenv/config";
import { randomBytes, scrypt } from "node:crypto";
import { stdin, stdout } from "node:process";
import { createInterface } from "node:readline/promises";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../src/generated/prisma/client";

function readHidden(prompt: string) {
  return new Promise<string>((resolve, reject) => {
    if (!stdin.isTTY || typeof stdin.setRawMode !== "function") {
      reject(new Error("Lance cette commande dans un terminal interactif."));
      return;
    }

    let value = "";
    stdout.write(prompt);
    stdin.setRawMode(true);
    stdin.resume();

    const finish = (error?: Error) => {
      stdin.off("data", onData);
      stdin.setRawMode(false);
      stdout.write("\n");
      if (error) reject(error);
      else resolve(value);
    };

    const onData = (chunk: Buffer) => {
      const input = chunk.toString("utf8");
      for (const character of input) {
        if (character === "\u0003") {
          finish(new Error("Opération annulée."));
          return;
        }
        if (character === "\r" || character === "\n") {
          finish();
          return;
        }
        if (character === "\u007f" || character === "\b") {
          if (value.length > 0) {
            value = value.slice(0, -1);
            stdout.write("\b \b");
          }
          continue;
        }
        if (character >= " " && character !== "\u007f") {
          value += character;
          stdout.write("•");
        }
      }
    };

    stdin.on("data", onData);
  });
}

function hashPassword(password: string) {
  const salt = randomBytes(16);
  return new Promise<string>((resolve, reject) => {
    scrypt(password, salt, 64, (error, hash) => {
      if (error) reject(error);
      else resolve(`scrypt$${salt.toString("base64url")}$${(hash as Buffer).toString("base64url")}`);
    });
  });
}

async function main() {
  const input = createInterface({ input: stdin, output: stdout });
  const email = (await input.question("E-mail du compte ADMIN : ")).trim().toLowerCase();
  input.close();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Adresse e-mail invalide.");
  }

  const password = await readHidden("Nouveau mot de passe (8 caractères minimum, masqué) : ");
  if (password.length < 8) throw new Error("Le mot de passe doit contenir au moins 8 caractères.");
  const confirmation = await readHidden("Confirme le nouveau mot de passe : ");
  if (password !== confirmation) throw new Error("Les deux mots de passe ne correspondent pas.");

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) throw new Error("DATABASE_URL est absent du fichier .env.");
  const url = new URL(databaseUrl);
  const adapter = new PrismaMariaDb({
    host: url.hostname,
    port: Number(url.port || 3306),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: url.pathname.replace(/^\//, ""),
  });
  const prisma = new PrismaClient({ adapter });

  try {
    const result = await prisma.user.updateMany({
      where: { email, role: "ADMIN" },
      data: { passwordHash: await hashPassword(password) },
    });
    if (result.count === 0) throw new Error("Aucun compte ADMIN ne correspond à cette adresse.");
    console.log("Mot de passe admin mis à jour. Connecte-toi sur /connexion/admin.");
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : "Échec de la réinitialisation.");
  process.exitCode = 1;
});
