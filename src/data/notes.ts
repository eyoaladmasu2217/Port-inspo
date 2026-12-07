export type Note = {
  slug: string;
  title: string;
  dek: string;
  year: string;
  fill: string;
  body: { type: "p" | "h2" | "pull"; text: string }[];
};

export const notes: Note[] = [
  {
    slug: "taste-is-a-muscle",
    title: "Taste is a muscle",
    dek: "An agent can build almost anything and still can't tell you which version is good. The choosing is the work.",
    year: "2026",
    fill: "ember",
    body: [
      {
        type: "p",
        text: "A machine can produce a hundred variations before I finish a sentence, and not one of them knows which to keep. That gap — between making and choosing — is where the job now lives.",
      },
      {
        type: "h2",
        text: "Train the choosing",
      },
      {
        type: "p",
        text: "I train it like a muscle: surround myself with work that's better than mine, say out loud why it works, remake it badly, and post the result where people can see it. Reps, not revelations.",
      },
      {
        type: "pull",
        text: "A system with a feeling.",
      },
      {
        type: "p",
        text: "The point isn't to have opinions. It's to have opinions that survive contact with the work.",
      },
    ],
  },
  {
    slug: "leave-room-for-why-not",
    title: "Leave room for why not",
    dek: "A full roadmap turns every new idea into a request. Planning two weeks ahead keeps the rest open.",
    year: "2026",
    fill: "ocean",
    body: [
      {
        type: "p",
        text: "When the calendar is full, a good idea can only arrive as a negotiation. When it's half full, the same idea can just arrive. The empty space is not slack; it's where the surprises get to happen.",
      },
      {
        type: "h2",
        text: "Two weeks and a maybe",
      },
      {
        type: "p",
        text: "Plan the next two weeks in detail and leave the rest deliberately vague. The vague part is not a failure to plan. It's a decision to keep the door unlocked.",
      },
      {
        type: "pull",
        text: "Freedom sits above the other values.",
      },
    ],
  },
  {
    slug: "menus-that-read-as-sentences",
    title: "Why do the Mac's menus read like sentences?",
    dek: "The titles name a thing; the rows say what to do to it. Every pick finishes a sentence.",
    year: "2025",
    fill: "lilac",
    body: [
      {
        type: "p",
        text: "File, then Duplicate. You select the object first, so the menu is free to be all verbs, and every choice completes a thought you already started.",
      },
      {
        type: "h2",
        text: "Nouns make people guess",
      },
      {
        type: "p",
        text: "A menu of nouns forces the reader to supply the verb, and they supply it with the mouse. Forty years on, the pattern still parses because it respects the order of a sentence.",
      },
      {
        type: "pull",
        text: "Who sees it decides the review.",
      },
    ],
  },
  {
    slug: "maps-that-stop-at-the-door",
    title: "Why does Google Maps stop at the door?",
    dek: "A station is a logo and a name. The exits, the lifts and the changes of line are left to the signs.",
    year: "2025",
    fill: "mint",
    body: [
      {
        type: "p",
        text: "Even at a station with fourteen exits, the map draws one pin. The layer underneath — which exit, which lift, which platform — is missing, and that's exactly the layer AR will need.",
      },
      {
        type: "h2",
        text: "The last hundred metres",
      },
      {
        type: "p",
        text: "Wayfinding ends at the door for most maps and begins at the door for the person walking through it. The local apps that draw the inside have already started on the next interface.",
      },
      {
        type: "pull",
        text: "Colour is seen before it is read.",
      },
    ],
  },
  {
    slug: "the-hidden-design-system-in-covers",
    title: "The hidden design system in album covers",
    dek: "Line up a run of covers and the rules show. Change one thing per song and the identity holds.",
    year: "2025",
    fill: "rose",
    body: [
      {
        type: "p",
        text: "A design system doesn't need documentation to exist. It needs repetition with one deliberate change, applied until you can recognise the author before you read a word.",
      },
      {
        type: "h2",
        text: "Fixed frame, moving shape",
      },
      {
        type: "p",
        text: "Keep the layout and photo constant, change one element per release, and the catalog becomes legible as a body of work instead of a pile of files.",
      },
    ],
  },
  {
    slug: "what-is-a-design-engineer",
    title: "What is a design engineer, anyway?",
    dek: "One title, two job listings that want nearly opposite people. Here's where I sit on the line.",
    year: "2025",
    fill: "cobalt",
    body: [
      {
        type: "p",
        text: "A design engineer designs an interface and writes the production code for it. The title is young enough that two companies can use it to mean almost opposite things: one wants a designer who can build, the other an engineer who can design.",
      },
      {
        type: "h2",
        text: "Design first, system underneath",
      },
      {
        type: "p",
        text: "I sit at the design end: the eye leads, the code carries. The value is not doing both jobs at once; it's removing the handoff where the intention gets quietly lost.",
      },
      {
        type: "pull",
        text: "The mess is the best time to be in the field.",
      },
    ],
  },
];

export function getNote(slug: string): Note | undefined {
  return notes.find((item) => item.slug === slug);
}
