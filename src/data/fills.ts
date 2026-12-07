export type Fill = {
  background: string;
};

export const fills: Record<string, string> = {
  dusk: "linear-gradient(145deg, #2b2a3d 0%, #5b5470 42%, #d98a6a 100%)",
  citrus:
    "radial-gradient(120% 120% at 20% 15%, #f6c453 0%, #e8792b 45%, #b23a2e 100%)",
  mint: "radial-gradient(120% 120% at 80% 0%, #d7f0dd 0%, #6fb391 42%, #24463a 100%)",
  ocean:
    "linear-gradient(150deg, #9ec5e8 0%, #4f7fb0 46%, #1f2a44 100%)",
  ember:
    "radial-gradient(110% 110% at 30% 80%, #ffb37a 0%, #e4572e 46%, #5a1810 100%)",
  lilac:
    "radial-gradient(120% 120% at 70% 20%, #efe0ff 0%, #a98cff 46%, #463074 100%)",
  sand: "linear-gradient(160deg, #f3e6cf 0%, #d9b98a 45%, #8a6a44 100%)",
  graphic:
    "linear-gradient(135deg, #14140f 0%, #2c2c26 50%, #14140f 100%)",
  rose: "radial-gradient(120% 120% at 20% 20%, #ffd0e0 0%, #e8558e 46%, #601a35 100%)",
  sky: "linear-gradient(150deg, #cfe6f5 0%, #8fb8d8 44%, #33506b 100%)",
  moss:
    "radial-gradient(120% 120% at 80% 80%, #cfe3b0 0%, #7d9d55 46%, #2f3d1f 100%)",
  slate:
    "linear-gradient(150deg, #d7d9d0 0%, #9aa0a6 40%, #3a3f44 100%)",
  peach:
    "radial-gradient(120% 120% at 30% 20%, #ffe2c9 0%, #f2a679 46%, #834a34 100%)",
  cobalt:
    "linear-gradient(150deg, #b9c9ff 0%, #5b6fd8 44%, #1a214f 100%)",
  bone: "linear-gradient(160deg, #f4f2ec 0%, #d9d2c2 50%, #a59c86 100%)",
  ink: "radial-gradient(120% 120% at 50% 0%, #3a3a34 0%, #191914 50%, #0b0b08 100%)",
};

const palette = [
  "ember",
  "ocean",
  "mint",
  "dusk",
  "citrus",
  "lilac",
  "rose",
  "moss",
  "graphic",
  "sky",
  "sand",
  "cobalt",
  "peach",
  "slate",
  "bone",
  "ink",
];

export function fill(index: number): Fill {
  return { background: fills[palette[index % palette.length]] };
}

export function fillBy(name: string): Fill {
  return { background: fills[name] ?? fills.ember };
}
