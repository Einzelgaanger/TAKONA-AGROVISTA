/**
 * Backend script to provision invite-only admin users in Supabase Auth.
 * Usage:
 *   node scripts/create-admin-users.mjs email1@example.com:Password123! email2@example.com:Password456!
 */
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

// Load .env.local
const envPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceRoleKey || serviceRoleKey.includes("PASTE_YOUR")) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local"
  );
  process.exit(1);
}

const args = process.argv.slice(2);
if (args.length === 0) {
  console.error(
    "Usage: node scripts/create-admin-users.mjs email1@domain.com:Password123! ..."
  );
  process.exit(1);
}

const supabase = createClient(url, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

for (const entry of args) {
  const sep = entry.indexOf(":");
  if (sep === -1) {
    console.error(`Skipping invalid entry (expected email:password): ${entry}`);
    continue;
  }
  const email = entry.slice(0, sep).trim();
  const password = entry.slice(sep + 1);

  const { data, error } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });

  if (error) {
    console.error(`Failed to create ${email}: ${error.message}`);
  } else {
    console.log(`Created admin user: ${data.user.email} (id: ${data.user.id})`);
  }
}
