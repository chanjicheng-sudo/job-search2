// Merge — marketing: search and AI visibility, marketing ops, outreach and events. Regulated
// stablecoin payments infrastructure. Ad does not say "crypto" → "digital assets". AI-led
// profile (technical role), first line plain ("Growth marketer", not "technically minded").
// Not claimed: website SEO, AEO, Webflow, PR. See applications/merge/jd-read.md.

const { contact, educationWithMark } = require("./common.cjs");

module.exports = {
  slug: "merge-marketing",
  label: "Merge — Marketing (search, AI visibility, ops)",
  name: "JESSIE CHAN",
  contact,

  profile:
    "Growth marketer at a digital asset exchange, working across retail, wealth and institutional products " +
    "in the UK, US, EU and Africa. I build the tools behind our marketing myself, from automated reporting " +
    "with Claude Code and MCP connectors to API tools and bots, and I run search optimisation, outreach and " +
    "events. I use AI to solve marketing problems, whether improving current workflows or opening new " +
    "acquisition funnels.",

  sections: [
    {
      heading: "EXPERIENCE",
      roles: [
        {
          org: "Graduate Growth Marketing Manager",
          dates: "May 2026 – Present",
          sub: "Blockchain.com, London, United Kingdom  |  Retail, Wealth and Institutional",
          bullets: [
            "Built the company's first in-house AI UGC workflow in 2 weeks on my own initiative, cutting production time by 75%, lifting CTR from 0.4% to 1.15% (+188%), cutting CPI from $25 to $6 (−76%) and driving 600+ installs in the first 7 days after I recreated the creative for our rebranded yield product, then built a prompt-generation skill and handed it over to the team",
            "Grew first-time installs from ~20k to ~28k (+40%) in two months by using the AppFollow API to scrape and rank competitor keywords and rebuilding our App Store search listings in 14 languages",
            "Cut reporting time by ~10 hours a month by building automated reporting with Claude Code and MCP connectors, and worked with Data Engineering, AI Engineering and Security to launch it as a company-wide dashboard",
            "Sourced 3 major high net worth clients by spotting a market shift under MiCAR, building an outreach list of 80 publishers with AI and running the outreach myself",
            "Generated 20+ targeted leads at ~$140 per lead for our iGaming expansion by building a list of 120 contacts and running LinkedIn lead gen ads, leading to a Malta dinner for 16 members of operators' senior leadership",
            "Drove about 1,000 approved registrations and 500 attendees for our London event around Solana Breakpoint by boosting posts on X and running web campaigns",
            "Increased email open rate by 10% by building API tools that localise Iterable (CRM) campaigns into 24 languages",
            "Rebuilt the web pages for our rebranded yield product with front-end engineers, balancing copy for marketing and compliance and updating FAQs with Customer Success",
          ],
        },
        {
          org: "Performance Marketer",
          dates: "Feb 2025 – Apr 2026",
          sub: "Malaberg, London, United Kingdom",
          bullets: [
            "Lifted landing page CTR by 20%, conversion rate by 25% and average order value by 16% then a further 10% by designing a new funnel in a trusted editorial style",
            "Drove 120% ROAS on £50k+ monthly paid budget",
          ],
        },
      ],
    },
    educationWithMark,
    {
      heading: "SKILLS",
      skills: [
        { label: "Search & visibility", text: "App Store and Google Play search optimisation, keyword research (AppFollow API), Custom Product Pages, website content and landing pages, Figma, Canva" },
        { label: "Marketing operations", text: "AI and LLM tools (Claude Code, Cursor, Gemini), MCP connectors, API integrations, automations and bots (fly.io), automated reporting and dashboards, marketing performance tracking, CRM (Iterable), spreadsheets (Excel), Power BI" },
        { label: "Outreach & events", text: "Cold outreach and follow-up, relationship building, prospect lists, LinkedIn lead gen, industry events and brand awareness, event promotion and registrations (Luma), partner and stakeholder coordination" },
        { label: "Digital assets & payments", text: "Exchange products (yield, loans, perps), stablecoins, institutional clients, UK FinProm, MiCAR" },
        { label: "Languages", text: "English, Mandarin, Cantonese (native), Malay (fluent)" },
      ],
    },
  ],
};
