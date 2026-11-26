/**
 * LinkedIn content for the "Recent posts" section.
 *
 * The site pulls posts from LINKEDIN_FEED_URL at build time (see
 * lib/linkedinFeed.ts). The posts below are used in two ways:
 *
 *   1. Posts with a `publishedAt` month newer than the newest post in the
 *      live feed are shown ahead of the feed posts. This keeps the section
 *      current when the feed provider stops syncing.
 *   2. If the feed is missing or fails, these posts are shown on their own.
 *
 * ─── HOW TO ADD A POST ─────────────────────────────────────────────
 * 1. Open the post on LinkedIn, click "..." → "Copy link to post".
 * 2. Paste it as `url` (until then the card links to the profile).
 * 3. Set `publishedAt` to the month it went out, e.g. "2026-11".
 * 4. Add an `alt` description if the card has a content image.
 * ──────────────────────────────────────────────────────────────────
 */

export type LinkedInPost = {
  /** The 19-digit activity ID from urn:li:activity:XXXXXXXXXX */
  activityId?: string;
  /** Direct post URL (used as fallback link if no activityId) */
  url: string;
  /** Date label shown on the card e.g. "Mar 2026 · Munich" */
  date: string;
  /** Card headline */
  title: string;
  /** Short blurb */
  body: string;
  /** Local image path under /public/assets, or null for a hatched placeholder */
  image: string | null;
  /** Alt text for `image`. Leave empty for decorative images. */
  alt?: string;
  /** ISO date or "YYYY-MM" month, used to order curated posts against the feed */
  publishedAt?: string;
  /** Card size in the responsive grid (reassigned by position when rendered) */
  size: "lg" | "md" | "sm" | "tall" | "wide";
};

/** Personal LinkedIn profile URL - used as fallback CTA. */
export const LINKEDIN_PROFILE = "https://www.linkedin.com/in/simoneldavid/";

/**
 * The big "Latest from LinkedIn" embed at the top of the section.
 *
 * Set `activityId` to render the official LinkedIn iframe. Leave empty
 * to show a styled fallback card that links to the profile.
 *
 * Recommended height matches LinkedIn's own embed sizes (around 540 / 600 / 700).
 */
export const LATEST_POST: {
  activityId?: string;
  height?: number;
  headline: string;
  url: string;
} = {
  // TODO: paste your activity ID here when you want a live embed.
  // activityId: "7000000000000000000",
  height: 600,
  headline:
    "Representing Romania's space ambition at TUM Munich - a continuation of the work that started as Community Manager four years ago.",
  url: LINKEDIN_PROFILE,
};

/**
 * Hand-picked posts, most recent first. See the note at the top of this file
 * for how they are combined with the live feed.
 */
export const POSTS: LinkedInPost[] = [
  {
    // TODO: replace with the post URL
    url: LINKEDIN_PROFILE,
    publishedAt: "2026-11",
    date: "Nov 2026",
    title: "BraveTech EU DefTech Forge Romania retrospective",
    body: "Looking back on the Romanian edition, organised by ROSPIN with the \"Nicolae Bălcescu\" Land Forces Academy in Sibiu: four challenges and 340 people from 164 organisations.",
    image: null,
    size: "lg",
  },
  {
    // TODO: replace with the post URL
    url: LINKEDIN_PROFILE,
    publishedAt: "2026-11",
    date: "Nov 2026",
    title: "Lighting the Way #02: A Company That Made Room for My Dreams",
    body: "Part two of Lighting the Way, my series about growing at COERA.",
    image: null,
    size: "md",
  },
  {
    // TODO: replace with the post URL
    url: LINKEDIN_PROFILE,
    publishedAt: "2026-11",
    date: "Nov 2026",
    title: "Code & Cookies: a charity hackathon in Cluj-Napoca",
    body: "11-13 December 2026. Teams build digital solutions for NGOs and local causes, and each participant brings a gift for a child in residential care instead of paying a fee.",
    image: null,
    size: "md",
  },
  {
    // TODO: replace with the post URL
    url: LINKEDIN_PROFILE,
    publishedAt: "2026-10",
    date: "Oct 2026 · Antalya",
    title: "Space is not just for superpowers",
    body: "IAC 2026 in Antalya, Türkiye: representing ROSPIN, with four papers, two of them as first author.",
    image: null,
    size: "tall",
  },
  {
    // TODO: replace with the post URL
    url: LINKEDIN_PROFILE,
    publishedAt: "2026-10",
    date: "Oct 2026",
    title: "Lighting the Way #01: The People Who Help Us Grow",
    body: "Part one of Lighting the Way, my series about growing at COERA.",
    image: null,
    size: "md",
  },
  {
    url: LINKEDIN_PROFILE,
    date: "Apr 2026 · Munich",
    title: "Representing the Romanian space ecosystem at TUM",
    body: "Presenting ROSPIN's vision to an international audience at the Technical University of Munich.",
    image: "/assets/event-rospin-ecosystem-tum.jpg",
    alt: "Simonel presenting the talk The Romanian Space Ecosystem for ROSPIN at TUM in Munich",
    size: "lg",
  },
  {
    url: LINKEDIN_PROFILE,
    date: "Apr 2026 · Cluj-Napoca",
    title: "Mentor at Cluj Startups",
    body: "Joined the Cluj Startups mentor wall to support early-stage founders on product and cloud architecture.",
    image: "/assets/cluj-startups-mentor.jpg",
    alt: "Simonel's profile card on the Founders Hive mentor wall",
    size: "md",
  },
  {
    url: LINKEDIN_PROFILE,
    date: "Feb 2026 · FAST Conference",
    title: "The AIM-Space EO Platform: turning satellite data into product",
    body: "What it takes to translate pixels into a roadmap customers can buy.",
    image: "/assets/event-aim-space.jpg",
    alt: "Simonel presenting the AIM-SPACE EO Platform on stage at FAST 2026",
    size: "md",
  },
  {
    url: LINKEDIN_PROFILE,
    date: "Dec 2025 · Sibiu",
    title: "Defense-X Winner · EOSec",
    body: "What we built in 48 hours: SAR + multispectral monitoring for critical infrastructure and border-change detection.",
    image: "/assets/event-defense-x-winning-teams.jpg",
    alt: "The Defense-X Hackathon winning teams on stage with diplomas in Sibiu",
    size: "tall",
  },
  {
    url: LINKEDIN_PROFILE,
    date: "2026 · CNCF Cluj-Napoca",
    title: "Kubernetes Autoscaling: The Road to Karpenter",
    body: "Speaker recap from RebelDot. Efficient infrastructure without the guesswork.",
    image: "/assets/event-cncf-cluj.jpg",
    alt: "Simonel speaking about Kubernetes autoscaling with Karpenter at the CNCF Cluj-Napoca meetup at RebelDot",
    size: "md",
  },
  {
    url: LINKEDIN_PROFILE,
    date: "Jan 2025 · Madrid",
    title: "ESA Datalabs · Ariel Hackathon",
    body: "Three days, one ML model for instrument noise analysis on the Ariel exoplanet mission.",
    image: "/assets/event-ariel-hackathon-madrid.jpg",
    alt: "Participants working in the ESA Datalabs Ariel Hackathon 2025 hall in Madrid",
    size: "wide",
  },
];
