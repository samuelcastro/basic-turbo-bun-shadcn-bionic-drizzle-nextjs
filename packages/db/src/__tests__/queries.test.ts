import { test, expect, describe, beforeEach } from "bun:test"
import { createClient } from "@libsql/client"
import { readFileSync } from "node:fs"
import { resolve, dirname } from "node:path"
import { fileURLToPath } from "node:url"

const MIGRATION_SQL = readFileSync(
  resolve(
    dirname(fileURLToPath(import.meta.url)),
    "../../drizzle/20260414003712_youthful_oracle/migration.sql",
  ),
  "utf-8",
)

async function createTables(db: ReturnType<typeof createClient>) {
  for (const stmt of MIGRATION_SQL.split("--> statement-breakpoint")) {
    const sql = stmt.trim()
    if (sql) await db.execute(sql)
  }
}
import {
  insertThread,
  getThreads,
  updateThreadStatus,
  getCommunityByName,
  upsertCommunity,
} from "../queries"

function createTestDb() {
  return createClient({ url: ":memory:" })
}

/** Base thread fields required by insertThread. Override per test. */
const BASE_THREAD = {
  fullContent: "",
  commentCount: 0,
  upvotes: 0,
  ageInDays: 0,
  isArchived: false,
  isLocked: false,
  llmRelevance: 0,
  llmOpportunity: 0,
  llmRisk: 0,
  llmFreshness: 0,
  llmReasoning: "",
  canReply: true,
} as const

describe("Thread queries", () => {
  let db: ReturnType<typeof createClient>

  beforeEach(async () => {
    db = createTestDb()
    await createTables(db)
  })

  test("insertThread stores and returns id", async () => {
    const id = await insertThread(db, {
      ...BASE_THREAD,
      url: "https://reddit.com/r/test/comments/abc/test",
      title: "Test Thread",
      snippet: "A test",
      platform: "reddit",
      community: "r/test",
      keyword: "test",
      keywordCategory: "exact",
      position: 1,
      date: "2026-04-01",
      keywordScore: 0.9,
      communityFit: 0.8,
      communityRisk: "low",
      ruleRisk: "low",
      publishSuitability: 85,
      priority: "P1",
      mentionLevel: "indirect",
      status: "discovered",
    })
    expect(id).toBeGreaterThan(0)
  })

  test("insertThread deduplicates by URL", async () => {
    const thread = {
      ...BASE_THREAD,
      url: "https://reddit.com/r/test/comments/abc/dup",
      title: "Original",
      snippet: "",
      platform: "reddit" as const,
      community: "r/test",
      keyword: "test",
      keywordCategory: "",
      position: 1,
      date: "",
      keywordScore: 0.5,
      communityFit: 0.5,
      communityRisk: "medium" as const,
      ruleRisk: "medium" as const,
      publishSuitability: 50,
      priority: "P2" as const,
      mentionLevel: "none" as const,
      status: "discovered" as const,
    }

    const id1 = await insertThread(db, thread)
    const id2 = await insertThread(db, { ...thread, title: "Duplicate" })
    expect(id1).toBe(id2)

    const threads = await getThreads(db)
    expect(threads).toHaveLength(1)
    expect(threads[0]?.title).toBe("Original")
  })

  test("getThreads filters by keyword", async () => {
    await insertThread(db, {
      ...BASE_THREAD,
      url: "https://example.com/1",
      title: "AI Planner",
      snippet: "",
      platform: "reddit",
      community: "r/test",
      keyword: "ai planner",
      keywordCategory: "",
      position: 1,
      date: "",
      keywordScore: 0.9,
      communityFit: 0.8,
      communityRisk: "low",
      ruleRisk: "low",
      publishSuitability: 80,
      priority: "P1",
      mentionLevel: "indirect",
      status: "discovered",
    })
    await insertThread(db, {
      ...BASE_THREAD,
      url: "https://example.com/2",
      title: "Travel Tips",
      snippet: "",
      platform: "reddit",
      community: "r/test",
      keyword: "travel tips",
      keywordCategory: "",
      position: 2,
      date: "",
      keywordScore: 0.5,
      communityFit: 0.5,
      communityRisk: "medium",
      ruleRisk: "medium",
      publishSuitability: 50,
      priority: "P2",
      mentionLevel: "none",
      status: "discovered",
    })

    const aiResults = await getThreads(db, { keyword: "ai planner" })
    expect(aiResults).toHaveLength(1)
    expect(aiResults[0]?.title).toBe("AI Planner")
  })

  test("updateThreadStatus changes status", async () => {
    const id = await insertThread(db, {
      ...BASE_THREAD,
      url: "https://example.com/status",
      title: "Status Test",
      snippet: "",
      platform: "reddit",
      community: "r/test",
      keyword: "test",
      keywordCategory: "",
      position: 1,
      date: "",
      keywordScore: 0.5,
      communityFit: 0.5,
      communityRisk: "medium",
      ruleRisk: "medium",
      publishSuitability: 50,
      priority: "P2",
      mentionLevel: "none",
      status: "discovered",
    })

    await updateThreadStatus(db, id, "drafted")
    const threads = await getThreads(db, { status: "drafted" })
    expect(threads).toHaveLength(1)
  })
})

describe("Community queries", () => {
  let db: ReturnType<typeof createClient>

  beforeEach(async () => {
    db = createTestDb()
    await createTables(db)
  })

  test("upsertCommunity creates and retrieves", async () => {
    await upsertCommunity(db, {
      platform: "reddit",
      name: "r/TravelHacks",
      discoveryFit: { PLANNER: 0.95 },
      communityRisk: "low",
      ruleRisk: "low",
      postingMode: "manual_review",
      mentionPolicyDefault: "indirect",
      antiAiSentiment: false,
      notes: "Test community",
    })

    const profile = await getCommunityByName(db, "r/TravelHacks")
    expect(profile).not.toBeNull()
    expect(profile?.communityRisk).toBe("low")
    expect(profile?.discoveryFit.PLANNER).toBe(0.95)
  })

  test("getCommunityByName returns null for unknown", async () => {
    const profile = await getCommunityByName(db, "r/nonexistent")
    expect(profile).toBeNull()
  })

  test("upsertCommunity updates existing", async () => {
    await upsertCommunity(db, {
      platform: "reddit",
      name: "r/test",
      discoveryFit: {},
      communityRisk: "low",
      ruleRisk: "low",
      postingMode: "manual_review",
      mentionPolicyDefault: "none",
      antiAiSentiment: false,
      notes: "v1",
    })

    await upsertCommunity(db, {
      platform: "reddit",
      name: "r/test",
      discoveryFit: { AI: 0.9 },
      communityRisk: "high",
      ruleRisk: "high",
      postingMode: "monitor_only",
      mentionPolicyDefault: "none",
      antiAiSentiment: true,
      notes: "v2",
    })

    const profile = await getCommunityByName(db, "r/test")
    expect(profile?.communityRisk).toBe("high")
    expect(profile?.notes).toBe("v2")
  })
})
