import { test, expect, describe } from "bun:test"
import { Thread, CommunityProfile, SerperResponse } from "../schema"

describe("Thread schema", () => {
  test("validates a valid thread", () => {
    const result = Thread.safeParse({
      url: "https://www.reddit.com/r/travel/comments/abc123/test",
      title: "Best AI trip planner?",
      platform: "reddit",
      community: "r/travel",
      keyword: "ai trip planner",
    })
    expect(result.success).toBe(true)
  })

  test("rejects thread with missing URL", () => {
    const result = Thread.safeParse({
      title: "Test",
      platform: "reddit",
      community: "r/travel",
      keyword: "test",
    })
    expect(result.success).toBe(false)
  })

  test("rejects thread with invalid URL", () => {
    const result = Thread.safeParse({
      url: "not-a-url",
      title: "Test",
      platform: "reddit",
      community: "r/travel",
      keyword: "test",
    })
    expect(result.success).toBe(false)
  })

  test("rejects thread with invalid platform", () => {
    const result = Thread.safeParse({
      url: "https://example.com",
      title: "Test",
      platform: "twitter",
      community: "test",
      keyword: "test",
    })
    expect(result.success).toBe(false)
  })

  test("applies default values", () => {
    const result = Thread.parse({
      url: "https://example.com/thread",
      title: "Test Thread",
      platform: "reddit",
      community: "r/test",
      keyword: "test",
    })
    expect(result.status).toBe("discovered")
    expect(result.priority).toBe("P3")
    expect(result.mentionLevel).toBe("none")
    expect(result.publishSuitability).toBe(50)
  })
})

describe("CommunityProfile schema", () => {
  test("validates a valid profile", () => {
    const result = CommunityProfile.safeParse({
      platform: "reddit",
      name: "r/TravelHacks",
      discoveryFit: { PLANNER: 0.95 },
      communityRisk: "low",
      ruleRisk: "low",
    })
    expect(result.success).toBe(true)
  })

  test("applies defaults for optional fields", () => {
    const result = CommunityProfile.parse({
      platform: "quora",
      name: "Quora",
    })
    expect(result.communityRisk).toBe("medium")
    expect(result.postingMode).toBe("manual_review")
    expect(result.antiAiSentiment).toBe(false)
  })
})

describe("SerperResponse schema", () => {
  test("parses a valid Serper response", () => {
    const result = SerperResponse.safeParse({
      searchParameters: { q: "test" },
      organic: [
        {
          title: "Test Result",
          link: "https://example.com",
          snippet: "A test snippet",
          position: 1,
        },
      ],
      credits: 1,
    })
    expect(result.success).toBe(true)
    expect(result.data?.organic).toHaveLength(1)
  })

  test("handles empty organic results", () => {
    const result = SerperResponse.safeParse({
      organic: [],
      credits: 0,
    })
    expect(result.success).toBe(true)
    expect(result.data?.organic).toHaveLength(0)
  })
})
