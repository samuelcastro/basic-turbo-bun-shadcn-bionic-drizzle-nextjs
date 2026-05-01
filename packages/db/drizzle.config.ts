import path from "node:path"
import { fileURLToPath } from "node:url"
import { defineConfig } from "drizzle-kit"

const isLocal = !process.env.DATABASE_URL

const configDir = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(configDir, "..", "..")
const localDbPath = path.join(repoRoot, "apps", "web", "test.db")

export default defineConfig({
  schema: "./packages/db/src/drizzle-schema.ts",
  out: "./packages/db/drizzle",
  dialect: isLocal ? "sqlite" : "turso",
  dbCredentials: isLocal
    ? { url: `file:${localDbPath}` }
    : {
        url: process.env.DATABASE_URL!,
        authToken: process.env.DATABASE_AUTH_TOKEN!,
      },
})
