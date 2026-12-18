// eToro — UK Marketing (generalist: campaigns, copy, creative briefs, partners, launches).
// Canary Wharf, hybrid 3 days. 1–3 years. AI used daily by the team.
//
// The JD does not say "crypto", so "digital assets" is used. Creative briefing is the
// JD's first requirement, so the creative-briefs bullet is included. FinProm is left out
// (the JD does not ask about compliance). Her rules and approved language: AI UGC story
// in her version (spotted competitors, built in 2 weeks, skill handed to the team).
//
// Refreshed Dec 2026: regions, full AI UGC results, events (Breakpoint), influencer/KOL, Canva.
// Not claimed: sponsorships, podcasts, invoices, organic social,
// Salesforce Marketing Cloud. See applications/etoro/jd-read.md.

const { contact, educationWithMark } = require("./common.cjs");

module.exports = {
  slug: "etoro-marketing",
  label: "eToro — UK Marketing",
  name: "JESSIE CHAN",
  contact,

  profile:
    "B2C fintech marketer working across campaigns, copy, creative, partners and events in the UK, US, EU " +
    "and Africa. I write the briefs and the copy myself, coordinate launches with partners and internal " +
    "teams, and create assets in Canva and Figma. I use AI to solve marketing problems, whether improving " +
    "current workflows or opening new acquisition funnels.",

  sections: [
    {
      heading: "EXPERIENCE",
      roles: [
        {
          org: "Graduate Growth Marketing Manager",
          dates: "May 2026 – Present",
          sub: "Blockchain.com, London, United Kingdom  |  Retail, Wealth and Institutional",
          bullets: [
            "Built the company's first in-house AI UGC workflow in 2 weeks after spotting competitors running AI-generated ads, cutting production time by 75%, lifting CTR from 0.4% to 1.15% (+188%), cutting CPI from $25 to $6 (−76%) and driving 600+ installs in the first 7 days after I recreated the creative for our rebranded yield product, then built a prompt-generation skill and handed it over to the team",
            "Delivered 30+ creative briefs and 40 ads across 9 channels, writing the copy for every paid ad myself, and directed 50+ assets to 3 external partners across multiple markets",
            "Delivered the relaunch of our rebranded yield product end to end, building new landing pages with front-end engineers, writing copy that balanced marketing and compliance, and updating FAQs with Customer Success",
            "Converted 4 high net worth clients onto the loans product in Malaysia within 1 month of launch by coordinating the campaign across KOL, influencer, affiliate and referral partners and setting up a compliance review with Legal",
            "Drove about 1,000 approved registrations and 500 attendees for our London event around Solana Breakpoint, and supported a Malta dinner for 16 members of operators' senior leadership",
            "Took over a $600,000 rewards campaign at three days' notice, re-planning the next wave and aligning the CMO, Trading, Product, Legal and an external partner on new regions, volumes and dates",
            "Increased email open rate by 10% by building API tools that localise Iterable (CRM) emails into 24 languages",
            "Increased user retention by 12% by researching why users dropped off our perps product and working with Product to rewrite the in-app explainer and help page",
          ],
        },
        {
          org: "Performance Marketer",
          dates: "Feb 2025 – Apr 2026",
          sub: "Malaberg, London, United Kingdom",
          bullets: [
            "Lifted landing page CTR by 20%, conversion rate by 25% and average order value by 16% then a further 10% by designing a new funnel in a trusted editorial style in Figma",
            "Drove 120% ROAS on £50k+ monthly paid budget",
          ],
        },
      ],
    },
    educationWithMark,
    {
      heading: "SKILLS",
      skills: [
        { label: "Marketing", text: "Campaign coordination and project management, product launches, tactical promotions, copywriting (email, landing pages, notifications, app store, paid ads), creative briefs for designers and videographers, partner and stakeholder management, events and activations" },
        { label: "Channels", text: "CRM and email marketing (Iterable), paid social (Meta, TikTok, X, LinkedIn), Google Ads, influencer and KOL partnerships, B2C fintech" },
        { label: "Design & AI tools", text: "Canva, Figma, Photoshop, AI tools for drafting, ideation, research and editing (Claude, Gemini), AI video (Runway, ElevenLabs), Claude Code workflows" },
        { label: "Languages", text: "English, Mandarin, Cantonese (native), Malay (fluent)" },
      ],
    },
  ],
};
