import { createHash } from "node:crypto";

// sha256("klok"): used when no TEAM_PASSWORD secret is set, so the blog works out of the box.
const DEFAULT_HASH = "22fb3403d818c41f03db1cf1bedfb95e56bd17d076641e647fb77a06bd6cd420";

// Build-time only: reads TEAM_PASSWORD from .env / CI secrets and ships a hash, never plaintext.
export function getPasswordHash(): string {
  const password = import.meta.env.TEAM_PASSWORD ?? process.env.TEAM_PASSWORD;
  if (!password) return DEFAULT_HASH;
  return createHash("sha256").update(password).digest("hex");
}
