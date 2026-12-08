# Content Guide: Deadbolt Fixers

This is the operating manual for every word on deadboltfixers.com. Anyone (human or AI) adding or editing a page must follow it. The keyword ownership table lives in [`KEYWORD-MAP.md`](./KEYWORD-MAP.md). The FAQ register is generated into [`FAQ-REGISTER.md`](./FAQ-REGISTER.md) by `npm run qa`.

Contents:
0. New pages: rules from 14.11.2026 (read first)
1. Brand and entity basics
2. Voice and tone (with good vs bad examples)
3. Page structure templates
4. Keyword rules
5. Banned words and patterns
6. FAQ rules
7. Internal linking rules and `related.ts`
8. Sourcing, accuracy and the "never invent" list
9. Visual and infographic guidelines
10. Uniqueness: giving every page its own "color"
11. Pre-publish checklist
12. How to add a new page
13. Rule precedence (brief vs global writing guidelines)

---

## New pages: rules from 14.11.2026

This section applies to every new page published from today. Existing pages are not rewritten because of it. When another rule in this guide contradicts this section, this section wins on a new page.

### 1. No template: every page is built differently

- There is no fixed skeleton. The structure of each page comes from the question the reader arrives with: what they need to know first and what comes after. The order, number and type of sections change from page to page.
- Section lists that appear in this guide are lists of possible components, not a required order.
- H2 headings are written from the content of the specific page. Do not copy a heading from another page or from this guide.
- No two pages open with the same sentence structure or the same first three words.
- Before writing, open 2-3 related existing pages and check that the new structure differs from them.
- The structure also makes sense to a search engine: one H1, a heading hierarchy with no skipped levels, and the answer to the main question appears early on the page.

### 2. An infographic on every new page

- Every new page includes at least one original infographic built for its topic: a process diagram, timeline, comparison, price factors, decision tree, cross-section or layers, and so on.
- It explains something or adds information. It is not decoration.
- Do not use the same infographic, or the same type of chart, on two closely related pages.
- It is designed in the site's visual language and readable on mobile.
- Alt text (alt, or title and desc in SVG) describes what the infographic shows, not a keyword.
- Every data point in the infographic comes from an approved source, like any other fact on the page.

### 3. Internal links: 2 to 5

- Between 2 and 5 internal links in the body text. Menu, footer and CTA buttons do not count.
- Each link comes out of a sentence about the topic of the target page, with anchor text that describes the target.
- One link per target on a page.
- Reciprocity: when a new page goes live, add a link to it from 1 to 3 relevant existing pages, in a sentence that fits their context.

### 4. Banned AI tells

- Opening with a rhetorical question, such as "Looking for X in <city>?" or "Need...?". Not at the start of the page and not at the start of a section.
- A spaced hyphen (" - ") as a pause inside a sentence, and also an em or en dash (— –). Use a period, comma or colon instead. A hyphen inside a word or in a number range (450-650) is fine.
- The "**Bolded term.** Explanation" pattern at the start of bullets.
- "Not only... but" (and "not only... but also").
- Headings that start with a number, such as "Three ways..." or "5 mistakes...".

### 4a. Extended list: what gives away AI-written text (from 16.11.2026)

One sign alone proves nothing. Three on the same page read as machine text, to readers and to Google. This list applies to every new page and every passage that gets rewritten, on top of section 4.

**Banned phrases**
- The "It's not X, it's Y" flip: "It's not about price, it's about quality", "This isn't a setback, it's a setup". Same family as "not only... but".
- Generic openers: "In today's fast-paced world", "In today's digital landscape", "In an ever-evolving world", "We've all been there".
- "It's important to note that", "It's worth noting that", "It's crucial to understand", "Keep in mind that".
- Announcing instead of saying: "Here are X key insights", "Here are the key takeaways", "Let's dive in", "No fluff", "At its core".
- A short question answered right away: "The result?", "And honestly?", "The best part?", "The catch?", "Why does this matter?".
- Bait openers: "Ever wondered why", "Most people get this wrong", "Here's something most people don't realize", "Mind-blowing fact".
- Empty polite closers: "Hope this helps!", "Feel free to reach out", "Let me know if you have any questions", "Great question!". A call to action says what happens when they call, not just that they should.
- Chatbot leftovers: "As an AI language model", "I cannot provide", "Certainly!", "Sure, here's", "You're absolutely right", "[insert ...]". One of these on a live page proves nobody read it before publishing.
- Customer-service tone: "We're here to help!", "Our friendly team", "We'd be happy to assist". We sound like a technician at the door, not a help desk.

**Words that give AI away**
delve, tapestry, landscape, realm, multifaceted, robust, pivotal, groundbreaking, cutting-edge, innovative, intricate, nuanced, harness, leverage, supercharge, utilize, foster, streamline, seamlessly, synergy, testament, illuminate, underscore, garnered, profound, transformative, elevate, empower, unlock, game-changer, "quietly" (quietly building), "a shift in", "this matters because", peace of mind, top-notch, second to none.
Two or three of these in one paragraph: rewrite it. Say the thing itself instead: what, how much, how long, which part.
- "matters" at most once per page ("the order matters", "why it matters", "what matters is"). It was the most repeated filler word on the site. Say what happens instead: "do it in this order or the bolt binds".
- Literal uses are fine where the word is the plain description: a door that has shifted, a lever's leverage on a bolt, an illuminated keypad.

