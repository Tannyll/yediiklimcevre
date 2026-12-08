#!/usr/bin/env node
import crypto from "node:crypto";

const password = process.argv[2];
if (!password || password.length < 8) {
  console.error('Kullanım: node scripts/hash-password.mjs "EnAz8KarakterGucluSifre"');
  process.exit(1);
}

const salt = crypto.randomBytes(16).toString("hex");
const derived = crypto.scryptSync(password, salt, 64).toString("hex");
console.log("\nAşağıdaki değeri .env.local veya Vercel Environment Variables içine yapıştırın:\n");
console.log(`ADMIN_PASSWORD_HASH=scrypt:${salt}:${derived}\n`);
