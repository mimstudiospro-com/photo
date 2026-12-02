/**
 * New photography — 49 photographs Hiram sent in November 2026,
 * optimized for the web (max 1600px long edge, JPEG q80, EXIF
 * stripped). Originals stay untouched in the media library.
 *
 * Grouped by what each photo evidently shows. No titles, dates, or
 * people's names are invented here — alt text describes only what is
 * visible, and nobody is identified.
 *
 * Ported verbatim from the main site's /photography page.
 */
import dunes1 from "../assets/photography/img-1216.jpg";
import dunes2 from "../assets/photography/img-1217.jpg";
import dunes3 from "../assets/photography/img-1218.jpg";
import dunes4 from "../assets/photography/img-1219.jpg";
import dunes5 from "../assets/photography/img-1220.jpg";
import dunes6 from "../assets/photography/img-1221.jpg";

import street1 from "../assets/photography/img-4614.jpg";
import street2 from "../assets/photography/img-4615.jpg";
import street3 from "../assets/photography/img-4616.jpg";
import street4 from "../assets/photography/img-4617.jpg";
import street5 from "../assets/photography/img-4618.jpg";
import street6 from "../assets/photography/img-4619.jpg";
import street7 from "../assets/photography/img-4620.jpg";
import street8 from "../assets/photography/img-4622.jpg";
import street9 from "../assets/photography/img-4635.jpg";
import street10 from "../assets/photography/img-4644.jpg";
import street11 from "../assets/photography/img-4645.jpg";
import street12 from "../assets/photography/img-4646.jpg";
import street13 from "../assets/photography/img-4650.jpg";
import street14 from "../assets/photography/img-4651.jpg";
import street15 from "../assets/photography/img-4661.jpg";
import street16 from "../assets/photography/img-4705.jpg";

import tower1 from "../assets/photography/img-4674.jpg";
import tower2 from "../assets/photography/img-4732.jpg";
import tower3 from "../assets/photography/img-4733.jpg";
import tower4 from "../assets/photography/img-4735.jpg";
import tower5 from "../assets/photography/img-4737.jpg";
import tower6 from "../assets/photography/img-4738.jpg";
import tower7 from "../assets/photography/img-4739.jpg";
import tower8 from "../assets/photography/img-4753.jpg";
import tower9 from "../assets/photography/img-4760.jpg";
import tower10 from "../assets/photography/img-4761.jpg";
import tower11 from "../assets/photography/img-4762.jpg";
import tower12 from "../assets/photography/img-4763.jpg";
import tower13 from "../assets/photography/img-4765.jpg";
import tower14 from "../assets/photography/img-4676.jpg";

import portrait1 from "../assets/photography/img-4786.jpg";
import portrait2 from "../assets/photography/img-4795.jpg";
import portrait3 from "../assets/photography/img-4770.jpg";
import portrait4 from "../assets/photography/img-4736.jpg";
import portrait5 from "../assets/photography/img-4743.jpg";
import portrait6 from "../assets/photography/img-0003.jpg";
import portrait7 from "../assets/photography/img-1310.jpg";
import portrait8 from "../assets/photography/img-2510.jpg";
import portrait9 from "../assets/photography/img-4629.jpg";
import portrait10 from "../assets/photography/img-4636.jpg";
import portrait11 from "../assets/photography/img-4637.jpg";
import portrait12 from "../assets/photography/img-4668.jpg";
import portrait13 from "../assets/photography/img-4673.jpg";

export type PhotographyPhoto = {
  src: string;
  alt: string;
};

export type PhotographyGroup = {
  id: string;
  title: string;
  intro: string;
  photos: PhotographyPhoto[];
};

