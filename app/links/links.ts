// Content for /links, the Instagram link-in-bio page. The page mirrors what
// has been posted on @wrtp.us, so a stop is listed here only once its
// narrative is published on whatsyourtake.us. Newest first; the first entry
// gets the large card.

export type PinnedLink = {
  name: string;
  domain: string;
  href: string;
  tone: "ink" | "orange" | "periwinkle";
};

export const PINNED: PinnedLink[] = [
  { name: "We (ARE) the People", domain: "wrtp.us", href: "https://wrtp.us", tone: "ink" },
  {
    name: "What would you remind an American in 2076?",
    domain: "whatsyourtake.us",
    href: "https://whatsyourtake.us",
    tone: "orange",
  },
  {
    name: "It's our money.",
    domain: "itsourmoney.us",
    href: "https://itsourmoney.us",
    tone: "periwinkle",
  },
];

export type StopLink = {
  number: number;
  title: string;
  shortTitle?: string;
  city: string;
  date: string; // ISO date, local to the stop
  takes: number;
  summary: string;
  slug: string; // whatsyourtake.us/events/<slug>
  photo: string; // under public/
  photoAlt: string;
};

// Stop 07 (KultureCity Birmingham Race, 2026-11-21-birmingham) goes here
// once its narrative is up.
export const STOPS: StopLink[] = [
  {
    number: 6,
    title: "The 2026 Arkansas Cornbread Festival",
    shortTitle: "Arkansas Cornbread Festival",
    city: "Little Rock, AR",
    date: "2026-11-07",
    takes: 42,
    summary:
      "The first stop outside Texas. A login bug, a laptop in the car, a fix pushed mid-table, and ice cream at Loblolly after.",
    slug: "2026-11-07-little-rock",
    photo: "/links/stop-06.jpg",
    photoAlt: "The What’s Your Take? table at the Arkansas Cornbread Festival",
  },
  {
    number: 5,
    title: "ArtsGoggle presented by Frost",
    city: "Fort Worth, TX",
    date: "2026-10-24",
    takes: 139,
    summary:
      "It started with a conversation with a stranger and ended up generating over a hundred others.",
    slug: "2026-10-24-fort-worth",
    photo: "/links/stop-05.jpg",
    photoAlt: "The What’s Your Take? table at ArtsGoggle on Magnolia Avenue",
  },
  {
    number: 4,
    title: "No Kings: Vote Early Dallas",
    city: "Dallas, TX",
    date: "2026-10-17",
    takes: 59,
    summary: "First time with help, stickers, and a space to slow down and reflect.",
    slug: "2026-10-17-dallas",
    photo: "/links/stop-04.jpg",
    photoAlt: "The What’s Your Take? table at Pacific Plaza",
  },
  {
    number: 3,
    title: "Cima Arts: Texas on Fire",
    city: "Dallas, TX",
    date: "2026-10-04",
    takes: 18,
    summary: "Indoors for the first time. The table also got a skirt.",
    slug: "2026-10-04-dallas",
    photo: "/links/stop-03.jpg",
    photoAlt: "The What’s Your Take? table at Four Corners Brewing Co.",
  },
  {
    number: 2,
    title: "Republican National Convention: Day 2",
    shortTitle: "RNC: Day 2",
    city: "Dallas, TX",
    date: "2026-09-10",
    takes: 8,
    summary: "No table, just a poster board. Lesson learned: the table is the point.",
    slug: "2026-09-10-dallas",
    photo: "/links/stop-02.jpg",
    photoAlt: "The What’s Your Take? poster board near the American Airlines Center",
  },
  {
    number: 1,
    title: "Midsummer Art Fair",
    city: "Dallas, TX",
    date: "2026-08-15",
    takes: 18,
    summary: "Heat index of 106º. The first-ever take came from a 7-year-old.",
    slug: "2026-08-15-dallas",
    photo: "/links/stop-01.jpg",
    photoAlt: "The pilot What’s Your Take? table at the Goldmark Cultural Center",
  },
];

export function stopHref(stop: StopLink) {
  return `https://whatsyourtake.us/events/${stop.slug}`;
}

export function stopLabel(stop: StopLink) {
  const date = new Date(`${stop.date}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
  return `Stop ${String(stop.number).padStart(2, "0")} · ${stop.city} · ${date}`;
}
