import { describe, expect, it } from "vitest";
import { allArchives } from "@/data/archives";
import { editionKey } from "../../../shared/editionIdentity";
import { badgeEvolution, evolutionFor, timelineDomains, timelineMatrix, timelineWeeks, timelineWindow } from "./timeline";

describe("Timeline bento — historique et périodes", () => {
  it("ouvre les huit éditions les plus récentes dans l’ordre chronologique", () => {
    const range = timelineWindow(39, 8, 0);
    expect(range).toEqual({ start: 31, end: 39, page: 0, count: 5 });
    expect(timelineWeeks.at(-1)?.week).toBe(49);
  });
  it("parcourt tout l’historique sans trou ni duplication entre les pages", () => {
    const windows = Array.from({ length: 5 }, (_, page) => timelineWindow(39, 8, page));
    const indices = windows.flatMap(range => Array.from({ length: range.end - range.start }, (_, i) => range.start + i));
    expect(new Set(indices).size).toBe(39);
    expect(indices).toHaveLength(39);
    expect(timelineWindow(39, 8, 99)).toEqual({ start: 0, end: 7, page: 4, count: 5 });
  });
  it("supporte toutes les éditions, 16 éditions et une future année", () => {
    expect(timelineWindow(39, 39, 0)).toMatchObject({ start: 0, end: 39, count: 1 });
    expect(timelineWindow(40, 16, 0)).toMatchObject({ start: 24, end: 40, count: 3 });
    expect(timelineWindow(0, 8, 0)).toMatchObject({ start: 0, end: 0, count: 1 });
  });
  it("préserve chaque titre, badge et absence de toutes les éditions", () => {
    expect(timelineWeeks).toHaveLength(allArchives.length);
    for (const week of allArchives) for (const code of timelineDomains) {
      const domain = week.domaines.find(item => item.code === code);
      expect(timelineMatrix[code][editionKey(week)]).toEqual({ badge: domain?.badge || null, titre: domain?.titre || "" });
    }
  });
  it("préserve hausse, baisse, stable, reprise et non couvert", () => {
    expect(badgeEvolution("CRITIQUE", "IMPORTANT")).toBe("up");
    expect(badgeEvolution("À SURVEILLER", "IMPORTANT")).toBe("down");
    expect(badgeEvolution("IMPORTANT", "IMPORTANT")).toBe("stable");
    expect(badgeEvolution("IMPORTANT", null)).toBe("new");
    expect(badgeEvolution(null, "CRITIQUE")).toBeNull();
    expect(evolutionFor(timelineDomains[0], 0)).toBeNull();
  });
  it("compare avec l’édition précédente, pas le début de la fenêtre visible", () => {
    const range = timelineWindow(timelineWeeks.length, 8, 0);
    for (const code of timelineDomains) expect(evolutionFor(code, range.start)).toBe(badgeEvolution(timelineMatrix[code][editionKey(timelineWeeks[range.start])].badge, timelineMatrix[code][editionKey(timelineWeeks[range.start - 1])].badge));
  });
});
