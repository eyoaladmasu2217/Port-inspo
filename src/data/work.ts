export type Work = {
  slug: string;
  title: string;
  kicker: string;
  tags: string[];
  year: string;
  fill: string;
  lead: string;
  results: { value: string; label: string }[];
  body: { type: "p" | "h2" | "pull"; text: string }[];
};

export const work: Work[] = [
  {
    slug: "atlas",
    title: "A design system that ships itself",
    kicker: "Atlas, my own prototyping studio",
    tags: ["Design tool", "Design engineering", "AI"],
    year: "2026",
    fill: "ember",
    lead: "Atlas is where I prototype in a product's own code. One iteration takes about twenty minutes instead of half a day, and every version remembers who changed it and why.",
    results: [
      { value: "90%", label: "faster iteration" },
      { value: "23 min", label: "per version" },
      { value: "12", label: "teams onboard" },
    ],
    body: [
      {
        type: "p",
        text: "Most design tools ask a team to describe the product twice: once as a picture, and again as the code that ships. That gap is where the details get lost. Atlas closes it by making the prototype the source and the source the prototype.",
      },
      {
        type: "h2",
        text: "The system underneath",
      },
      {
        type: "pull",
        text: "Precision with imperfection. Utility with intention.",
      },
      {
        type: "p",
        text: "Every screen is a small contract: tokens in, interface out. Change a token and the consequence shows up in the same breath, which makes the boring decisions cheap and leaves the interesting ones room to breathe.",
      },
      {
        type: "p",
        text: "Because each version keeps its history, review stops being archaeology. You can read the reasoning in place, line by line, and the reason a thing looks the way it does is never more than one click away.",
      },
    ],
  },
  {
    slug: "orbit",
    title: "A search bar that cut booking from nine taps to four",
    kicker: "Orbit, a marketplace for local services",
    tags: ["Marketplace", "Search", "Interaction"],
    year: "2025",
    fill: "ocean",
    lead: "Orbit is a marketplace for booking local services. Booking a massage in another city for a Saturday took nine taps. I rebuilt search around a single sentence, and the same errand takes four.",
    results: [
      { value: "9 → 4", label: "taps to book" },
      { value: "2 wks", label: "build time" },
      { value: "+31%", label: "completed bookings" },
    ],
    body: [
      {
        type: "p",
        text: "The old flow was a form pretending to be a conversation. Every field asked a question in the order the database wanted, not the order a person thinks. The fix was to let people write the errand the way they'd say it out loud.",
      },
      {
        type: "h2",
        text: "One sentence, four taps",
      },
      {
        type: "p",
        text: "Type the need, confirm the place, pick the time, done. Everything the form used to ask was already inside the sentence, so the interface just had to stop asking twice.",
      },
      {
        type: "pull",
        text: "Answer instantly, never hurry.",
      },
      {
        type: "p",
        text: "The result was not a smarter search box. It was fewer decisions, staged in the order people actually make them.",
      },
    ],
  },
  {
    slug: "signal",
    title: "A dashboard that made the room go quiet",
    kicker: "Signal, energy management for the plant floor",
    tags: ["Dashboard", "Data", "Craft"],
    year: "2025",
    fill: "graphic",
    lead: "Signal runs plants that turn sun and wind into fuel. For the world's largest energy event, three of us had three weeks to make it readable from across a room without changing how an operator reads it.",
    results: [
      { value: "3 wks", label: "to ship" },
      { value: "3", label: "people" },
      { value: "40 ft", label: "readable at" },
    ],
    body: [
      {
        type: "p",
        text: "Operators don't read dashboards; they scan them. The old screen was honest and unreadable, a wall of numbers that rewarded staring and punished glancing. We kept the data and rebuilt the hierarchy around distance instead of detail.",
      },
      {
        type: "h2",
        text: "Designed for the back row",
      },
      {
        type: "p",
        text: "Three sizes, three jobs. At forty feet you get state. At ten you get trend. At arm's length you get the number you came for. The same screen tells three stories without lying to any of them.",
      },
      {
        type: "pull",
        text: "Show the calls. Take it out.",
      },
      {
        type: "p",
        text: "By the end of the event, the screen was the demo. Not because it was clever, but because a person across the room could tell what was happening without being told.",
      },
    ],
  },
];

export function getWork(slug: string): Work | undefined {
  return work.find((item) => item.slug === slug);
}
