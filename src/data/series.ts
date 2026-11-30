// Series catalogue. The home screen lists these as selectable cards; a series
// that is not yet written stays locked, so the shape of the app is visible
// before the content exists.

import type { Chapter } from "@/data/chapters";
import { CHAPTERS } from "@/data/chapters";
import { EARTH_CHAPTERS } from "@/data/earth";
import { VENUS_CHAPTERS } from "@/data/venus";
import { MERCURY_CHAPTERS } from "@/data/mercury";
import { MARS_CHAPTERS } from "@/data/mars";
import { JUPITER_CHAPTERS } from "@/data/jupiter";
import { SATURN_CHAPTERS } from "@/data/saturn";
import { URANUS_CHAPTERS } from "@/data/uranus";
import { NEPTUNE_CHAPTERS } from "@/data/neptune";
import { PLUTO_CHAPTERS } from "@/data/pluto";
import { SATURN_AUDIO } from "@/lib/space/saturn-timings";
import { URANUS_AUDIO } from "@/lib/space/uranus-timings";
import { NEPTUNE_AUDIO } from "@/lib/space/neptune-timings";
import { PLUTO_AUDIO } from "@/lib/space/pluto-timings";
import { CHAPTER_AUDIO } from "@/lib/space/timings";
import { EARTH_AUDIO } from "@/lib/space/earth-timings";
import { VENUS_AUDIO } from "@/lib/space/venus-timings";
import { MERCURY_AUDIO } from "@/lib/space/mercury-timings";
import { MARS_AUDIO } from "@/lib/space/mars-timings";
import { JUPITER_AUDIO } from "@/lib/space/jupiter-timings";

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
  /** background wash for the series screen, wide screens */
  backdrop: string;
  /** portrait cut of the same wash, for phones */
  backdropMobile: string;
  /** number of chapters that exist */
  chapters: number;
  /** number voiced so far */
  voiced: number;
  /** a locked series can be seen but not entered */
  locked: boolean;
  /** what is coming, shown on a locked card */
  coming: string;
  accent: string;
  /** the written chapters for this series */
  chapterList: Chapter[];
  /** cue timings keyed by audio id, e.g. ch3 or earth-3 */
  audio: Record<string, { duration: number; cues: [number, number][] }>;
  /** how an audio id is derived from a chapter number */
  audioId: (n: number) => string;
  /** track file for a chapter */
  track: (n: number) => string;
  /** chapter still for a chapter */
  still: (n: number) => string;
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
    backdropMobile: "/space/sky-mobile.jpg",
    chapters: 10,
    voiced: 10,
    locked: false,
    coming: "",
    accent: "#ffb070",
    chapterList: CHAPTERS,
    audio: CHAPTER_AUDIO,
    audioId: (n: number) => `ch${n}`,
    track: (n: number) => `/space/chapters/ch${n}.mp3`,
    still: (n: number) => `/space/ch${n}.jpg`,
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
    backdropMobile: "/space/earth-sky-mobile.jpg",
    chapters: 10,
    voiced: 10,
    locked: false,
    coming: "",
    accent: "#8fd6c8",
    chapterList: EARTH_CHAPTERS,
    audio: EARTH_AUDIO,
    audioId: (n: number) => `earth-${n}`,
    track: (n: number) => `/space/chapters/earth-${n}.mp3`,
    still: (n: number) => `/space/earth-ch${n}.jpg`,
  },
  {
    id: "venus",
    ordinal: "Three",
    title: "Venus",
    subtitle: "The world that went wrong",
    blurb:
      "Ten chapters on the planet next door: how the morning star was found, why its surface melts lead, what happened to its water, and what it says about the world we live on. Read by a third voice, softer than the other two.",
    cover: "/space/venus.jpg",
    backdrop: "/space/venus-sky.jpg",
    backdropMobile: "/space/venus-sky-mobile.jpg",
    chapters: 10,
    voiced: 10,
    locked: false,
    coming: "",
    accent: "#f0c27a",
    chapterList: VENUS_CHAPTERS,
    audio: VENUS_AUDIO,
    audioId: (n: number) => `venus-${n}`,
    track: (n: number) => `/space/chapters/venus-${n}.mp3`,
    still: (n: number) => `/space/venus-ch${n}.jpg`,
  },
  {
    id: "mercury",
    ordinal: "Four",
    title: "Mercury",
    subtitle: "A world that stopped",
    blurb:
      "Ten chapters on the nearest world to the Sun: how it was found, a day twice as long as its year, ice hiding in craters that never see light, and what a planet stripped to its iron core can tell us about all the others. Read slowly, by a deep voice.",
    cover: "/space/mercury.jpg",
    backdrop: "/space/mercury-sky.jpg",
    backdropMobile: "/space/mercury-sky-mobile.jpg",
    chapters: 10,
    voiced: 10,
    locked: false,
    coming: "",
    accent: "#c9cdd6",
    chapterList: MERCURY_CHAPTERS,
    audio: MERCURY_AUDIO,
    audioId: (n: number) => `mercury-${n}`,
    track: (n: number) => `/space/chapters/mercury-${n}.mp3`,
    still: (n: number) => `/space/mercury-ch${n}.jpg`,
  },
  {
    id: "mars",
    ordinal: "Five",
    title: "Mars",
    subtitle: "The world that almost worked",
    blurb:
      "Ten chapters on the red planet: the canals that never existed, the air that was taken away, the water that may once have run across the surface, the largest volcano in the solar system, and the machines we sent to read it. Read by the same deep voice as Mercury.",
    cover: "/space/mars.jpg",
    backdrop: "/space/mars-sky.jpg",
    backdropMobile: "/space/mars-sky-mobile.jpg",
    chapters: 10,
    voiced: 10,
    locked: false,
    coming: "",
    accent: "#e08a63",
    chapterList: MARS_CHAPTERS,
    audio: MARS_AUDIO,
    audioId: (n: number) => `mars-${n}`,
    track: (n: number) => `/space/chapters/mars-${n}.mp3`,
    still: (n: number) => `/space/mars-ch${n}.jpg`,
  },
  {
    id: "jupiter",
    ordinal: "Six",
    title: "Jupiter",
    subtitle: "The giant at the centre",
    blurb:
      "Ten chapters on the largest planet: why it never became a star, the bands and storms that outlive civilisations, what is under the clouds, the four moons Galileo found, the oceans hidden beneath their ice, and what the next two missions will find there. Read by the same deep voice as Mercury and Mars.",
    cover: "/space/jupiter.jpg",
    backdrop: "/space/jupiter-sky.jpg",
    backdropMobile: "/space/jupiter-sky-mobile.jpg",
    chapters: 10,
    voiced: 10,
    locked: false,
    coming: "",
    accent: "#e0b184",
    chapterList: JUPITER_CHAPTERS,
    audio: JUPITER_AUDIO,
    audioId: (n: number) => `jupiter-${n}`,
    track: (n: number) => `/space/chapters/jupiter-${n}.mp3`,
    still: (n: number) => `/space/jupiter-ch${n}.jpg`,
  },
  {
    id: "saturn",
    ordinal: "Seven",
    title: "Saturn",
    subtitle: "The world with a halo",
    blurb:
      "Ten chapters on the ringed planet: a world light enough to float, a ring system thinner than paper and younger than the dinosaurs, a storm that wraps the whole planet once a generation, and the two moons that matter most, one with rivers and lakes, the other with an ocean it throws into space. Read by the same deep voice as the three before it.",
    cover: "/space/saturn.jpg",
    backdrop: "/space/saturn-sky.jpg",
    backdropMobile: "/space/saturn-sky-mobile.jpg",
    chapters: 10,
    voiced: 10,
    locked: false,
    accent: "#e3c98f",
    chapterList: SATURN_CHAPTERS,
    audio: SATURN_AUDIO,
    coming: "",
    audioId: (n: number) => `saturn-${n}`,
    track: (n: number) => `/space/chapters/saturn-${n}.mp3`,
    still: (n: number) => `/space/saturn-ch${n}.jpg`,
  },
  {
    id: "uranus",
    ordinal: "Eight",
    title: "Uranus",
    subtitle: "The world on its side",
    blurb:
      "Ten chapters on the quietest of the giants: a planet found by accident by a musician in Bath, a world knocked onto its side so that each pole spends forty two years in the light, thirteen charcoal rings, a moon with a twenty kilometre cliff, and the mission that has been recommended and never funded. One visitor in all of human history, and that was forty years ago.",
    cover: "/space/uranus.jpg",
    backdrop: "/space/uranus-sky.jpg",
    backdropMobile: "/space/uranus-sky-mobile.jpg",
    chapters: 10,
    voiced: 10,
    locked: false,
    coming: "",
    accent: "#a9e4e0",
    chapterList: URANUS_CHAPTERS,
    audio: URANUS_AUDIO,
    audioId: (n: number) => `uranus-${n}`,
    track: (n: number) => `/space/chapters/uranus-${n}.mp3`,
    still: (n: number) => `/space/uranus-ch${n}.jpg`,
  },
  {
    id: "neptune",
    ordinal: "Nine",
    title: "Neptune",
    subtitle: "Found on paper",
    blurb:
      "Ten chapters on the furthest planet: the only world in the solar system discovered with mathematics before anyone saw it, winds at two thousand kilometres an hour on almost no sunlight, a great dark spot that came and went, and Triton, the one large moon in the solar system that goes round backwards and is falling slowly toward its planet. Visited once, and never again.",
    cover: "/space/neptune.jpg",
    backdrop: "/space/neptune-sky.jpg",
    backdropMobile: "/space/neptune-sky-mobile.jpg",
    chapters: 10,
    voiced: 10,
    locked: false,
    coming: "",
    accent: "#8fa8f0",
    chapterList: NEPTUNE_CHAPTERS,
    audio: NEPTUNE_AUDIO,
    audioId: (n: number) => `neptune-${n}`,
    track: (n: number) => `/space/chapters/neptune-${n}.mp3`,
    still: (n: number) => `/space/neptune-ch${n}.jpg`,
  },
  {
    id: "pluto",
    ordinal: "Ten",
    title: "Pluto",
    subtitle: "The far country",
    blurb:
      "Ten chapters on the world at the edge: found by accident in nineteen thirty, demoted in two thousand and six, and then found to be one of the most interesting places in the solar system. A heart-shaped glacier that moves, mountains of water ice, an ocean under the ice, and a moon so large the two circle each other. What New Horizons saw, and the liquid nitrogen still arriving from below this year.",
    cover: "/space/pluto.jpg",
    backdrop: "/space/pluto-sky.jpg",
    backdropMobile: "/space/pluto-sky-mobile.jpg",
    chapters: 10,
    voiced: 10,
    locked: false,
    coming: "",
    accent: "#d8a2b8",
    chapterList: PLUTO_CHAPTERS,
    audio: PLUTO_AUDIO,
    audioId: (n: number) => `pluto-${n}`,
    track: (n: number) => `/space/chapters/pluto-${n}.mp3`,
    still: (n: number) => `/space/pluto-ch${n}.jpg`,
  },
];

export const SUN_SERIES = SERIES_LIST[0];
