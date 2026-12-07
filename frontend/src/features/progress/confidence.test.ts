import { describe, expect, it } from "vitest";

import { groupByArea, toPercent } from "./confidence";

const c = (concept_id: number, topic_area: string, score: number) => ({
  concept_id,
  topic_area,
  score,
  name: `C${concept_id}`,
  syllabus_code: `S${concept_id}`,
  updated_at: null,
});

describe("groupByArea", () => {
  it("groups concepts by topic area in first-seen order", () => {
    const g = groupByArea([c(1, "B", 0.5), c(2, "A", 0.4), c(3, "B", 0.5)]);
    expect(g.map((a) => a.topic_area)).toEqual(["B", "A"]);
    expect(g[0].concepts).toHaveLength(2);
  });

  it("computes the mean score per area", () => {
    const g = groupByArea([c(1, "A", 0.4), c(2, "A", 0.6)]);
    expect(g[0].mean).toBeCloseTo(0.5);
  });

  it("returns empty for no concepts", () => {
    expect(groupByArea([])).toEqual([]);
  });
});

describe("toPercent", () => {
  it("rounds a fraction to a whole percent", () => {
    expect(toPercent(0.85)).toBe(85);
    expect(toPercent(1)).toBe(100);
    expect(toPercent(0.004)).toBe(0);
  });
});
