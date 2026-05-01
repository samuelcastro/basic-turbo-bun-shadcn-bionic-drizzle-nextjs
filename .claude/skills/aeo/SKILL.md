---
name: aeo
description: Use when optimizing content for AI answer engines (ChatGPT, Perplexity, Claude, Google AI Overviews), building AEO strategy, measuring AI citation performance, or advising on how to show up in LLM-generated answers - covers onsite content structure, offsite citation strategy, technical implementation, and measurement
---

# Answer Engine Optimization (AEO)

## Overview

AEO is the practice of optimizing content so AI answer engines (ChatGPT, Perplexity, Claude, Google AI Overviews) select it as a cited source. Traditional SEO gets you ranked in search results. AEO gets you **cited in the answer itself**.

**Core insight:** AI engines use RAG (Retrieval-Augmented Generation) - they run a search, retrieve citations, then summarize them. You're optimizing for the RAG pipeline, not the core model.

**Critical framing:** AEO is not separate from SEO. Everything that works in SEO works in AEO. AEO adds additional techniques on top of SEO foundations. The pie gets bigger - AI doesn't replace search, it adds a new layer. Google Search is not going down - AI adds on top.

**On AI-generated content:** 100% AI-generated content (no human-in-the-loop) does not work for either SEO or AEO. Only ~10-12% of content ranking in Google or cited in ChatGPT is AI-generated. AI-assisted content (human-edited) is the right approach. If AI content "worked," everyone would do it, and you'd get model collapse - an infinite loop of derivatives converging on a single opinion.

## When to Use

- Building content strategy for AI visibility
- Optimizing existing content to be cited by LLMs
- Advising on offsite citation strategy (Reddit, YouTube, affiliates)
- Setting up AEO measurement and tracking
- Technical implementation (schema, robots.txt, llms.txt)
- When someone asks "how do I show up in ChatGPT/Perplexity/AI Overviews?"

## The AEO Mental Model

```
AI answer = summary of multiple citations
More citations mentioning you = higher AI visibility
85% of top-of-funnel AI visibility is determined by what OTHERS say about you
```

This is the single most important concept. You don't "rank" in AI like you rank in Google. The AI summarizes a consensus. To be the answer, you must be mentioned most often across the citations the AI retrieves.

## The 5-Step AEO Playbook

### 1. Pick Money Topics and Research Questions

Start with questions, not keywords. Transform paid search data and competitor terms into questions (ChatGPT can do this). Mine additional questions from:
- Sales call transcripts
- Customer support tickets
- Reddit/Quora threads
- Help desk queries

The long tail is much larger in AI (avg ~25 words per prompt vs ~4 words in Google search). Specific questions that have never been searched before are now being asked in chat. This is where early-stage companies can win immediately.

### 2. Start Tracking (Share of Voice)