**Structure and rhythm**
- Uniform cadence: when every sentence in a paragraph is the same length, it sounds mechanical. Mix in a short one. Then a longer one that carries one real detail.
- Triplets: not every list has three items, and no three adjectives in a row ("fast, reliable and professional"). A list is as long as it is: two, four, six.
- Too-perfect structure: not every section opens with a topic sentence and closes with a line that sums it up. No closing paragraph that repeats what was already said.
- Stock transitions: "Moreover", "Furthermore", "Additionally", "Now that we've covered", "In conclusion". Write without them; the sentence itself should carry the turn.
- Trailing participle clauses: "..., ensuring that", "..., making it", "..., allowing you to". Cut into two sentences.
- Ending on a question to the reader ("What do you think?") or a generic call that fits any site.
- Repetition: a paragraph that restates the previous one, an FAQ answer copied from the body, an intro that rephrases the H1.
- Over-neutrality: "Some argue... on the other hand..." with no position. Say what we recommend and why.
- A hedge in every sentence: "typically", "may", "in some cases", "depending on". One hedge where it is actually needed.
- Matching blocks: sections, steps or bullets that are all about the same length and each end on a hook or a one-line punch. Real sections run long where there is more to say and stop short where there isn't.

**What AI text lacks**
- Real specifics: numbers, models, parts, neighborhoods, times, what we saw on the job. Only real ones, from approved sources or the owner. Never invent a detail to sound human.
- A clear opinion.
- A voice that fits this business and not any business in the field.
- The swap test: if you can swap the business name, city or service and the sentence is still true, delete it or rewrite it with a specific.

**Formatting**
- No decorative emoji in body text.
- No stacks of bold in one paragraph.
- One style of quotes and apostrophes per page (no mixing straight and curly).
- Clean grammar and punctuation are fine. Never add typos on purpose to look human.

**Publishing patterns** (what bot behavior looks like on a website)
- No batches of pages going live on the same day with the same skeleton, the same length and the same section order. Publish gradually.
- No near-identical paragraphs, FAQ answers or intros across pages with only the keyword or place name swapped (QA checks paragraph similarity and FAQ duplicates).
- Don't bump the `updated` date without a real change to the content.

**Enforced by QA** (`npm run qa` fails on a hit): the clear-cut phrases and words above, including the chatbot leftovers, the "It's not X, it's Y" flip, the short self-answered questions, the stock transitions "Moreover" and "Furthermore", and the trailing words tapestry, realm, multifaceted, pivotal, groundbreaking, cutting-edge, innovative, intricate, nuanced, harness, supercharge, utilize, foster, streamline, synergy, underscore, garnered, transformative, empower, top-notch and second to none. QA also warns when "matters" appears more than once on a page, or a page has more than two trailing ", ensuring / making / allowing ..." clauses. Words with common literal uses on this site (shift, leverage, illuminate, landscape, quietly, profound) stay a manual check.

**Before publishing**
1. Search the text for the phrases and words above (editor search or grep). Fix every hit.
2. Read it aloud. If it flows too smoothly, like a sales brochure, add a detail, break the rhythm, drop an adjective.
3. Three or more signs in one passage: rewrite the whole passage, don't just swap a word.

---

## 1. Brand and entity basics

- Company name, always: **Deadbolt Fixers** (capital D, capital F), treated as a singular company in sentences ("Deadbolt Fixers works on..."). The title-tag suffix is "| Deadbolt Fixers". Never "DF", "Deadbolt Fixers LLC" (legal name comes from config), "DeadboltFixers" or "Deadbolt Fixer" (singular).
- What we are: a locksmith company that works on deadbolt locks only, for homes and small businesses across the United States.
- Language: American English. US spelling (color, center, aluminum), inches written as `2-3/8"` or "2-3/8 inches", US dollars.
- Contact details come from `src/config/site.ts`. Never type a phone number, address or email into content. If you need a call to action, use the `<CTA />` component, which hides empty fields.

## 2. Voice and tone

We sound like a senior deadbolt technician explaining something to a homeowner at their front door: calm, direct, specific, a little opinionated when experience justifies it.

- **Write in the first person, as the Deadbolt Fixers team.** Use "we", "our team" and "our technicians" for the company and "you" for the reader. Never describe the company in the third person ("Deadbolt Fixers checks...", "a technician will..."). Mention the brand inside first-person sentences: "At Deadbolt Fixers, we...", "our Deadbolt Fixers technicians...". Keep generic wording only when talking about other locksmiths (for example scam warnings: "a locksmith who goes straight to drilling").
- Short paragraphs: 1-3 sentences, max ~60 words. Vary sentence length.
- Plain English first, then the technical term, explained once: "the backset (the distance from the door edge to the center of the bore hole)".
- Prefer field knowledge: what we actually see, what homeowners get wrong, what to check before buying.
- Every paragraph must teach, clarify or help the reader decide. If it does none of these, delete it.

### Good vs bad

