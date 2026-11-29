// Series catalogue. The home screen lists these as selectable cards; a series
// that is not yet written stays locked, so the shape of the app is visible
// before the content exists.

export interface SeriesMeta {
  /** stable key, also used for storage and routes */
  id: string;
  /** one-word ordinal label, e.g. "One" */
  ordinal: string;
  title: string;
  /** short line under the title on the card */
  subtitle: string;
  /** the longer pitch, shown when the series is open */
  blurb: string;
  cover: string;
  /** background wash for the series screen */
  backdrop: string;
  /** number of chapters that exist */
  chapters: number;
  /** number voiced so far */
  voiced: number;
  /** a locked series can be seen but not entered */
  locked: boolean;
  /** what is coming, shown on a locked card */
  coming: string;
  accent: string;
}

export const SERIES_LIST: SeriesMeta[] = [
  {
    id: "sun",
    ordinal: "One",
    title: "The Sun",
    subtitle: "How our star came to be",
    blurb:
      "Ten chapters on our star: how it was born out of a cloud of gas, how it makes its light, what its surface is doing, and what will become of it. Written to be listened to slowly, in the dark.",
    cover: "/space/sun.jpg",
    backdrop: "/space/sky.jpg",
    chapters: 10,
    voiced: 10,
    locked: false,
    coming: "",
    accent: "#ffb070",
  },
  {
    id: "earth",
    ordinal: "Two",
    title: "The Earth",
    subtitle: "The only place we have ever lived",
    blurb:
      "The story of the ground under everything: how a molten ball cooled into oceans, how rock became soil, how a thin skin of life rearranged the whole planet, and what it is doing now.",
    cover: "/space/earth.jpg",
    backdrop: "/space/earth-sky.jpg",
    chapters: 10,
    voiced: 0,
    locked: true,
    coming: "Locked",
    accent: "#8fd6c8",
  },
];

export const SUN_SERIES = SERIES_LIST[0];
