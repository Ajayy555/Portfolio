import { readFileSync, existsSync } from "node:fs";

const envPath = new URL("../.env", import.meta.url);
const required = [
  "SUPABASE_URL",
  "SUPABASE_ANON_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
  "VITE_SUPABASE_URL",
  "VITE_SUPABASE_ANON_KEY"
];

function parseEnv() {
  if (!existsSync(envPath)) return {};

  return Object.fromEntries(
    readFileSync(envPath, "utf8")
      .split(/\r?\n/)
      .filter((line) => line && !line.trim().startsWith("#") && line.includes("="))
      .map((line) => {
        const [key, ...rest] = line.split("=");
        return [key.trim(), rest.join("=").trim()];
      })
  );
}

const env = parseEnv();
const supabaseUrl = env.SUPABASE_URL ?? "";
const viteSupabaseUrl = env.VITE_SUPABASE_URL ?? "";

const checks = [
  ["env file exists", existsSync(envPath)],
  ...required.map((key) => [`${key} present`, Boolean(env[key])]),
  ["SUPABASE_URL starts with https://", supabaseUrl.startsWith("https://")],
  ["SUPABASE_URL ends with .supabase.co", supabaseUrl.endsWith(".supabase.co")],
  ["VITE_SUPABASE_URL matches SUPABASE_URL", viteSupabaseUrl === supabaseUrl],
  ["service role is not used as VITE key", env.VITE_SUPABASE_ANON_KEY !== env.SUPABASE_SERVICE_ROLE_KEY],
  ["GROQ_API_KEY present", Boolean(env.GROQ_API_KEY)],
  ["JWT_SECRET changed", Boolean(env.JWT_SECRET && env.JWT_SECRET !== "change-me")],
  ["COOKIE_SECRET changed", Boolean(env.COOKIE_SECRET && env.COOKIE_SECRET !== "change-me")]
];

let failed = 0;

for (const [label, ok] of checks) {
  if (!ok) failed += 1;
  console.log(`${ok ? "PASS" : "FAIL"} ${label}`);
}

if (failed > 0) {
  console.log(`\n${failed} check(s) need attention.`);
  process.exitCode = 1;
} else {
  console.log("\nAll local production-readiness checks passed.");
}
