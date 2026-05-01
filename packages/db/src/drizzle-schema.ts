/**
 * Drizzle schema for migration tooling.
 * Mirrors the SQL DDL in schema.ts. Used by drizzle-kit to generate migrations.
 * Application queries continue using raw libsql + Zod validation.
 */
import { sql } from "drizzle-orm"
import {
  index,
  integer,
  real,
  sqliteTable,
  text,
  unique,
} from "drizzle-orm/sqlite-core"

export const threads = sqliteTable("threads", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  description: text("description").notNull(),
  createdAt: text("created_at").default(sql`(datetime('now'))`),
  updatedAt: text("updated_at").default(sql`(datetime('now'))`),
})