| Bad | Good | Why |
|---|---|---|
| "Rest assured, our robust solutions will elevate your home security." | "A Grade 2 deadbolt with a reinforced strike and 3-inch screws stops most kick-in attempts at the jamb, which is where doors usually fail." | Specific, testable, no filler. |
| "Whether you're a homeowner or a landlord, we've got you covered." | "Landlords usually rekey between tenants. Homeowners usually rekey once, the week they move in." | Two concrete facts instead of a false binary. |
| "Deadbolt repair is important. In this article we will delve into deadbolt repair." | "If your deadbolt only turns when you push or pull the door, the lock is usually fine. The bolt is rubbing the strike plate." | Answer-first, starts with value. |
| "Our fast, reliable, affordable service..." | "We quote before we start, and the quote includes the hardware." | No three-adjective list; a verifiable commitment (only if true, see §8). |
| "It's important to note that codes vary." | "Codes vary by city. Call your local building department before you install a keyed-inside lock on a bedroom or exit door." | Says what to do. |

## 3. Page structure templates

All non-legal pages, in this order (for new pages, this is a list of components, not a required order; see New pages. Parts the layout renders automatically stay where the layout puts them):

1. Breadcrumbs (component, automatic)
2. H1 containing the main keyword exactly
3. **Answer-first intro**: 2-4 sentences that fully answer the page's main question on their own. Contains the main keyword. Must not restate the title.
4. Optional key-facts box (3-5 bullets of hard specifics)
5. Table of contents (automatic on pages with `toc: true`; required for guides and service pages over ~1,200 words)
6. Body sections (H2/H3, no skipped levels). Each H2 section must make sense if quoted alone.
7. At least one visual: SVG infographic, diagram, comparison table, step graphic or checklist (new pages: at least one original infographic; see New pages)
8. Contextual internal links throughout the body (see §7)
9. CTA block (`<CTA />`)
10. FAQ: 10-15 questions (see §6)
11. Guides only: short "Sources" list

The sidebar (related services, helpful guides, contact card) is added by the layout on every page except home. Do not paste sidebar content into the body.

