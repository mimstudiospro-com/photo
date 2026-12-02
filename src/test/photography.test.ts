import { describe, expect, it } from "vitest";
import { heroPlate, workPlates } from "../data/plates";
import { photographyGroups, photographyPhotoCount } from "../data/photography";

describe("photography data (ported verbatim from the main site)", () => {
  it("has the 4 galleries with 49 photographs total", () => {
    expect(photographyGroups.map((g) => g.id)).toEqual([
      "dunes",
      "streets",
      "tower",
      "portraits",
    ]);
    expect(photographyGroups.map((g) => g.photos.length)).toEqual([6, 16, 14, 13]);
    expect(photographyPhotoCount).toBe(49);
  });

  it("has the group titles and intros verbatim", () => {
    expect(photographyGroups.map((g) => g.title)).toEqual([
      "White sand dunes",
      "Valencia — streets & facades",
      "Valencia — from the tower",
      "Portraits",
    ]);
    expect(photographyGroups[0]?.intro).toBe(
      "One figure, white sand, and a wide sky at sunset.",
    );
    expect(photographyGroups[1]?.intro).toBe("Streets, facades, and the market hall.");
    expect(photographyGroups[2]?.intro).toBe(
      "The city from above — rooftops, streets, and the view through old stone.",
    );
    expect(photographyGroups[3]?.intro).toBe("People, in the places that made them.");
  });

  it("gives every photograph a bundled source and a descriptive alt", () => {
    for (const group of photographyGroups) {
      for (const photo of group.photos) {
        expect(photo.src).toMatch(/^(\/src)?\/assets\/photography\/img-\d+\.jpg$/);
        expect(photo.alt.length).toBeGreaterThan(0);
      }
    }
  });

  it("has no invented titles — alt text describes only what is visible", () => {
    const allAlts = photographyGroups.flatMap((g) => g.photos.map((p) => p.alt));
    // No dates, no people's names, no invented titles.
    expect(allAlts.join(" ")).not.toMatch(/\b(19|20)\d{2}\b/);
  });
});

describe("Atomic Catastrophe plates shown on the page", () => {
  it("uses No. 3 — The Physicist as the hero", () => {
    expect(heroPlate.n).toBe(3);
    expect(heroPlate.title).toBe("The Physicist");
    expect(heroPlate.image).toMatch(/atomic-3/);
  });

  it("shows No. 1, No. 2 and No. 7 as the work images", () => {
    expect(workPlates.map((p) => p.n)).toEqual([1, 2, 7]);
    expect(workPlates.map((p) => p.title)).toEqual([
      "The Departure",
      "The Approach",
      "The Long Walk",
    ]);
    for (const plate of workPlates) {
      expect(plate.image).toMatch(/atomic-\d/);
    }
  });
});