**The primary AEO metric is Share of Voice** - what % of the time you show up across all AI surfaces. You must:
- Ask each question **multiple times** (LLMs produce different answers each run - it's a weighted random sample)
- Ask **question variants** (different phrasings of the same question)
- Track across **multiple surfaces** (ChatGPT, Perplexity, Claude, Gemini, Google AI Overviews)

Pick an answer tracking tool. There are 60+ options and they're all roughly equivalent commodity products - **pick the cheapest one that does what you need**. Do not overpay. AEO tracking is keyword tracking with a different input.

### 3. Build Onsite Content (The Answer-First Model)

#### The Grounding Budget Constraint

AI systems allocate roughly **1,900 words per query** across sources, with individual pages receiving **~380 words of allocation**. This means:

| Page Length | Extraction Rate |
|---|---|
| Under 5,000 characters | 66% |
| Over 20,000 characters | 12% |

**Precision beats volume.** Every word must earn its place.

#### The Answer-First Content Structure

Every section must open with a **40-60 word direct answer** to the question implied by its heading:

```
[H2: Question-formatted heading]
[40-60 word definitive answer - dense, declarative, self-contained]
[Supporting context and detail]
[Structured evidence: lists, tables, numbered steps]
```

**44.2% of all LLM citations come from the first 30% of text.** Front-load your value.

#### The Isolation Test (Critical)

**Every sentence must function independently** without relying on preceding paragraphs. AI extracts sentences and passages out of context.

- Eliminate vague pronouns: "this," "it," "the above" become meaningless when extracted
- State relationships explicitly: Not "We offer SEO, PPC, and content marketing" but "Our agency integrates PPC data into SEO strategies, reducing cost per acquisition by 15% within 90 days"
- Test by reading any sentence in isolation - does it still make sense?

#### Content Structure Rules

| Rule | Target |
|---|---|
| Section length | 200-400 words per concept |
| Headers | Question-formatted (78.4% of citations use question headers) |
| Statistics | Every 150-200 words with proper attribution |
| Entity density | 20.6% (vs typical 5-8%) - use specific names, products, dates, companies |
| Definitive language | Use "is defined as," "refers to," "means" (36.2% citation rate vs 20.2% without) |
| Specific data points | 3+ per passage = 2.5x higher citation rate |
| Information gain | Say something others haven't said. Original research, unique data, expert insight. If you're rewriting competitors' content, AI has no reason to cite you. |

#### Help Center Optimization

Often overlooked, help centers answer the long-tail questions that dominate AI:

1. Move from subdomain to **subdirectory** (subdirectories perform better)
2. Add aggressive **cross-linking** between help center pages
3. Fill the long tail: mine support tickets for questions you haven't answered yet
4. Open to community Q&A - the community fills the tail naturally

### 4. Build Offsite Citations

**82.9% of B2B citations come from third-party sources**, not your own site. You must build presence across:

| Channel | Strategy |
|---|---|
| **Reddit** | Find existing threads cited by AI for your target queries. Comment transparently: say your name, where you work, give a useful answer. Never use fake accounts or autopost. 5 high-quality comments beats 10,000 spam comments. |
| **YouTube/Vimeo** | Massively underutilized for B2B/niche topics. Few people make videos about specialized products - so competition is near zero. Descriptions and transcripts are indexed by AI. |
| **Affiliates** | Dotdash Meredith (Investopedia, Allrecipes, etc.) is the most cited publisher in LLMs. Forbes, TechRadar, Good Housekeeping heavily cited for relevant verticals. |
| **Review platforms** | G2, Capterra, TrustRadius for B2B. Keep profiles complete with detailed descriptions. |
| **Community forums** | Quora, niche forums (FlyerTalk, Rick Steves, etc.) where real discussions happen |

#### Reddit: The Right Way

The strategy from practitioners who've done this at scale (Webflow, Deel):

1. **Find citation threads first** - Ask your target queries in ChatGPT/Perplexity, note which Reddit threads are cited
2. **Create one real account** - Use your real name or transparent brand account
3. **Disclose affiliation** - "I'm [name], I work at [company]. Here's a useful answer..."
4. **Give genuinely useful answers** - If a competitor is better for that use case, say so
5. **You don't need 10,000 comments** - Even 5 well-placed, authentic comments in cited threads can transform your AI visibility

**What NOT to do:** Fake accounts, auto-posting, vote manipulation, bulk comments. Reddit's community catches this and it gets deleted. The growth hacker "scale" mindset is the wrong approach here. Hundreds of fake accounts posting spam is the obvious strategy - and it doesn't work. The non-obvious strategy (being a genuine, transparent community member) is what actually gets cited.

#### Citation Mapping (Do This First)

Before creating any offsite content, **map what AI actually cites today** for your target queries:

1. Ask your top 20-30 queries in ChatGPT, Perplexity, and Google AI Overviews
2. Log every source cited: URL, domain, content type
3. Group citations by type: video, UGC, affiliate, blog, review site
4. Your offsite strategy targets these exact citation sources and formats

### 5. Run Experiments

**Most best practices in AEO are unverified.** People repeat things they read without doing analysis. Run your own experiments:

1. Take 200 target questions
2. Split into test group (100) and control group (100)
3. Track both groups for 2 weeks as baseline
4. Intervene on test group only (make content changes, post on Reddit, etc.)
5. Compare: did test group improve while control stayed flat?
6. **Reproduce the experiment** - if it works once, confirm it works multiple times

Reproducibility matters more than initial results. If you can't reproduce it, it probably didn't actually work.

**Warning:** There is significant misinformation about AEO. Many "best practices" are repeated without analysis. Someone says something, it gets repeated, it becomes best practice, and nobody ever did an experiment. Do not assume anything you read online about AEO is correct - test it yourself.

## Technical Implementation

### Schema Markup

Pages with schema show **2.8x higher AI citation rates**. Only 10.5% of AI-cited pages use FAQ schema - massive implementation gap.

**Priority schema types:** FAQPage, Article/BlogPosting, HowTo, Product, Organization, Person/Author, BreadcrumbList, Speakable

Validate with Google Rich Results Test before publishing. Syntax errors cause AI systems to ignore markup entirely.

### AI Crawler Management (robots.txt)

**Critical distinction:** Training crawlers collect content for model training (no attribution). Search/retrieval crawlers fetch content in real-time and cite back.

```
# Block training crawlers (no attribution)
User-agent: GPTBot
Disallow: /

User-agent: Google-Extended
Disallow: /

# Allow search/retrieval crawlers (they cite you)
User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Claude-SearchBot
Allow: /
```

**Monitor and update regularly** - AI companies introduce new crawlers frequently.

### Page Speed

| First Contentful Paint | Avg ChatGPT Citations |
|---|---|
| Under 0.4 seconds | 6.7 |
| Over 1.13 seconds | 2.1 |

**3x citation difference** from page speed alone. Server-side rendering outperforms client-side JS for AI crawler accessibility.

### llms.txt (Emerging)

A markdown table of contents at `/llms.txt` guiding AI crawlers to your most important pages. Not yet confirmed by major AI companies but a forward-looking optimization.

## AEO Measurement Framework

### Core Metrics

| Metric | What It Measures | How |
|---|---|---|
| **Share of Voice** | % of time you appear in AI answers | Query testing across platforms, multiple runs per query |
| **AI Mention Rate** | Brand mentions in AI responses | Manual audit of 20-30 queries biweekly |
| **Branded Search Lift** | Indirect AI impact on search behavior | GSC branded query trends before/after AEO |
| **AI Referral Traffic** | Direct visits from AI platforms | GA4 referral filter (chat.openai.com, perplexity.ai) |
| **AI Referral Quality** | Conversion value of AI visitors | AI visitors convert at 4.4x organic rate; Webflow saw 6x |
| **Citation Sources** | Which of your URLs get cited | Manual audit + tools like Profound, Semrush AI |

### Measurement Cadence

- **Weekly (30 min):** Run top 5 queries across ChatGPT + Perplexity. Check AI referral traffic.
- **Monthly (3 hrs):** Full 20-30 query citation audit. Score 5 pages for citability. Compare AI referral conversion vs other channels.
- **Quarterly (half day):** Full citability audit of top 20 pages. Verify entity accuracy. Competitor citation analysis.

### The Attribution Reality

Traditional SEO metrics predict only 4-7% of AI citation behavior. The industry faces "The Great Decoupling" - content generates massive influence in AI responses while producing no trackable sessions in traditional analytics. Many AI-influenced conversions show up as "direct" or "branded search" because users type the brand name after seeing it in an AI response.

**Citation decay:** AI citations decay after approximately **13 weeks** without freshness updates. Quarterly content refreshes with new data are the minimum.

## Verticals: What Changes

| Context | Key Differences |
|---|---|
| **B2B SaaS** | Citations come from TechRadar, G2, Capterra. Answers often not clickable - must track share of voice, not just referral traffic. Use post-conversion surveys ("How did you hear about us?"). |
| **E-commerce** | Shoppable cards with rich snippets. Schema (Product, reviews, price) critical. Last-touch referral tracking works better. |
| **Early-stage** | Skip traditional mid-SEO entirely. Focus ONLY on citation optimization (offsite) and long-tail questions. You can win immediately without domain authority. |
| **Local/Marketplace** | Yelp, TripAdvisor, Eater heavily cited. Google AI Overviews have maps + local cards. |
| **Content/Media** | You ARE the citation source. Optimize for extraction: answer-first structure, self-contained sentences, definitive language. |

## Common Mistakes

| Mistake | Reality |
|---|---|
| Treating AEO like traditional SEO | AI doesn't return ranked pages; it generates answers from consensus. Keyword density and backlink volume alone are insufficient. |
| Burying the answer | If the answer requires scrolling through 5 paragraphs of background, AI skips the page. Lead with the answer. |
| Vague marketing copy | "There are many benefits" gives AI nothing to cite. Specific data, names, and facts get cited. |
| Walls of text | Long unbroken paragraphs are hard for AI to parse. Use 200-400 word focused sections. |
| Stale content | Citations decay after ~13 weeks. Update quarterly at minimum. |
| Blocking AI crawlers | Check robots.txt. Allow search/retrieval bots while blocking training bots. |
| Only optimizing owned content | 82.9% of B2B citations come from third-party sources. You need offsite presence. |
| Fake Reddit accounts | Community catches this. Accounts get banned, comments deleted. Be transparent instead. |
| Expensive AEO tools | Most AEO tracking tools are commodity products charging premium prices. Pick the cheapest one that works. |
| No experiment design | Most AEO best practices online are unverified. Run your own experiments with control groups. |
| Unresolved pronouns | Sentences with "this," "it," "the above" become meaningless when AI extracts them out of context. |
| Single-platform focus | Each AI platform cites differently. ChatGPT favors Wikipedia/consensus; Perplexity favors Reddit/real-time; Claude favors technical depth; Google AI Overviews favor top-ranking + multi-modal. |

## Key Statistics Reference

- 69% of Google searches are zero-click (2025)
- AI visitors convert at 4.4x the rate of standard organic visitors
- 60% of ChatGPT citations are NOT in Google's top 10 results
- ChatGPT: 800M+ weekly users. Perplexity: 100M+ queries/week
- AI search is 34% the size of traditional search, growing 300% YoY
- Reddit represents 46.7% of top Perplexity citations
- 1 in 20 landing pages drive ~85% of all traffic (the 5% rule)
- Content with definitive language: 36.2% citation rate vs 20.2% without
- Question-formatted headers: 78.4% of citations
- Pages with 3+ schema types: ~13% higher likelihood of AI citation
- AI-surfaced URLs are 25.7% fresher than traditional search results

## Platform-Specific Citation Patterns

| Platform | Primary Citation Sources | Key Behavior |
|---|---|---|
| **ChatGPT** | Wikipedia (7.8%), Reddit (12%), Forbes, TechCrunch, Gartner | Favors consensus validators and "Best X" roundups. Page speed matters enormously. 86% market share. |
| **Perplexity** | Reddit (46.7%), YouTube, niche publications | Real-time retrieval on every query. Values definitive statements. Most citation-heavy platform. |
| **Claude** | Technical docs, whitepapers, PDFs | Favors depth and structure. Bullet-point formatting ~30% more likely to be cited. Answers in first 200 words perform best. |
| **Google AI Overviews** | Top-20 organic results (54% overlap), multi-modal content | Multi-modal content (text, images, video) shows 0.92 correlation with featured sources. Expanding rapidly. |
