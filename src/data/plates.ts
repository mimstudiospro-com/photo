/**
 * The four Atomic Catastrophe plates the /photography page shows — the
 * hero (No. 3) and the three work images (No. 1, No. 2, No. 7) — ported
 * verbatim from the main site's collection data. The Fine Art store
 * itself (pricing, /bag, all 59 plates, purchase flow) stays on the
 * main site; these are only the plates this page displays, in
 * grayscale, as on the original page.
 *
 * atomic-7.jpg is plate No. 7 "The Long Walk": the main site serves it
 * from its Lovable asset URL, so a web-sized copy was downloaded from
 * the live site and committed here to keep this site self-contained.
 */
import atomic1 from "../assets/atomic-1.jpg";
import atomic2 from "../assets/atomic-2.jpg";
import atomic3 from "../assets/atomic-3.jpg";
import atomic7 from "../assets/atomic-7.jpg";

export type Plate = {
  n: number;
  title: string;
  image: string;
};

export const heroPlate: Plate = {
  n: 3,
  title: "The Physicist",
  image: atomic3,
};

export const workPlates: Plate[] = [
  { n: 1, title: "The Departure", image: atomic1 },
  { n: 2, title: "The Approach", image: atomic2 },
  { n: 7, title: "The Long Walk", image: atomic7 },
];
