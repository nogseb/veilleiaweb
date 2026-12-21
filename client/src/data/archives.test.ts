import { describe, expect, it } from "vitest";
import { archives, currentEdition, getEditionByWeek, publicEdition } from "./archives";
import { veilleS43 } from "./veille-s43";
import { veilleS44 } from "./veille-s44";
import { veilleS45 } from "./veille-s45";
import { veilleS48 } from "./veille-s48";
import { veilleS47 } from "./veille-s47";
import { veilleS46 } from "./veille-s46";
import { veilleS49 } from "./veille-s49";
import { veilleS50 } from "./veille-s50";
import { veilleS51 } from "./veille-s51";
import { veilleS52 } from "./veille-s52";

function visibleStrings(value: unknown, key = ""): string[] {
  if (typeof value === "string") return key === "url" || key === "date" ? [] : [value];
  if (Array.isArray(value)) return value.flatMap(v => visibleStrings(v));
  if (value && typeof value === "object") return Object.entries(value).flatMap(([k, v]) => visibleStrings(v, k));
  return [];
}

describe("Archives et confidentialité publique", () => {
  it("présente S52 avec ses domaines qualifiés et son Bonus distinct", () => {
    expect(currentEdition.week).toBe(52);
    expect(currentEdition.year).toBe(2026);
    expect(currentEdition.domainsCount).toBe(veilleS52.domainsCount);
    expect(currentEdition.sourcesCount).toBe(veilleS52.sourcesCount);
    expect(currentEdition.domaines).toHaveLength(veilleS52.domainsCount);
    expect(currentEdition.measurement).toBeUndefined();
    expect(currentEdition.bonus?.source).toEqual(veilleS52.bonus.source);
  });
  it("archive S51 sans modifier ses huit domaines ni son Bonus", () => {
    const s51 = getEditionByWeek(51)!;
    expect(s51.domainsCount).toBe(8);
    expect(s51.domaines).toHaveLength(8);
    expect(s51.sourcesCount).toBe(veilleS51.sourcesCount);
    expect(s51.bonus?.source).toEqual(veilleS51.bonus.source);
  });
  it("archive S50 sans modifier ses neuf domaines ni son Bonus", () => {
    const s50 = getEditionByWeek(50)!;
    expect(s50.domainsCount).toBe(9);
    expect(s50.domaines).toHaveLength(9);
    expect(s50.sourcesCount).toBe(veilleS50.sourcesCount);
    expect(s50.bonus?.source).toEqual(veilleS50.bonus.source);
  });
  it("archive S49 sans modifier ses six domaines ni son Bonus", () => {
    const s49 = getEditionByWeek(49)!;
    expect(s49.domainsCount).toBe(6);
    expect(s49.domaines).toHaveLength(6);
    expect(s49.sourcesCount).toBe(veilleS49.sourcesCount);
    expect(s49.measurement).toBeUndefined();
    expect(s49.domaines.map(d => d.id)).toEqual([1, 2, 4, 7, 8, 9]);
    expect(s49.bonus?.source).toEqual(veilleS49.bonus.source);
  });

  it("archive S45 avec son descriptif, sa mesure et son Bonus", () => {
    expect(archives.slice(0, 8).map(({ week }) => week)).toEqual([52, 51, 50, 49, 48, 47, 46, 45]);
    expect(getEditionByWeek(48)?.sourcesCount).toBe(veilleS48.sourcesCount);
    expect(getEditionByWeek(48)?.domaines).toHaveLength(9);
    expect(getEditionByWeek(48)?.bonus?.source).toEqual(veilleS48.bonus.source);
    expect(getEditionByWeek(47)?.sourcesCount).toBe(veilleS47.sourcesCount);
    expect(getEditionByWeek(46)?.sourcesCount).toBe(veilleS46.sourcesCount);
    expect(getEditionByWeek(47)?.bonus?.source).toEqual(veilleS47.bonus.source);
    expect(getEditionByWeek(46)?.bonus?.source).toEqual(veilleS46.bonus.source);
    const s45 = getEditionByWeek(45)!;
    expect(s45.shareDescription).toBe(veilleS45.shareDescription);
    expect(s45.sourcesCount).toBe(veilleS45.sourcesCount);
    expect(s45.domaines.find(d => d.id === 6)?.category).toBe("MESURE");
    expect(s45.measurement).toBeUndefined();
    expect(s45.bonus?.source).toEqual(veilleS45.bonus.source);
  });
  it("archive S44 complète avec sa mesure transversale, son descriptif et son Bonus", () => {
    const s44 = getEditionByWeek(44)!;
    expect(s44.domainsCount).toBe(veilleS44.domainsCount);
    expect(s44.sourcesCount).toBe(veilleS44.sourcesCount);
    expect(s44.domaines).toHaveLength(8);
    expect(s44.measurement?.sources.map(({ url, date }) => ({ url, date }))).toEqual(veilleS44.measurement.sources.map(({ url, date }) => ({ url, date })));
    expect(s44.bonus?.source.url).toBe(veilleS44.bonus.source.url);
    expect(s44.bonus?.source.date).toBe(veilleS44.bonus.source.date);
    expect(s44.shareDescription).toBeDefined();
    expect(s44.bonus?.label).toContain("BONUS #10");
  });
  it("préserve S43 et les archives précédentes, sans modifier leurs URL ou compteurs", () => {
    const s43 = getEditionByWeek(43)!;
    expect(s43.domainsCount).toBe(8);
    expect(s43.sourcesCount).toBe(veilleS43.sourcesCount);
    expect(s43.measurement?.sources.map(({ url, date }) => ({ url, date }))).toEqual(veilleS43.measurement.sources.map(({ url, date }) => ({ url, date })));
    expect(s43.bonus?.source.url).toBe(veilleS43.bonus.source.url);
    expect(getEditionByWeek(42)?.bonus?.label).toContain("BONUS #10");
    expect(getEditionByWeek(35)?.bonus?.label).toContain("BONUS");
    expect(new Set(archives.map(e => `${e.year}-W${e.week}`)).size).toBe(archives.length);
  });
  it("anonymise les textes publics mais préserve les données brutes, dates et liens", () => {
    for (const edition of archives) expect(visibleStrings(edition).join("\n")).not.toMatch(/\bTBS(?:\s+Education)?\b|Toulouse Business School|CVE-\d{4}-\d+|\b\d+(?:\.\d+){2,3}\b/i);
    const original = getEditionByWeek(44)!;
    const test = { ...original, syntheseExecutive: "TBS Education, PHP 8.2.35 et CVE-2026-12345" };
    const copy = publicEdition(test);
    expect(copy.syntheseExecutive).toContain("une école");
    expect(copy.syntheseExecutive).not.toContain("8.2.35");
    expect(copy.date).toBe(test.date);
    expect(copy.bonus?.source).toEqual(test.bonus?.source);
    expect(test.syntheseExecutive).toContain("TBS Education");
  });
});
