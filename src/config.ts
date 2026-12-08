export const SITE = {
  website: "https://opalski-field-notes.netlify.app/", // single source for the site URL; change here when the domain changes
  author: "Mark Opalski",
  profile: "https://opalski-field-notes.netlify.app/about/",
  portfolio: "https://markopalski.com/", // portfolio homepage, linked from the header; change here if it moves
  desc: "Short case studies on how systems, interfaces, and organizations succeed or fail depending on whether they were built around how people actually perceive, decide, and act.",
  title: "Field Notes",
  eyebrow: "Human Factors / Systems", // shown above the title on the home page
  ogImage: "", // default share image in public/ for non-post pages; empty = none (no og:image)
  postPerPage: 4,
  scheduledPostMargin: 15 * 60 * 1000, // 15 minutes
  showArchives: true,
  dynamicOgImage: true,
  dir: "ltr", // "rtl" | "auto"
  lang: "en", // html lang code. Set this empty and default will be "en"
  timezone: "America/New_York", // Default global timezone (IANA format) https://en.wikipedia.org/wiki/List_of_tz_database_time_zones
} as const;
