export const FRAME_COUNT = 169;

export const framePath = (n: number) =>
  `/frames/frame_${String(n).padStart(4, "0")}.jpg`;

export type Dialogue = {
  id: string;
  show: number;
  hide: number;
  title: string;
  description: string;
  category: string;
};

export const DIALOGUES: Dialogue[] = [
  {
    id: "d1",
    show: 0.1,
    hide: 0.3,
    title: "Digital Marketing",
    description: "We provide ROI-focused SEO, Paid Search, Social Media Marketing, and digital media campaigns for national, regional & local businesses.",
    category: "01 // Growth",
  },
  {
    id: "d2",
    show: 0.35,
    hide: 0.55,
    title: "Public Relations",
    description: "With the right PR firm behind you, your business will get exposure and more effectively communicate its unique brand message. (Print / Electronic / Digital Media)",
    category: "02 // Communication",
  },
  {
    id: "d3",
    show: 0.6,
    hide: 0.8,
    title: "Brand Management",
    description: "We're Branding experts. Let's shape your story and give your Brand a fresh identity.",
    category: "03 // Identity",
  },
  {
    id: "d4",
    show: 0.85,
    hide: 0.98,
    title: "Website & App Development",
    description: "Our Professional Team Of Experts Can Design & Build Complex Custom Database Applications and Websites just like our website!",
    category: "04 // Engineering",
  },
];

export const HERO_TEXT_FADE_END = 0.08;
