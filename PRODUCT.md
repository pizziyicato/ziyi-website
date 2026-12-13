# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary.** Bankers and recruiters in corporate banking, investment banking and private banking who look Ziyi up after an application, a coffee chat or a cold email. They know his name and the context of that contact. They come to check who he is and whether there is real experience behind it, and they spend under a minute.

**Secondary.**
- Startup founders Ziyi works with. What that work is has not been described, so the site says nothing about it until he does.
- Readers of his newsletter, Merlion Macro, who want to know who writes it.

Every visitor has the same job. Leave within a minute knowing who Ziyi is, what he has actually done and how to reach him.

## Product Purpose

The personal website of Ziyi Cao, a Year 2 student at NUS (academic year 2026/27, as of October 2026) in the Business Administration (Finance) and Social Sciences (Economics) double degree, with a 2nd Major in Performing Arts (Music). He is recruiting for corporate banking, investment banking and private banking, and the site exists so the people he meets along the way can check him quickly and get in touch.

Success is a visitor who, after a short scan, can say who he is, name what he has done, and either download his CV or contact him.

Recruiting explains who visits. It never appears on the site. Ziyi chose to say nothing about recruiting or target divisions and let the experience speak for itself.

## Positioning

Most student sites lead with what the student wants and how they would like to be seen. This one leads with a record a banker can check in a minute. MAS, corporate credit at Agricultural Bank of China Singapore and head of the FICC desk at Apeiron, each named exactly as on his CV. His own newsletter, Merlion Macro. Technical projects he built. A 2nd Major in Performing Arts (Music) and double bass in the NUS Symphony Orchestra. No one else can truthfully claim that combination, so the site never has to argue for it. Student clubs stay off this page. They live on his LinkedIn.

## Operating Context

- Visitors arrive by looking him up after a specific contact. The site has to work as the answer to a search for his name and as the target of any link he shares.
- Visits last under a minute. The site is built mobile first.
- The site and the CV must never disagree. AGENTS.md already limits internship detail to what the CV says.
- Merlion Macro has its own home outside this site, which its launch plan names as Substack. The writing page points readers there. Whether it also hosts any pieces is an open decision.
- The launch plan treats Merlion Macro as general commentary, not advice. Nothing on this site frames it as investment advice or claims results for it.

## Capabilities and Constraints

**Scope for now.** One main page and one writing page, nothing else.

- The main page holds a short intro, experience, Merlion Macro and other writing, a few technical projects, music, a CV download and contact details.
- Experience entries, in Ziyi's words. MAS. Corporate credit at Agricultural Bank of China Singapore. Head of the FICC desk at Apeiron. NUS Risk Society and NUS Economics Society are not on the site. He asked for them removed in December 2026.
- Music, in his words. Double bass in the NUS Symphony Orchestra and NUS Wind Symphony, and a 2nd Major in Performing Arts (Music).
- The writing page lists Merlion Macro and other writing.

**Technical.**
- Astro with static output, fast, as Ziyi asked. No server code and no client side JavaScript beyond what a feature truly needs. Mobile first.
- npm only. Box storage, `history.git` and the dot file backup follow AGENTS.md, and those rules bind every change.
- Vercel is the intended host, building with `npm run build` (AGENTS.md).

**Content rules.**
- Internship details never go beyond what his CV says.
- Never invent claims, employers, numbers or results.
- Public contact is email, LinkedIn and GitHub only. No phone number, Telegram or booking link.
- No line about recruiting, target divisions or availability.
- Missing content becomes a visible placeholder starting with `[TODO Ziyi]` and saying what is needed, so `rg -F "[TODO Ziyi]"` lists every gap. Each build ends with that list for Ziyi.

**Terminology.** MAS is the Monetary Authority of Singapore. FICC is fixed income, currencies and commodities. The second major is called 2nd Major in Performing Arts (Music). Never call it the Yong Siew Toh Conservatory. That is not the official name.

**Open decisions.**
- Email address and GitHub profile. Git commits use the handle `pizziyicato`. LinkedIn is https://www.linkedin.com/in/cziyi.
- The CV file, and which version goes up if he keeps more than one.
- Role title, team and dates for each experience entry as on the CV, and a plain line on what Apeiron is.
- Merlion Macro status, URL, which issues to list, and a one line description in his words.
- Whether other writing exists yet.
- Whether the writing page hosts full pieces or only links out.
- Technical project names, what each does, and links.
- Anything on music beyond the orchestra, such as recordings or concerts.
- Whether to use a photo at all. None has been provided.
- Whether the work with startup founders appears on the site.
- Domain name.

## Brand Commitments

- **Name.** The site is Ziyi's own, under his name. Merlion Macro is a separate brand with its own identity, described in its launch plan. Whether this site echoes that identity is a later design decision, not a commitment.
- **Voice.** Written in Ziyi's voice. Plain, specific and humble, like a real student wrote it. No marketing language and nothing that reads as AI polished. No em dashes or other dashes, no colons and no semicolons in site copy.
- **Silence on recruiting.** No stated goals, target divisions or "open to" lines.
- **What would feel wrong, in Ziyi's words.** A generic portfolio template anyone could have. Anything too flashy or arty for a banker reading it. A LinkedIn profile pasted onto a page.
- **Look, pinned by Ziyi.** The site should feel like the J.P. Morgan Private Bank site. Quiet, editorial, charcoal and warm paper, not the night instrument, not Apple, and not the retired research note. Libre Caslon Display carries the name and section titles. Google Sans Flex carries the body.

## Evidence on Hand

Confirmed by Ziyi.
- His name on the site reads Ziyi Cao.
- Degree, year, both majors of the double degree, and a 2nd Major in Performing Arts (Music).
- The five experience names listed above.
- Merlion Macro exists and he writes it. Other writing is mentioned but not listed.
- He built a few technical projects. None are named yet.
- Double bass in the NUS Symphony Orchestra and NUS Wind Symphony.

Found on this machine, to confirm before use.
- Git commit handle `pizziyicato`.
- A Merlion Macro launch plan summary dated 26 August 2026, at `~/.claude/plugins/cache/merlion-macro-plugin-pack/merlion-suite/1.0.0/references/ARTIFACT_REQUIREMENTS.md`. It describes a weekly multi asset global macro letter from Singapore with an Asian lens, published on Sundays, and states that it is not proof anything is live.

Not on hand. Ziyi chose placeholders for all of it.
- CV PDF, headshot, contact addresses, project names and links, writing links, music recordings or concert listings.

Never fabricate.
- Numbers of any kind, including grades, deal sizes, returns, subscriber counts, open rates or view tracker results.
- Awards, scholarships or rankings.
- Internship work beyond the CV.
- Quotes or testimonials.
- Project names or descriptions, concert names, dates or repertoire, and newsletter issue titles or links.

## Product Principles

1. **One minute, three answers.** Who he is, what he has done, how to reach him. A section that serves none of these moves to the writing page or goes.
2. **The record, not the pitch.** No recruiting line, no adjectives about himself, no claims about how he wants to be seen. Show what he did and let the reader judge.
3. **Checkable or absent.** Every fact traces to his CV, a link or his own words. A gap stays a visible placeholder, never filler.
4. **His voice.** Plain, specific and humble. If a line sounds like a brochure or a chatbot, rewrite it.
5. **Light and fast.** Static, mobile first, and quick on a phone.
