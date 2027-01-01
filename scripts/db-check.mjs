import { neon } from "@neondatabase/serverless";

for (const f of [".env.local", ".env"]) {
  try {
    process.loadEnvFile(f);
  } catch {}
}
if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is missing. Add it to .env.local first.");
  process.exit(1);
}
try {
  const sql = neon(process.env.DATABASE_URL);
  const [{ now }] = await sql`select now() as now`;
  const tables = await sql`select table_name from information_schema.tables where table_schema = 'public' order by 1`;
  console.log("Connected to Neon at", now);
  console.log("Tables:", tables.map((t) => t.table_name).join(", ") || "(none yet, run: npm run db:push)");
} catch (e) {
  console.error("Connection failed:", e.message);
  process.exit(1);
}
