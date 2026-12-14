import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { veilleS51 } from "./veille-s51";
import registry from "../../../content/2026-W51/sources.json";

const content = (name: string) => readFileSync(resolve(process.cwd(), "content/2026-W51", name), "utf8");
const words = (value: string) => value.trim().split(/\s+/).length;
const visible = (value: string) => value.replace(/https?:\/\/[^\s"<>]+/g, "[URL]");
const card = (id: number) => veilleS51.domaines.find(d => d.id === id)!;
const ids = registry.sources.map(s => s.id);

describe("Veille S51 — preuves, masquage et archivage", () => {
  it("respecte l’identité ISO, la fenêtre et la réception réelle", () => {
    expect([veilleS51.year, veilleS51.week]).toEqual([2026, 51]);
    expect(veilleS51.publicationDate).toBe("14 décembre 2026");
    expect([registry.windowStart, registry.windowEnd]).toEqual(["2026-12-07", "2026-12-14"]);
    expect(registry.referenceTime).toBe("2026-12-14T06:17:38+01:00");
    expect(veilleS51.collectionWindow).toContain("06 h 17 Europe/Paris");
  });
  it("garde huit domaines qualifiés sur neuf, sans inventer la mesure", () => {
    expect(veilleS51.domaines.map(d => d.id)).toEqual([1,2,3,4,5,7,8,9]);
    expect(registry.retainedDomains).toEqual([1,2,3,4,5,7,8,9]);
    expect(veilleS51.domaines.map(d => d.code)).toEqual(["GOOGLE AI", "ZERO-CLICK / GEO", "SCHEMA / ACCÈS", "CMS / SOCLE", "CDP / DATA", "UX", "IA", "INNOVATION MKT"]);
    expect(veilleS51.domaines.map(d => d.category)).toEqual(["GOOGLE", "SEO", "SEO", "ARCHI", "CDP", "UX", "IA", "INNOV MKT"]);
    expect(registry.maskedDomains[0].id).toBe(6);
    expect(registry.maskedDomains[0].initialQueriesCount).toBeGreaterThanOrEqual(3);
    expect(veilleS51.measurement).toBeUndefined();
    expect(veilleS51.caseStudies).toEqual([]);
  });
  it("dérive les compteurs, sans compter le Bonus comme domaine", () => {
    expect(veilleS51.domainsCount).toBe(8);
    expect(veilleS51.domainsTotal).toBe(9);
    expect(veilleS51.sourcesCount).toBe(15);
    expect(registry.sourcesCount).toBe(registry.sources.length);
    expect(new Set(registry.sources.map(s => s.url)).size).toBe(15);
    expect(veilleS51.domaines.reduce((sum,d) => sum+d.subjectsCount,0)).toBe(10);
    expect(veilleS51.criticalCount).toBe(veilleS51.domaines.filter(d => d.badge === "CRITIQUE").length);
    expect(veilleS51.importantCount).toBe(veilleS51.domaines.filter(d => d.badge === "IMPORTANT").length);
    expect(veilleS51.actionsCount).toBe(8);
    expect(veilleS51.emergingCount).toBe(6);
    expect(veilleS51.tendancesPassees).toHaveLength(7);
    expect(veilleS51.dashboardDetails.sources).toEqual(veilleS51.sources.map(s => s.nom));
    expect(veilleS51.caseStudiesCount).toBe(0);
  });
  it("distingue faits, priorité, suivi, rattrapage et recommandations", () => {
    expect(card(1).editorialStatus).toBe("SUIVI");
    expect(card(2).editorialStatus).toBe("SUIVI");
    expect(card(4).editorialStatus).toBe("SUIVI");
    expect(card(9).editorialStatus).toBe("RATTRAPAGE");
    for (const d of veilleS51.domaines) {
      expect(["CRITIQUE", "IMPORTANT", "À SURVEILLER"]).toContain(d.badge);
      expect(d.subjectsCount).toBeGreaterThanOrEqual(1);
      expect(d.subjectsCount).toBeLessThanOrEqual(2);
      expect(d.details.some(t => t.includes("Impact pour une école"))).toBe(true);
      expect(d.details.some(t => t.includes(`Recommandation (${d.recommendationStatus})`))).toBe(true);
      expect(d.sources.length).toBeGreaterThan(0);
      expect(words(d.longDescription)).toBeGreaterThan(100);
    }
    for (const a of veilleS51.actions) {
      expect(a.titre).toContain(`Statut : ${a.recommendationStatus}`);
      expect(a.echeance).not.toBe("");
      expect(a.responsable).not.toBe("");
    }
    for (const s of veilleS51.signauxEmergents) expect(s.description).toContain("Indicateur :");
  });
  it("conserve population, période, dénominateur et intérêt commercial du signal", () => {
    expect(veilleS51.statDominante.chiffre).toBe("1,46 %");
    expect(veilleS51.statDominante.source.id).toBe(2);
    expect(veilleS51.statDominante.description).toContain("31 août–30 novembre");
    expect(card(2).longDescription).toContain("ne pas additionner les deux rapports");
    expect(card(2).longDescription).toContain("intérêt commercial d’agence");
    expect(card(2).longDescription).toContain("ne testent pas les surfaces IA de Google");
    expect(card(4).longDescription).toContain("vérifier en privé si ce périmètre existe");
    expect(card(8).longDescription).toContain("flex routing");
    expect(card(9).longDescription).toContain("objectifs annoncés");
  });
  it("conserve un Bonus de 80–120 mots, daté et prospectif", () => {
    expect(veilleS51.bonus.id).toBe(10);
    expect(veilleS51.bonus.label).toContain("BONUS #10");
    expect(words(veilleS51.bonus.description)).toBeGreaterThanOrEqual(80);
    expect(words(veilleS51.bonus.description)).toBeLessThanOrEqual(120);
    expect(veilleS51.bonus.description).toContain("8 décembre 2026");
    expect(veilleS51.bonus.description).toContain("Ce qu’on en retient");
    expect(veilleS51.bonus.description).toContain("Aucun système lunaire déployé");
    expect(veilleS51.bonus.source.id).toBe(15);
    expect(registry.sources.at(-1)?.domains).toEqual([]);
  });
  it("synchronise citations, pages lues et registre unique", () => {
    const report = content("rapport.md");
    const refs = [...report.matchAll(/^\[(\d+)\]: (https?:\/\/\S+) "/gm)];
    expect(refs.map(m => Number(m[1]))).toEqual(ids);
    expect(refs.map(m => m[2])).toEqual(registry.sources.map(s => s.url));
    const used = [...new Set([...veilleS51.domaines.flatMap(d => d.sources.map(s => s.id)), ...veilleS51.bonus.sources.map(s => s.id)])].sort((a,b) => a-b);
    expect(used).toEqual(ids);
    expect(report).toContain("journal détaillé");
    expect(report).toContain("RATTRAPAGE");
    for (const s of registry.sources) {
      expect(s.opened).toBe(true);
      expect(s.claims.length).toBeGreaterThan(0);
      expect(s.limitations.length).toBeGreaterThan(0);
      if(s.countedInWindow) expect(s.date >= registry.windowStart && s.date <= registry.windowEnd).toBe(true);
    }
    expect(registry.audit.queries).toHaveLength(10);
    for (const q of registry.audit.queries) expect(q.initialQueriesMinimum).toBeGreaterThanOrEqual(3);
    for (const portal of ["php.net", "drupal.org/security", "WordPress.org/news", "CERT-FR"]) expect(content("journal.md")).toContain(portal);
  });
  it("ne publie ni contexte interne ni marqueurs de référence non cliquables dans les cartes", () => {
    for (const text of [JSON.stringify(veilleS51), JSON.stringify(registry), content("rapport.md"), content("journal.md")]) {
      expect(visible(text)).not.toMatch(/TBS\s*Education|\bTBS\b|Sébastien|Easy\s*Peasy|ServiceForm|Dynamics\s*365/i);
      expect(visible(text)).not.toMatch(/CVE-\d{4}-\d+|SA-(?:CORE|CONTRIB)-\d{4}-\d+|\b(?:PHP|Drupal|WordPress)\s+\d+(?:\.\d+)*/i);
    }
    expect(JSON.stringify(veilleS51)).not.toMatch(/\[\d+\]/);
    expect(veilleS51.shareDescription).toContain("une école");
    expect(veilleS51.shareDescription.length).toBeLessThanOrEqual(180);
  });
});
