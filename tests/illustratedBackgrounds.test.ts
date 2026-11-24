import { describe, expect, test } from "bun:test";

import {
  BACKGROUNDS,
  BACKGROUND_FILTERS,
  filterBackgrounds,
} from "../src/lib/story";

describe("Illustrated story backgrounds", () => {
  test("ships a black board plus four distinct flat scenes in a dedicated 2D category", () => {
    const illustrated = filterBackgrounds("illustrated");

    expect(illustrated.map((background) => background.id)).toEqual([
      "illustrated-ink",
      "illustrated-meadow",
      "illustrated-city",
      "illustrated-space",
      "illustrated-lagoon",
    ]);
    expect(new Set(illustrated.map((background) => background.src)).size).toBe(5);
    expect(illustrated.every((background) => background.category === "illustrated")).toBe(true);
    expect(BACKGROUND_FILTERS).toContain("illustrated");
  });

  test("makes the black board the initial story background", () => {
    expect(BACKGROUNDS[0]?.id).toBe("illustrated-ink");
    expect(BACKGROUNDS[0]?.category).toBe("illustrated");
  });
});
