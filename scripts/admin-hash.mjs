// Usage: node scripts/admin-hash.mjs "your password"
// Prints a scrypt hash to put in ADMIN_PASSWORD_HASH. The password itself is never stored.
import { randomBytes, scryptSync } from "node:crypto";

const password = process.argv[2];
if (!password || password.length < 10) {
  console.error('Usage: node scripts/admin-hash.mjs "a password of at least 10 characters"');
  process.exit(1);
}
const salt = randomBytes(16).toString("hex");
const hash = scryptSync(password, salt, 64).toString("hex");
console.log(`scrypt:${salt}:${hash}`);