export const photographyGroups: PhotographyGroup[] = [
  {
    id: "dunes",
    title: "White sand dunes",
    intro: "One figure, white sand, and a wide sky at sunset.",
    photos: [
      { src: dunes1, alt: "A lone figure silhouetted on a white sand dune ridge" },
      { src: dunes2, alt: "A figure standing on a white sand dune, seen from below" },
      { src: dunes3, alt: "A lone figure on a distant white sand dune ridge" },
      { src: dunes4, alt: "A lone figure on a white sand dune under a wide sky" },
      { src: dunes5, alt: "Rippled white sand stretching to a lone figure on the horizon" },
      { src: dunes6, alt: "Rippled white sand and a lone figure at sunset" },
    ],
  },
  {
    id: "streets",
    title: "Valencia — streets & facades",
    intro: "Streets, facades, and the market hall.",
    photos: [
      { src: street1, alt: "Red and white apartment buildings against a blue sky" },
      { src: street2, alt: "An ornate red and white apartment building on a street corner" },
      { src: street3, alt: "A market hall facade with stalls and shoppers" },
      { src: street4, alt: "A narrow cobbled street with café awnings" },
      { src: street5, alt: "Colorful building facades with balconies" },
      { src: street6, alt: "Colorful buildings above a plaza café" },
      { src: street7, alt: "A narrow street with parked cars and a red building ahead" },
      { src: street8, alt: "A street intersection between beige apartment buildings" },
      { src: street9, alt: "A narrow alley between tall buildings, looking up" },
      { src: street10, alt: "A shuttered storefront with a painted sign" },
      { src: street11, alt: "A storefront facade with balconies above" },
      { src: street12, alt: "A narrow pink building with a crowd at its door" },
      { src: street13, alt: "A person standing in a narrow pink doorway" },
      { src: street14, alt: "A person standing in a narrow pink doorway" },
      { src: street15, alt: "Two people standing in a narrow pink doorway" },
      { src: street16, alt: "A yellow building corner with a street sign" },
    ],
  },
  {
    id: "tower",
    title: "Valencia — from the tower",
    intro: "The city from above — rooftops, streets, and the view through old stone.",
    photos: [
      { src: tower1, alt: "A stone tower seen from below against a blue sky" },
      { src: tower2, alt: "A plaza seen from high above, with a cyclist below" },
      { src: tower3, alt: "People standing on a stone tower balcony" },
      { src: tower4, alt: "A stone vaulted ceiling inside the tower" },
      { src: tower5, alt: "Rooftops and streets seen from above" },
      { src: tower6, alt: "A city view from above" },
      { src: tower7, alt: "A street seen from above" },
      { src: tower8, alt: "A person on the tower holding a red and yellow flag" },
      { src: tower9, alt: "Two people peeking over a stone parapet under a blue sky" },
      { src: tower10, alt: "A street seen through a narrow stone opening" },
      { src: tower11, alt: "A street seen through a stone opening in the tower" },
      { src: tower12, alt: "A street and rooftops seen from above" },
      { src: tower13, alt: "A city view framed by a stone opening" },
      { src: tower14, alt: "A person standing at the base of a stone tower" },
    ],
  },
  {
    id: "portraits",
    title: "Portraits",
    intro: "People, in the places that made them.",
    photos: [
      { src: portrait1, alt: "Portrait of a young man with the city behind him" },
      { src: portrait2, alt: "Portrait of a young man with the city behind him" },
      { src: portrait3, alt: "A young woman sitting on a stone wall" },
      { src: portrait4, alt: "A young woman in a floral dress standing on a stone ledge" },
      { src: portrait5, alt: "A young woman leaning on a stone parapet with the city behind her" },
      { src: portrait6, alt: "Portrait of a smiling man" },
      { src: portrait7, alt: "A woman on a gravel path in dry hills" },
      { src: portrait8, alt: "Portrait of a young woman outdoors" },
      { src: portrait9, alt: "Portrait of a young man in a busy plaza" },
      { src: portrait10, alt: "Two young women walking past a shop window" },
      { src: portrait11, alt: "Two young women looking up at a shop window of lamps" },
      { src: portrait12, alt: "A group of young women posing in a stone arch" },
      { src: portrait13, alt: "Two young women posing in a stone arch" },
    ],
  },
];

export const photographyPhotoCount = photographyGroups.reduce(
  (total, group) => total + group.photos.length,
  0,
);
