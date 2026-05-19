export const FRAME_COUNT = 169;

export const framePath = (n: number) =>
  `/frames/frame_${String(n).padStart(4, "0")}.jpg`;

export type Dialogue = {
  id: string;
  show: number;
  hide: number;
  quote: string;
  speaker: string;
  film: string;
};

export const DIALOGUES: Dialogue[] = [
  {
    id: "d1",
    show: 0.1,
    hide: 0.3,
    quote: "We don't just build websites. We engineer digital experiences.",
    speaker: "Lead Architect",
    film: "STARK WEB SOLUTIONS",
  },
  {
    id: "d2",
    show: 0.35,
    hide: 0.55,
    quote: "Fast. Responsive. Beautiful. The trinity of modern web design.",
    speaker: "UI/UX Division",
    film: "STARK WEB SOLUTIONS",
  },
  {
    id: "d3",
    show: 0.6,
    hide: 0.8,
    quote: "Your online presence is your armor. Make it invincible.",
    speaker: "Strategy Team",
    film: "STARK WEB SOLUTIONS",
  },
];

export const HERO_TEXT_FADE_END = 0.08;