### Service page (1,000-1,800 words)
- Intro answers: what the service is, who needs it, what the visit involves.
- Typical H2 set (vary the wording and order per page, see §10; on new pages these are possible topics only, and H2s are written from the page's own content, see New pages): signs you need it / when it makes sense; what we check first; how the job is done (numbered steps or process graphic); options and hardware choices; mistakes we see; cost factors (short, link to the cost guide); related services in passing.
- "Last updated" date visible (from `updated` frontmatter).
- Schema: `Service` + `BreadcrumbList` + `FAQPage` (automatic from frontmatter).

### Guide (1,500-2,500 words)
- Intro answers the core question outright (e.g. "There are seven common types of deadbolts...").
- At least one comparison table and one diagram or step graphic.
- Ends where a professional is needed, with a natural link to the matching service.
- "Last updated" date visible. Short "Sources" section at the end.
- Schema: `Article` + `BreadcrumbList` + `FAQPage`.

### Hub (services, guides, service areas)
- Intro explains what the section covers and how to pick the right page.
- A card or list for every child page with a one-sentence unique description (not copied from the child's meta description).
- 400-900 words of genuinely useful framing (e.g. "which service do I need?" decision table on the services hub).
- FAQ 10-15, about choosing between children, not repeating children's FAQs.

### Service area: state or city (resumed by the owner 2026-12-08, New York first)
- Files: `src/content/areas/{slug}.mdx`, flat URLs. Slug pattern (owner, 2026-12-08): `/locksmith-{city}/` and `/locksmith-{state}/`, e.g. `/locksmith-buffalo/`, `/locksmith-new-york/`. City pages set `state:` to the state page slug and must link to it in the body (QA).
- Keyword: `{City} locksmith` in H1 and body (5+); `titleKeyword: "locksmith {City}"` for the title tag, following the owner's title pattern `Locksmith {City}, NY | Deadbolt Repair & Install` (about 45-60 characters, no brand suffix).
- H1 and title work in `deadbolt installation`, `deadbolt repair` and `rekey deadbolt` as far as they read naturally (owner, 2026-12-08). The other GSC queries are spread across pages by each page's angle, not all on every page.
- Only publish with real local substance: at least 4 sourced `localFacts` (licensing status verified from the official source, local code office, housing/door types, climate, rental rules), at least 3 `sources`. No city-name swaps of another page: QA fails any two area pages whose whole-body text overlaps more than 0.06 (4-word shingles).
- No local presence is claimed: no local office, address, phone, team, license or response time unless the business supplies it. Coverage is confirmed per request.
- Each page has its own SVG infographic built from that place's sourced data. Neighboring cities never share an infographic type.
- Publishing is gradual through `draft: false` + `publishOn` (see `src/lib/area-gate.mjs`, `npm run areas`). The state page goes live first; a city cannot go live before its state.

### Legal pages (privacy, accessibility)
No keyword rules, no FAQ, no sidebar CTA requirements. Plain, accurate language. Privacy policy carries a code comment recommending legal review.

## 4. Keyword rules

Each page's main keyword is in its frontmatter `keyword` field and in `KEYWORD-MAP.md`.

| Location | Rule |
|---|---|
| H1 | Contains the keyword exactly as written (case-insensitive). |
| Body prose | Exact match **at least 5 times**. Counted in the main article body (paragraphs, lists, tables, H2/H3), **excluding** H1, FAQ, breadcrumbs, sidebar, nav, footer and CTA. Case-insensitive; curly apostrophes normalized. |
| First paragraph | Contains the keyword. |
| At least one H2 | Contains the keyword. |
| Title tag | Keyword near the start. **Max 60 characters, aim for 55-60** so the SERP title is used in full without being cut (owner rule, 2026-11-15). Formula: `{Keyword in Title Case}: {Specific benefit or angle} \| Deadbolt Fixers` (shorten the angle to fit). |
| Meta description | Contains the keyword. **About 140 characters (135-145)**: enough words to fill the snippet, short enough that Google does not cut it (owner rule, 2026-11-15). Formula: answer + specific + soft action. Example: "Deadbolt rekeying changes the pins so old keys stop working, without replacing the lock. See when to rekey, what it involves and how it compares." |
| Density | Soft ceiling: no more than about 1 exact match per 120 words. If you need more, use variations. |

If a sentence sounds forced with the keyword, **rewrite the sentence**, do not drop the keyword. Mix in semantic variations from the secondary keywords column.

## 5. Banned words and patterns

The QA script (`npm run qa`) scans for these. Any hit fails the build check.

The extended AI-tell list in New pages, section 4a, is enforced the same way; see "Enforced by QA" there.

**Words and phrases**
- delve
- in today's fast-paced world / in today's world
- it's important to note
- look no further
- unlock the power / unlock the potential / unlock the secrets (figurative "unlock" in any form). Literal unlocking of a lock is fine and expected on this site.
- elevate
- seamless / seamlessly
- robust
- navigate the complexities / navigate the world of
- a testament to
- whether you're ... or ...
- in conclusion
- ultimately
- rest assured
- game-changer / game changer
- comprehensive guide
- when it comes to
- peace of mind: **maximum once on the entire site** (QA counts site-wide)

**Patterns**
- Em dashes (—). Use commas, periods or a simple hyphen (on new pages, never a spaced hyphen as a pause; see New pages). En dashes (–) are also replaced: use "to" for ranges ("$50 to $90") or a hyphen.
- Stacked rhetorical questions (two or more questions in a row in body prose). On new pages, a single rhetorical question is also banned at the start of the page or a section (see New pages).
- Intro paragraphs that restate the title.
- Three-adjective lists ("fast, reliable and affordable").
- Ending every section with a summary sentence. A section ends when its last useful point is made.
- "Click here", "read more", "learn more" as link text.

## 6. FAQ rules

- 10-15 questions per page (except legal pages and 404).
- Answers: 1-3 sentences, direct. The first sentence answers the question; the rest adds one useful specific.
- Questions must be specific to the page's topic and inside its "Owns" territory in `KEYWORD-MAP.md`.
- **No FAQ question may appear on more than one page**, including reworded duplicates ("How long does rekeying take?" vs "How much time does a rekey take?" counts as a duplicate). The QA script checks exact and near-duplicates.
- Questions are phrased the way people search: "Can you rekey a smart deadbolt?" not "Information about smart lock rekeying".
- FAQ content is marked up as `FAQPage` automatically from the `faqs` frontmatter. Visible text and schema must match (they do, because both render from the same data).
- Before writing FAQs for a new page, open `docs/FAQ-REGISTER.md` (regenerated by `npm run qa`) and make sure none of your questions are already used.

## 7. Internal linking rules

- **Maximum 5 contextual internal links per page** (owner rule, 2026-11-12). Aim for 3-5. New pages: 2-5 (see New pages). Count every link inside the body text; links in the nav, header, footer, sidebar, breadcrumbs, service/guide card grids, forms and CTA boxes do not count.
- **Every link must point to a different, genuinely relevant page.** Never link the same page twice in one body, and never link just to fill a quota.
- **Every link must come out of a sentence where it makes sense.** Link only when the surrounding sentence is actually about the target's topic, at the point where the reader would want that page.
- **The anchor text must be a phrase about the target page.** It contains the target's topic words (for example "rekeying the existing cylinders" -> `/deadbolt-rekeying/`, "high security deadbolt" -> `/high-security-deadbolt/`, "contact us" -> `/contact/`). A phrase that does not describe the target ("swapping in a certified deadbolt" -> replacement, "tell us about it" -> contact) is not allowed.
- When a page would need more than 5 links, keep the required cross-link pairs (below) first, then the links most useful to the reader at that point, and leave the rest as plain text. The sidebar's curated related pages cover the rest.
- Hub pages list their children in card grids, not in linked text or linked tables.
- Anchor text is descriptive and varied: the target's topic in natural words ("rekeying the existing cylinders", "our guide to ANSI deadbolt grades"). Never "click here". Don't use the exact same anchor for the same target twice on one page.
- Service pages link to their related guides; guides link to the matching service where a pro is needed.
- Hubs link to every child through their card grids (these do not count toward the 5).
- Always link the cross-link pairs listed at the bottom of `KEYWORD-MAP.md`.
- Every page must be reachable within 3 clicks from home (it is, via nav and hubs; QA verifies).
- Use trailing slashes in every internal URL: `/deadbolt-rekeying/`.

### `src/data/related.ts`
The sidebar is driven by a curated map, not by randomness:

```ts
export const related: Record<string, { services: string[]; guides: string[] }> = {
  'deadbolt-rekeying': {
    services: ['deadbolt-replacement', 'keyed-alike-deadbolts', 'deadbolt-lockout-service', 'high-security-deadbolt'],
    guides: ['types-of-deadbolts', 'deadbolt-installation-cost'],
  },
  // ...
};
```

When you add a page:
1. Add its own entry with 4-6 services and 2-3 guides, ordered by relevance.
2. Add the new page's slug to the entries of the 3-5 pages most related to it.
3. Run `npm run qa`, which fails if a slug in `related.ts` does not exist or a page has no entry.

## 8. Sourcing, accuracy and the "never invent" list

### Approved sources
Facts and technical claims must come from these (or sources of equal authority). URLs are verified during research and stored per page.

- **Standards**: ANSI/BHMA A156.40 (residential deadbolts), A156.36 (auxiliary locks) and A156.13 (mortise locks) as applicable; confirm the current edition and scope of each standard on bhma.org before citing it; BHMA (buildershardware.com); UL 437 (high-security cylinders, ul.com).
- **Codes**: NFPA 101 Life Safety Code (nfpa.org); International Residential Code and International Building Code (codes.iccsafe.org); ADA Standards for Accessible Design (ada.gov / access-board.gov).
- **Manufacturers**: Schlage, Kwikset, Medeco, Mul-T-Lock, Yale, Baldwin, ASSA ABLOY, Allegion installation instructions and spec sheets.
- **Consumer protection and trade**: FTC consumer advice on hiring a locksmith (consumer.ftc.gov); ALOA Security Professionals Association (aloa.org); state licensing boards (for state pages).
- **Reputable publications** for cost data and context: Consumer Reports, This Old House, Angi/HomeAdvisor cost guides, Bob Vila. Cite cost ranges with the publisher named in `sources`.
- **Smart lock protocols**: Connectivity Standards Alliance (Matter, Zigbee), Z-Wave Alliance.

### Recording sources
Every content file has a `sources` frontmatter list:

```yaml
sources:
  - title: "ANSI/BHMA A156.40 Residential Deadbolts"
    publisher: "BHMA"
    url: "https://..."
    supports: "Grade 1/2/3 cycle and strength test definitions"
```

`supports` says which claim the source backs, so facts can be audited later. Guides display a short "Sources" list. Service pages keep sources in frontmatter only.

### Never invent
Do not write, imply or put in schema any of the following unless the business supplies it and it is verified:
- statistics, survey numbers, "X% of burglaries..." style claims without a named source
- prices presented as our price list (ranges only, sourced, labeled as typical national ranges that vary by location)
- testimonials, reviews, ratings, star counts, `AggregateRating` or `Review` schema
- awards, "best of" badges, years in business, founding date, number of technicians, team names or bios
- licenses, bonds, insurance amounts, certifications, association memberships
- response-time guarantees ("in 15 minutes")
- licensing in any specific state

Where the company will later need such a detail, leave a code comment, never visible text:

```mdx
{/* TODO(business): add years in business once confirmed */}
```

### Topic-specific accuracy rules
- **Licensing**: say that some states and cities require locksmith licensing and explain how to verify (ask for the license number, check the state board). Never claim a license.
- **Double cylinder codes**: explain that many jurisdictions restrict locks that need a key to open from inside on doors used for egress, and tell the reader to check with their local building department. Do not state a specific state's rule unless verified from the official code.
- **Lockout methods**: describe non-destructive entry only at a high level ("specialist tools that manipulate the lock without damage"). Never give step-by-step bypass, picking or bumping instructions.
- **Proof of residence**: we verify identity and right of access before opening a lock. State this on lockout and broken-key pages.
- **Lubrication**: dry lubricants (graphite or PTFE-based dry lube) for cylinders; follow the manufacturer's guidance, since some manufacturers specify their own lubricant.

## 9. Visual and infographic guidelines

- Inline SVG, hand-built, in the "precision hardware" style: thin strokes (1-1.5px at 1x), ink lines on paper or brass/steel lines on graphite, measurement lines with arrowheads, small mono-type spec labels, numbered callouts in circles.
- Use the CSS tokens (`currentColor`, `var(--brass)`, `var(--steel)`) so SVGs adapt to light and dark sections.
- Each SVG: `role="img"`, a `<title>` and `<desc>`, and an adjacent visible caption or text equivalent (a list or table that conveys the same information) for complex diagrams.
- Accuracy: dimensions shown must match sources (e.g. 1" throw, 2-3/8" / 2-3/4" backset, 2-1/8" bore). Never decorate with made-up specs.
- Keep each SVG under ~8 KB where possible. No raster images unless necessary; if needed, AVIF/WebP with `srcset`, width/height and `loading="lazy"` below the fold.
- No stock photos of people, fake technicians or fake vans.

### Photos (owner rule, 2026-11-12: every photo is optimized and minified)
- **Optimize every photo before it goes live.** Recompress the source with Pillow (JPG, quality ~82, progressive; PNG photos become JPG; long side capped at 1600px) and save it in `src/assets/photos/` with a descriptive kebab-case name.
- **Place photos only through `src/components/Photo.astro`.** It uses `astro:assets` `<Picture>` to serve AVIF and WebP at several widths, with width/height (no layout shift) and lazy loading. Never put a raw `<img>` or a file in `public/` for content photos.
- **QA fails** on any source photo over 300 KB.
- Alt text describes what is actually in the photo and differs per page. The caption ties the photo to the paragraph next to it and claims nothing the photo does not show.
- Prefer real photos of our own work. AI-generated images must not be presented as our jobs, and must not show hardware that does not exist (check for impossible details before using one).
- If a photo comes from the web, check its license and add the required credit in the caption.
- Planned shared infographics (in `src/components/graphics/`; on a new page they do not replace the original infographic that page needs, see New pages): deadbolt anatomy (exploded), installation steps, rekeying pin stacks before/after, single vs double cylinder, ANSI grade chart, strike plate reinforcement, repair-or-replace flowchart, service visit process.

## 10. Uniqueness: giving every page its own "color"

Each page must read as its own piece, not a template with the keyword swapped.

Before writing, choose and record in frontmatter (`angle` field, not displayed) a combination of:
- **Angle**: myth-busting, step-by-step, insider "what we check", problem-solution, comparison, mistakes to avoid, decision guide, Q&A.
- **Opening style**: quick answer up front (always required by §3) followed by one of: a field scenario, a surprising specific, a common misconception, a direct instruction.
- **Section structure**: vary H2 order, heading style (questions vs statements), list vs table vs prose.
- **Ending**: a practical next step, a field tip, a decision rule. Never a recap.

Rules:
- No reused sentences or paragraphs between pages, including rewording or synonym-swapping. QA flags paragraphs with high similarity across pages.
- No shared intro or outro templates.
- Related pages (rekeying vs keyed alike, single vs double guide vs double cylinder service) must answer *different sub-questions*; check the "Owns" column.

### Color register (fill in as pages are written)

| Page | Angle / opening / ending |
|---|---|
| Deadbolt Grades | myth-busting: two rating scales on one box, corrected against BHMA's own summaries; opens with a quick answer plus the common Grade 1/2/3 misconception, ends with an in-store verification habit |
| Deadbolt Installation Cost | insider breakdown: how a quote is assembled line by line; opens on a misconception (the box price), ends with a field tip on what to send for an accurate quote |
| Deadbolt Won't Lock | problem-solution DIY diagnosis: opens with a direct instruction (the door-open test), works through a numbered check sequence and symptom table, ends with a field tip on noting when the problem happens |
| Single vs Double Cylinder Deadbolt | decision guide: opens on the misconception that more keyholes means more security, compares attack paths, gives household-by-household verdicts, ends with a two-question decision rule |
| Types of Deadbolts | field identification: sort every deadbolt by three questions (cylinders, mounting, operation), then a side-by-side table; opens with a quick answer plus the three-question framework, ends with a how-to-identify-yours field tip |
| About | manifesto: why narrow focus makes better locksmiths |
| Contact | practical: what to send so the first visit fixes it |
| Deadbolt Guides | reading path: which guide to read first for your situation |
| Home | brand manifesto + orientation: why one lock deserves a specialist |
| Service Areas | how nationwide coverage works in practice, and what changes by state |
| Services | decision guide: match the symptom to the service |
| Broken Key in Deadbolt | mistakes to avoid, built around the first five minutes; opening: direct instruction; ending: field tip on retiring worn keys |
| Commercial Deadbolt Locks | spec-sheet walk-through: opens with a direct instruction (start with the door, not the lock), follows the order we spec a commercial door, ends with a what-to-photograph-before-you-call tip |
| Deadbolt Lock Installation | measure-first step-by-step: the door's numbers decide the lock; opening with the buy-before-measuring mistake; ending with a two-minute door check |
| Deadbolt Lock Repair | insider symptom-by-symptom diagnosis; opening: surprising specific (the lock is often not the problem); ending: field tip on what to record before calling |
| Deadbolt Lockout Service | problem-solution in the order a lockout unfolds; opening: direct instruction; ending: decision rule for after you're back inside |
| Deadbolt Rekeying | insider: what physically changes inside the cylinder, then a clear rekey-or-replace decision |
| Deadbolt Replacement | compatibility-first decision guide: what must match for a drop-in swap; opening with the 'any deadbolt fits' misconception; ending with a keep-rekey-replace rule |
| Strike Plate Reinforcement | myth-busting problem-solution: the lock rarely breaks, the jamb does; opening with the 'buy a stronger lock' misconception; ending with a pull-one-screw check |
| Double Cylinder Deadbolt Installation | problem-solution, code-first: opens on the sidelight-next-to-the-lock field scenario, walks through our pre-install code check, ends with a lights-off key drill |
| High Security Deadbolt | myth-busting: opens on the 'heavy and expensive means high security' misconception, breaks a lock into three layers (hardware, cylinder, key), ends with a look-it-up-before-you-buy field tip |
| Keyed Alike Deadbolts | decision guide: audit the locks, check keyways, pick the route, then keyed alike vs master keyed for landlords; opening: common misconception (any lock can match any key); ending: practical next step (photograph every cylinder face) |
| Smart Deadbolt Installation | insider: the door decides whether a smart lock works, then a radio comparison; opening with Schlage's 'Lock Jammed' log; ending with the one-finger thumb turn test |
| Albany (city page, live 2026-12-11) | inspection walk-through: what Albany's rental permit inspection checks at each door of a rowhouse entry; opens with a surprising specific (the brochure's exact security wording), ends with a which-door-first decision rule |
| Binghamton (city page, live 2026-12-17) | after-the-flood problem-solution: the 2006 and 2011 crests, what water and silt do inside a deadbolt, then a repair-vs-replace process and the cost factors; opens on a field scenario after the water goes down, ends with a decision rule |
| Buffalo (city page, live 2026-12-08) | insider key plan for the Buffalo double: two households, four exterior doors, shared keys; opens with a field scenario (owner downstairs, tenant upstairs, shared side door), ends with a decision rule for which doors share a key and which never should |
| Ithaca (city page, live 2026-12-20) | renter's-city guide written for two readers, landlords and tenants: inspections and certificates, what rekeying involves, the tenant's ask-first rule, exit-door cylinders, then historic districts and snow; opens on a surprising specific (seven in ten homes rented), ends with a practical next step for each reader |
| Jamestown (city page, live 2026-12-23) | checklist walk-through: the city's own Property Maintenance Self Inspection Checklist item by item ('Secure hinges/locks', 'Fits frame', 'Weather tight', windows 'Emergency escape capabilities') and what each means for a deadbolt; opens with a direct instruction to pull up the checklist, ends with a field tip (lock it gently, no help) |
| Long Beach (city page, live 2026-12-17) | flood-zone mechanics: what raising a house and saltwater flooding do to an entry door and its deadbolt; opens on a field scenario at the top of new stairs, ends with a repair-or-replace decision rule for flooded and raised doors |
| Middletown (city page, live 2026-12-20) | who to call and what gets inspected: matching lock work to Middletown's four rental permit types and the Public Works inspection; opens with a direct instruction (find your permit type), ends with a decision rule on booking lock work before or after the inspection |
| Mount Vernon (city page, live 2026-12-14) | landlord turnover playbook: the order of work between tenants, pinned to the City Code's vacancy and multi-dwelling inspections; opens with a direct instruction to landlords, move-out-to-move-in process strip, ends with a practical next step |
| New Rochelle (city page, live 2026-12-14) | layered upgrade guide for older owner-occupied homes: what makes a door resist entry, ring by ring; opens on the misconception that a pricier lock alone fixes a weak door, concentric-layers diagram, short landlord note, ends with a knock-test field tip |
| New York City (city page, live 2026-12-08) | door-by-door code walk: the hardware NYC law puts on an apartment door, who owns each piece, then prewar and landmark realities; opens on the legal hardware list, ends with a who-to-call-first decision rule for tenants vs owners |
| New York (state page, live 2026-12-08) | rulebook: what the law in New York actually says about the deadbolt on your door, NYC vs the rest of the state; opens with the no-statewide-license fact, ends with a decision rule for which rulebook applies |
| Newburgh (city page, live 2026-12-23) | old-door craft: why a 19th-century stile-and-rail door with a mortise lock pocket is a poor place to bore a modern deadbolt and what we fit instead; opens on a field scenario at a tall East End door, ends with a field tip (find the old pocket before anyone drills) |
| Niagara Falls (city page, live 2026-12-17) | hosts and landlords: keypad deadbolts and code turnover inside the city's short-term rental permit rules (which say nothing about locks); opens with a surprising specific (STRs only in the designated area, never in 3+ unit buildings), ends with a practical next step for a new host |
| North Tonawanda (city page, live 2026-12-23) | myth-busting: 'a 1950s house has a 1950s deadbolt'; mid-century owner-occupied homes and when original hardware should be upgraded; opens with the misconception, ends with a keep / rekey / replace decision rule |
| Poughkeepsie (city page, live 2026-12-20) | small multi-unit and vacant buildings: key control for 2-4 unit houses, securing empty buildings, inspection access and historic-district caution; opens on the surprising 28% vs 64% single-family specific, ends with a practical next step (a door inventory before the call) |
| Rochester (city page, live 2026-12-08) | insider 'what we check' for landlords preparing a Rochester C of O inspection; opens with a direct instruction (pull the last report and the key list), ends with a field tip on walking every door a week before the inspection |
| Rome (city page, live 2026-12-20) | spec-order walk-through for commercial and light-industrial doors: frame, door, lock body, cylinder, key system, with Griffiss and Fort Stanwix as local color; opens with a direct instruction (start with the door and frame), ends with a what-to-photograph-before-calling list |
| Saratoga Springs (city page, live 2026-12-23) | key-control plan for part-time owners: who holds access to a Saratoga Springs house across a year capped at 150 rental days; opens with a direct instruction (count every key and code), ends with a when-to-rekey decision rule |
| Schenectady (city page, live 2026-12-14) | turnover-driven decision guide: Schenectady's rental certificate at every tenant change sets the clock for lock work; opens on the yearly-rekey misconception, ends with a practical next step for booking around a move-out |
| Syracuse (city page, live 2026-12-11) | winter field guide: what snow, salt and freeze-thaw do inside a deadbolt and what not to do when the key won't turn, then broken keys, the Rental Registry lock check and preservation districts; opens on a surprising specific (24.2 inches in one day, 172.9 in 2025), ends with a pre-storm field tip |
| Troy (city page, live 2026-12-17) | door-first repair guide: Troy's old housing racks frames out of square, so the fix starts at the hinges and strike; opens on a field scenario of a bolt hitting the strike, ends with a chalk-the-bolt field tip |
| Utica (city page, live 2026-12-14) | decision guide: repair or replace in a city where almost nine in ten homes predate 1980; opens with a quick answer and the decision rule up front, uses a symptom table and a housing-age ring, ends with a practical next step (the open-door test and three photos) |
| White Plains (city page, live 2026-12-11) | door-placement guide: where a deadbolt belongs in a White Plains rental and where the city's checklist forbids one, then downtown commercial and accessible hardware; opens on a surprising specific (the checklist line quoted), floor-plan infographic, ends with a which-door decision rule |
| Yonkers (city page, live 2026-12-11) | apartment city: owner registration and the maintenance code decide who fixes a door, then historic districts and flood damage; opens on a surprising specific (renters outnumber owners, four in five homes pre-1980), Westchester comparison bars, ends with a repair-rekey-replace decision rule |

## 11. Pre-publish checklist

- [ ] Keyword is in `KEYWORD-MAP.md` and owned by no other page
- [ ] H1 contains the exact keyword; only one H1
- [ ] Exact keyword 5+ times in body (QA count), in first paragraph and in one H2
- [ ] Title max 60 chars (aim 55-60), keyword near start; meta description about 140 chars (135-145) with keyword
- [ ] Answer-first intro, 2-4 sentences, does not restate the title
- [ ] Word count within range for the page type
- [ ] Max 5 contextual internal links in body (new pages: 2-5), each to a different relevant page, from a sentence about that topic, with an anchor that describes the target; trailing slashes
- [ ] `related.ts` entry added and reciprocal links added
- [ ] At least one visual with `<title>`/`<desc>`/text equivalent (new pages: an original infographic)
- [ ] New page: follows New pages (structure from the reader's question, an original infographic, 2-5 body links, no banned AI tells)
- [ ] AI-tell pass (section 4a): grep for the listed words and phrases, read the page aloud, apply the swap test, "matters" at most once
- [ ] 10-15 FAQs, none in `FAQ-REGISTER.md` already
- [ ] Banned words/patterns: zero hits; no em dashes
- [ ] Every fact traceable to a `sources` entry; nothing from the "never invent" list
- [ ] `updated` date set; `published` set for new pages
- [ ] `angle` recorded and added to the color register
- [ ] `npm run build && npm run qa` passes (schema, links, sitemap, duplicates)

## 12. How to add a new page

1. **Claim the keyword**: add a row to `docs/KEYWORD-MAP.md` (keyword, intent, secondary terms, FAQ territory, neighbors).
2. **Create the content file** in the right collection:
   - Service: `src/content/services/{slug}.mdx` (URL becomes `/{slug}/`)
   - Guide: `src/content/guides/{slug}.mdx` (URL becomes `/{slug}/`)
   - **URL rule (owner, 2026-11-14):** every page sits directly after the domain, no subfolders. Keep slugs short, built from the main keyword, and unique across all collections. Hierarchy lives in breadcrumbs and internal links, not in the URL.
3. **Fill the frontmatter** (validated by the schema in `src/content.config.ts`; the build fails on missing fields):

   ```yaml
   ---
   title: "Deadbolt Rekeying"            # display name used in nav/breadcrumbs
   h1: "Deadbolt Rekeying Without Replacing Your Lock"
   metaTitle: "Deadbolt Rekeying: New Keys, Same Lock | Deadbolt Fixers"
   metaDescription: "..."
   keyword: "deadbolt rekeying"
   secondaryKeywords: ["rekey a deadbolt", "rekey vs replace"]
   intent: "transactional"
   intro: "..."                          # answer-first paragraph (rendered under H1)
   keyFacts: ["...", "..."]              # optional
   toc: true
   published: 2026-11-12
   updated: 2026-11-12
   angle: "insider: what changes inside the cylinder"
   faqs:
     - q: "..."
       a: "..."
   sources:
     - title: "..."
       publisher: "..."
       url: "..."
       supports: "..."
   ---
   ```
4. **Write the body** in MDX following §2-§10. Import graphics from `src/components/graphics/`.
5. **Update `src/data/related.ts`** (own entry + reciprocal entries).
6. **Add body links** from 1-3 existing related pages to the new page (see New pages).
7. **Run** `npm run build && npm run qa`. Sitemap, `llms.txt`, nav dropdown (services), hub cards and schema update automatically.
8. **Commit and push** to `main`, then deploy the `dist/` build to Hostinger (no automatic deploy from Git).

## 13. Rule precedence (brief vs global writing guidelines)

The owner's general article guidelines (used across projects) differ from this site's brief in a few places. For this website, **the project brief wins** where they conflict, because pages here are website pages with strict SEO structure rather than standalone articles:

| Topic | General article guideline | This site |
|---|---|---|
| Keyword in H1/title | Title must NOT contain the keyword | H1 and title tag MUST contain the exact keyword |
| Length | 700-1,000 words | Services 1,000-1,800; guides 1,500-2,500 |
| Internal links | Max 2-3 | Max 5 contextual links per page (new pages: 2-5), anchors describe the target |
| FAQ | Optional, 3-4 | Required, 10-15, site-wide unique |
| Banned "unlock" | Banned | Figurative use banned; literal lock use allowed |

Everything else from the general guidelines applies in full: a unique angle/opening/voice/structure per page, no near-duplicate content, a 40-60 word snippet-ready answer early on, no invented facts, short paragraphs, bold used sparingly, and a closing that adds a next step rather than a summary.
