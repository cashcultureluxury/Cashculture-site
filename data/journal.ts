// Journal posts (the site's blog). Each post is a list of sections; each
// section can show product picks that link to their product pages.

export type JournalPick = { name: string; price: string; image: string; href: string };

export type JournalSection = {
  emoji?: string;
  heading: string;
  body: string[];
  picks?: JournalPick[];
  cta?: { label: string; href: string };
};

export type JournalPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO date
  image: string;
  imageAlt: string;
  ogImage: string;
  intro: string[];
  sections: JournalSection[];
  outro: string[];
};

export const JOURNAL: JournalPost[] = [
  {
    slug: "holiday-gift-guide-2026",
    title: "The Cash Culture Holiday Gift Guide 2026: Gift the Ones Who Build",
    excerpt:
      "The lights are up, the list is long, and somebody on it never stops working. Here's what to wrap for the hustlers, creators and dreamers in your life this season.",
    date: "2026-12-02",
    image: "/images/journal-holiday-gift-guide.webp",
    imageAlt: "Cash Culture Holiday Gift Guide 2026 with the Tapestry Hoodie and the CC Beanie under holiday lights",
    ogImage: "/images/journal-holiday-gift-guide-og.jpg",
    intro: [
      "The lights are up. The playlist is on. And somewhere on your list is the one person who never really takes a day off.",
      "The one building a business from a laptop at the kitchen table. The coach still drawing up plays at midnight. The artist, the barber, the student, the new mom, the dreamer. This season, give them something that says I see the work.",
      "Welcome to the Cash Culture Holiday Gift Guide. 🎄",
    ],
    sections: [
      {
        emoji: "🎁",
        heading: "The Cozy One: the Hoodie ($65)",
        body: [
          "Nothing says \"stay warm out there\" like 360 GSM heavyweight cotton. Our vintage-washed hoodies are built for cold Baltimore mornings and long nights of work.",
        ],
        picks: [
          { name: "No Limits Hoodie", price: "$65", image: "/images/ess-rednolimit-front.webp", href: "/essentials/ess-hoodie-rednolimit" },
          { name: "SZA Hoodie", price: "$65", image: "/images/ess-butterfly-front.webp", href: "/essentials/ess-hoodie-butterfly" },
          { name: "Money Bear Hoodie", price: "$65", image: "/images/ess-teddyhoodie-front.webp", href: "/essentials/ess-hoodie-teddy" },
        ],
        cta: { label: "Shop Hoodies", href: "/essentials#hoodies" },
      },
      {
        emoji: "✨",
        heading: "The Easy Win: the Graphic Tee ($45)",
        body: [
          "Boxy, heavyweight and made to layer under everything. Perfect for Secret Santa, the coworker who gets it, or stacking two under the tree.",
        ],
        picks: [
          { name: "Romance Tee", price: "$45", image: "/images/ess-romance-front.webp", href: "/essentials/ess-tee-romance" },
          { name: "Worldwide Tee", price: "$45", image: "/images/ess-worldwide-front.webp", href: "/essentials/ess-tee-worldwide" },
          { name: "LDR Cash Tee", price: "$45", image: "/images/ess-energy-front.webp", href: "/essentials/ess-tee-energy" },
        ],
        cta: { label: "Shop Tees", href: "/essentials#tees" },
      },
      {
        emoji: "🧸",
        heading: "The Christmas Morning Fit: Hoodie + Bottoms",
        body: [
          "Pair any hoodie with the Silent Bear Joggers or SZA Sweatpants and you've got the outfit they'll live in from Christmas morning to New Year's Day.",
        ],
        picks: [
          { name: "Silent Bear Joggers", price: "$55", image: "/images/ess-silentlovejoggers-front.webp", href: "/essentials/ess-joggers-silentlove" },
          { name: "SZA Sweatpants", price: "$55", image: "/images/ess-szasweatpants-front.webp", href: "/essentials/ess-bottoms-szapants" },
        ],
        cta: { label: "Shop Bottoms", href: "/essentials#bottoms" },
      },
      {
        emoji: "🎄",
        heading: "The Stocking Stuffer: the CC Beanie ($30)",
        body: [
          "Jacquard-knit with the Cash Culture dice, in colorways that pop under the lights. Small enough for the stocking, loud enough to get noticed.",
        ],
        picks: [
          { name: "CC Beanie, Black & Green", price: "$30", image: "/images/beanie-black-green.webp", href: "/luxury/silk-beanie" },
          { name: "CC Beanie, Black & Red", price: "$30", image: "/images/beanie-black-red.webp", href: "/luxury/silk-beanie" },
          { name: "CC Beanie, Black & Purple", price: "$30", image: "/images/beanie-black-purple.webp", href: "/luxury/silk-beanie" },
        ],
        cta: { label: "Shop Beanies", href: "/luxury/silk-beanie" },
      },
      {
        emoji: "🥂",
        heading: "The Showstopper: the Luxury Trench ($250)",
        body: [
          "For the one who earned it this year. A premium wool-blend shell, quilted lining and red stitching, with our patch on the inside where only they know it's there. Grey, Camel or Black, in a limited production run.",
          "This is the gift they unwrap last.",
        ],
        picks: [
          { name: "Luxury Trench, Grey", price: "$250", image: "/images/trench-grey.webp", href: "/luxury/trench-coat" },
          { name: "Luxury Trench, Camel", price: "$250", image: "/images/trench-camel.webp", href: "/luxury/trench-coat" },
          { name: "Luxury Trench, Black", price: "$250", image: "/images/trench-black.webp", href: "/luxury/trench-coat" },
        ],
        cta: { label: "Shop the Trench", href: "/luxury/trench-coat" },
      },
      {
        emoji: "❄️",
        heading: "The One Worth Waiting For: the Tapestry Hoodie",
        body: [
          "Woven, not printed, and sold out. It's coming back for the new year. Get on the waitlist and be first when it drops. It makes a pretty good IOU card, too.",
        ],
        cta: { label: "Join the Waitlist", href: "/luxury" },
      },
      {
        emoji: "📦",
        heading: "Before You Go: Order Early",
        body: [
          "Every Cash Culture piece is made to order just for you, so give it a little time to make the trip. Orders over $75 ship free.",
          "Need help choosing? DM us @cashcultureluxury and we'll help you find the perfect gift.",
        ],
      },
    ],
    outro: ["From our family to yours: happy holidays, and keep building. 🖤"],
  },
];

export function journalPost(slug: string): JournalPost | undefined {
  return JOURNAL.find((p) => p.slug === slug);
}

export function formatJournalDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}
