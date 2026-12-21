import { describe, expect, it } from "vitest";
import { veilleS52 as edition } from "./veille-s52";
import registry from "../../../content/2026-W52/sources.json";
import { currentEdition, getEdition } from "./archives";
import { presentationFor } from "../lib/editionPresentation";

function visible(value: unknown, key = ""): string[] {
  if (typeof value === "string") return key === "url" ? [] : [value];
  if (Array.isArray(value)) return value.flatMap(item => visible(item));
  if (value && typeof value === "object") return Object.entries(value).flatMap(([name, item]) => visible(item, name));
  return [];
}

describe("Veille S52 — contrats éditoriaux", () => {
  it("porte la semaine ISO, la date et les compteurs dérivés", () => {
    expect(edition.week).toBe(52);
    expect(edition.year).toBe(2026);
    expect(edition.publicationDate).toBe("21 décembre 2026");
    expect(edition.domainsTotal).toBe(9);
    expect(edition.domainsCount).toBe(edition.domaines.length);
    expect(edition.domainsCount).toBe(8);
    expect(edition.sourcesCount).toBe(registry.sources.length);
    expect(edition.sourcesCount).toBe(24);
    expect(edition.actionsCount).toBe(edition.actions.length);
    expect(edition.emergingCount).toBe(edition.signauxEmergents.length);
    expect(registry.windowStart).toBe("2026-12-14");
    expect(registry.windowEnd).toBe("2026-12-21");
  });
  it("déduplique les domaines et les URL en gardant leur ordre", () => {
    const ids = edition.domaines.map(domain => domain.id);
    expect(ids).toEqual([...ids].sort((a, b) => a - b));
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.every(id => id >= 1 && id <= 9)).toBe(true);
    expect(new Set(registry.sources.map(source => source.url)).size).toBe(registry.sources.length);
    expect(new Set(registry.sources.map(source => source.id)).size).toBe(registry.sources.length);
  });
  it("relie chaque carte et le signal à des références existantes", () => {
    const urls = new Set(registry.sources.map(source => source.url));
    for (const domain of edition.domaines) {
      expect(domain.sources.length).toBeGreaterThan(0);
      expect(domain.sources.every(source => urls.has(source.url))).toBe(true);
      expect(domain.details.some(text => text.includes("Impact pour une école"))).toBe(true);
      expect(domain.details.some(text => text.includes("Recommandation"))).toBe(true);
      expect(domain.longDescription.length).toBeGreaterThan(100);
    }
    expect(urls.has(edition.statDominante.source.url)).toBe(true);
    expect(urls.has(edition.bonus.source.url)).toBe(true);
  });
  it("conserve un à deux sujets et des priorités dont les compteurs sont exacts", () => {
    for (const domain of edition.domaines) {
      expect(domain.subjectsCount).toBeGreaterThanOrEqual(1);
      expect(domain.subjectsCount).toBeLessThanOrEqual(2);
      expect(["CRITIQUE", "IMPORTANT", "À SURVEILLER"]).toContain(domain.badge);
      expect(domain.editorialStatus).toBeTruthy();
      expect(domain.recommendationStatus).toBeTruthy();
    }
    expect(edition.criticalCount).toBe(edition.domaines.filter(domain => domain.badge === "CRITIQUE").length);
    expect(edition.importantCount).toBe(edition.domaines.filter(domain => domain.badge === "IMPORTANT").length);
  });
  it("garde les codes de catégorie stables pour la Timeline", () => {
    const categories: Record<number, string> = { 1: "GOOGLE", 2: "SEO", 3: "SEO", 4: "ARCHI", 5: "CDP", 6: "MESURE", 7: "UX", 8: "IA", 9: "INNOV MKT" };
    for (const domain of edition.domaines) expect(domain.category).toBe(categories[domain.id]);
    expect(edition.measurement).toBeUndefined();
  });
  it("respecte le nombre d’actions, d’émergents et de mémoires", () => {
    expect(edition.actions.length).toBeGreaterThanOrEqual(5);
    expect(edition.actions.length).toBeLessThanOrEqual(8);
    expect(edition.signauxEmergents.length).toBeGreaterThanOrEqual(4);
    expect(edition.signauxEmergents.length).toBeLessThanOrEqual(6);
    expect(edition.tendancesPassees.length).toBeGreaterThanOrEqual(5);
    expect(edition.tendancesPassees.length).toBeLessThanOrEqual(7);
    for (const action of edition.actions) {
      expect(action.responsable).toBeTruthy();
      expect(action.echeance).toBeTruthy();
    }
  });
  it("garde un Bonus sourcé hors des neuf domaines et un texte de 80–120 mots", () => {
    expect(edition.bonus.id).toBe(10);
    expect(edition.domaines.some(domain => domain.id === 10)).toBe(false);
    const words = edition.bonus.longDescription.trim().split(/\s+/).length;
    expect(words).toBeGreaterThanOrEqual(80);
    expect(words).toBeLessThanOrEqual(120);
    expect(edition.bonus.longDescription).toMatch(/Ce qu[’']on en retient/);
    expect(edition.bonus.sources.length).toBeGreaterThan(0);
  });
  it("ne publie pas de configuration locale ni de version technique", () => {
    const text = visible([currentEdition, presentationFor(currentEdition)]).join("\n");
    expect(currentEdition.week).toBe(52);
    expect(currentEdition.domainsCount).toBe(8);
    expect(currentEdition.sourcesCount).toBe(24);
    expect(text).not.toMatch(/\bTBS(?:\s+Education)?\b|Toulouse Business School|CVE-\d{4}-\d+|\b\d+(?:\.\d+){2,3}\b/i);
    expect(text).not.toMatch(/\b(?:versions?|failles?|prestataires?)\b|\b\d{1,2}\.\d{1,2}\b/i);
    expect(text).not.toMatch(/une défaut|la défaut|branche branche|montée de édition/);
    expect(text).not.toMatch(/[\u{1F300}-\u{1FAFF}]/u);
    expect(text).not.toMatch(/\[\d+\]/);
  });
  it("préserve les vingt-quatre URL et l’archive S51 publique", () => {
    expect(currentEdition.sources?.map(source => source.url)).toEqual(registry.sources.map(source => source.url));
    expect(currentEdition.sources?.map(source => source.date)).toEqual(edition.sources.map(source => source.date));
    const previous = getEdition(2026, 51);
    expect(previous?.date).toBe("14 décembre 2026");
    expect(previous?.domainsCount).toBe(8);
    expect(previous?.sourcesCount).toBe(15);
  });
});
