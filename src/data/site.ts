export type Experiment = {
  id: string;
  title: string;
  kind: string;
  fill: string;
};

export const experiments: Experiment[] = [
  { id: "gooey", title: "Gooey toggles", kind: "Interaction", fill: "cobalt" },
  { id: "voxel", title: "Voxel clock", kind: "3D", fill: "ink" },
  { id: "shader", title: "Bloom shader", kind: "Shader", fill: "rose" },
  { id: "type", title: "Fluid type", kind: "Type in motion", fill: "citrus" },
  { id: "cards", title: "Deck of cards", kind: "Interface", fill: "mint" },
  { id: "poster", title: "Meetup poster", kind: "Brand", fill: "ember" },
  { id: "mosaic", title: "Mosaic mark", kind: "Generative", fill: "lilac" },
  { id: "cube", title: "Cube stepper", kind: "3D", fill: "ocean" },
  { id: "wave", title: "Waveform", kind: "Interaction", fill: "sky" },
  { id: "pixel", title: "Pixel arrival", kind: "Pixel", fill: "moss" },
  { id: "cd", title: "Fluid CD player", kind: "Interface", fill: "peach" },
  { id: "lamp", title: "Bauhaus lamp", kind: "3D", fill: "sand" },
  { id: "logo", title: "Logomark", kind: "Brand", fill: "graphic" },
  { id: "ascii", title: "Meow meow", kind: "ASCII", fill: "bone" },
  { id: "rev", title: "Reveal page", kind: "Website", fill: "slate" },
  { id: "grain", title: "Signal to noise", kind: "Canvas", fill: "dusk" },
];

export type CommunityCard = {
  id: string;
  caption: string;
  fill: string;
};

export const communityCards: CommunityCard[] = [
  { id: "c1", caption: "Design night, The Hague", fill: "ember" },
  { id: "c2", caption: "Cursor café, Delft", fill: "ocean" },
  { id: "c3", caption: "Grok Bot meetup, Seoul", fill: "lilac" },
  { id: "c4", caption: "Demo night, Amsterdam", fill: "mint" },
  { id: "c5", caption: "Typing workshop", fill: "citrus" },
  { id: "c6", caption: "Prototype jam", fill: "rose" },
  { id: "c7", caption: "Mobbin community", fill: "graphic" },
  { id: "c8", caption: "Framer x The Hague", fill: "sky" },
  { id: "c9", caption: "Voice AI night", fill: "moss" },
  { id: "c10", caption: "Hackathon, The Hague", fill: "sand" },
  { id: "c11", caption: "Designers' breakfast", fill: "cobalt" },
  { id: "c12", caption: "Café Cursor", fill: "peach" },
  { id: "c13", caption: "Talk: state of AI", fill: "dusk" },
  { id: "c14", caption: "Awards night", fill: "ink" },
];

export type Value = {
  title: string;
  em: string;
  description: string;
};

export const values: Value[] = [
  {
    title: "Freedom",
    em: "first",
    description:
      "The room to choose the problem, the approach and the moment to stop. Everything below depends on it.",
  },
  {
    title: "Belonging",
    em: "given",
    description:
      "Build the rooms, the events and the community you wish you'd had. Invite people in before they've earned it.",
  },
  {
    title: "Subtraction",
    em: "mostly",
    description:
      "Judgment is mostly no's. The work gets better by what comes out of it, not what gets added on top.",
  },
  {
    title: "Fullness",
    em: "on purpose",
    description:
      "Grow because you want to, not because standing still feels like losing. Make things that are full of intent.",
  },
];
