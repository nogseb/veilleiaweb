import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { veilleS49 } from "./veille-s49";
import registry from "../../../content/2026-W49/sources.json";
import { analysisLabel } from "../components/AnalysisModal";

const orderedDomains = [
  "Moteurs de réponse IA", "Zero-click et GEO", "Données structurées et accès des robots",
  "CMS et socle technique", "Data first-party, consentement, navigateurs", "Mesure et attribution",
  "UX conversationnelle et web agentique", "IA en production et gouvernance",
  "Innovation marketing et plateformes publicitaires",
];
const readContent = (name: string) => readFileSync(resolve(process.cwd(), "content/2026-W49", name), "utf8");
const words = (text: string) => text.trim().split(/\s+/).length;
const publicText = (text: string) => text.replace(/https?:\/\/[^\s"<>]+/g, "[URL]");

describe("Veille S49 — faits nouveaux, trois domaines qualifiés et Bonus distinct", () => {
  it("respecte la semaine ISO, la fenêtre et les identités de domaine sans renumérotation", () => {
    expect(veilleS49.week).toBe(49);
    expect(veilleS49.year).toBe(2026);
    expect(veilleS49.publicationDate).toBe("30 novembre 2026");
    expect(registry.publicationDate).toBe("2026-11-30");
    expect([registry.windowStart, registry.windowEnd]).toEqual(["2026-11-23", "2026-11-30"]);
    expect(veilleS49.domaines.map(d => d.id)).toEqual([2, 7, 8]);
    for (const d of veilleS49.domaines) {
      expect(d.domainName).toBe(orderedDomains[d.id - 1]);
      expect(analysisLabel(d)).toMatch(new RegExp(`^0${d.id} —`));
      expect(d.previousBadge).toBeNull();
      expect(d.subjectsCount).toBeGreaterThanOrEqual(1);
      expect(d.subjectsCount).toBeLessThanOrEqual(2);
      expect(d.editorialStatus).toBe("ACTUALITÉ");
    }
    expect(veilleS49.measurement).toBeUndefined();
  });
  it("compte les cartes et URL présentes, jamais les sujets ou le Bonus", () => {
    expect(veilleS49.domainsCount).toBe(veilleS49.domaines.length);
    expect(registry.domainsCount).toBe(veilleS49.domainsCount);
    expect(veilleS49.domainsTotal).toBe(9);
    expect(veilleS49.sourcesCount).toBe(registry.sources.length);
    expect(registry.sourcesCount).toBe(registry.sources.length);
    expect(new Set(registry.sources.map(s => s.url)).size).toBe(9);
    expect(registry.sources.map(s => s.id)).toEqual([1,2,3,4,5,6,7,8,9]);
    expect(veilleS49.criticalCount).toBe(veilleS49.domaines.filter(d => d.badge === "CRITIQUE").length);
    expect(veilleS49.importantCount).toBe(veilleS49.domaines.filter(d => d.badge === "IMPORTANT").length);
    expect(veilleS49.criticalCount).toBe(0);
    expect(veilleS49.importantCount).toBe(3);
    expect(veilleS49.actionsCount).toBe(veilleS49.actions.length);
    expect(veilleS49.actions.length).toBeGreaterThanOrEqual(5);
    expect(veilleS49.actions.length).toBeLessThanOrEqual(8);
    expect(veilleS49.emergingCount).toBe(veilleS49.signauxEmergents.length);
    expect(veilleS49.signauxEmergents.length).toBeGreaterThanOrEqual(4);
    expect(veilleS49.signauxEmergents.length).toBeLessThanOrEqual(6);
    expect(veilleS49.tendancesPassees.length).toBeGreaterThanOrEqual(5);
    expect(veilleS49.tendancesPassees.length).toBeLessThanOrEqual(7);
    expect(veilleS49.dashboardDetails.domaines.length).toBe(veilleS49.domainsCount);
    expect(veilleS49.dashboardDetails.sources.length).toBe(veilleS49.sourcesCount);
    expect(veilleS49.dashboardDetails.critiques.length).toBe(veilleS49.criticalCount);
    expect(veilleS49.dashboardDetails.importants.length).toBe(veilleS49.importantCount);
  });
  it("exige trois requêtes par item, dont presse tech, et justifie six masquages", () => {
    expect(registry.audit.queries.map(q => q.id)).toEqual([1,2,3,4,5,6,7,8,9,10]);
    for (const item of registry.audit.queries) {
      expect(item.queries).toHaveLength(3);
      expect(item.queries.some(q => /TechCrunch|The Verge|404 Media/.test(q.query))).toBe(true);
    }
    expect(registry.maskedDomains.map(d => d.id)).toEqual([1,3,4,5,6,9]);
    for (const d of registry.maskedDomains) {
      expect(d.queries).toHaveLength(3);
      expect(d.reason.length).toBeGreaterThan(50);
      expect(veilleS49.domaines.some(card => card.id === d.id)).toBe(false);
    }
    const journal = readContent("journal.md");
    for (const site of ["PHP.net", "Drupal Security", "WordPress News", "CERT-FR"]) expect(journal).toContain(site);
    expect(registry.audit.duplicates.join(" ")).toContain("Claude Ship");
    expect(registry.audit.duplicates.join(" ")).toContain("SOFA Week");
  });
  it("garde les appuis non datés distincts des publications et cite des pages lues", () => {
    expect(registry.sources.filter(s => s.date === null).map(s => s.id)).toEqual([4,7]);
    for (const source of registry.sources) {
      expect(source.opened).toBe(true);
      expect(["N1", "N2"]).toContain(source.level);
      expect(source.claims.length).toBeGreaterThan(0);
      expect(source.limitations.length).toBeGreaterThan(0);
      expect(source.evidence_excerpt.length).toBeGreaterThan(0);
      if (source.date) expect(source.date >= registry.windowStart && source.date <= registry.windowEnd).toBe(true);
      else expect(veilleS49.sources.find(s => s.id === source.id)?.date).toContain("non datée");
    }
    expect(veilleS49.domaines[0].longDescription).toContain("hypothèse de tendance commune");
    expect(veilleS49.domaines[0].longDescription).toContain("sans confirmation indépendante");
    expect(veilleS49.domaines[1].longDescription).toContain("fixes, non adaptatives");
    expect(veilleS49.domaines[2].longDescription).toContain("ne décrivent pas un risque local");
  });
  it("publie une analyse exploitable et des échéances conditionnelles", () => {
    for (const d of veilleS49.domaines) {
      expect(d.details).toHaveLength(4);
      expect(d.details.some(t => t.includes("Impact pour une école"))).toBe(true);
      expect(d.details.some(t => t.includes(`Recommandation (${d.recommendationStatus})`))).toBe(true);
      expect(d.sources.length).toBeGreaterThan(0);
      expect(words(d.longDescription)).toBeGreaterThanOrEqual(120);
      expect(words(d.longDescription)).toBeLessThanOrEqual(170);
    }
    for (const a of veilleS49.actions) expect(a.echeance.length).toBeGreaterThan(0);
    expect(veilleS49.statDominante.chiffre).toBe("15,7 %");
    expect(veilleS49.statDominante.source.id).toBe(6);
    expect(veilleS49.statDominante.description).toContain("non un risque d’école");
  });
  it("garde un Bonus futuriste de 80 à 120 mots hors domaines et sans déploiement inféré", () => {
    expect(veilleS49.bonus.id).toBe(10);
    expect(veilleS49.bonus.label).toContain("BONUS #10");
    expect(words(veilleS49.bonus.description)).toBeGreaterThanOrEqual(80);
    expect(words(veilleS49.bonus.description)).toBeLessThanOrEqual(120);
    expect(veilleS49.bonus.perspective).toContain("Ce qu’on en retient");
    expect(veilleS49.bonus.description).toContain("ne prouvent ni lancement");
    expect(veilleS49.bonus.sources.map(s => s.id)).toEqual([8,9]);
    expect(veilleS49.caseStudies).toEqual([]);
    expect(veilleS49.caseStudiesCount).toBe(0);
  });
  it("synchronise toutes les références du rapport et les sources réellement utilisées", () => {
    const report = readContent("rapport.md");
    const refs = [...report.matchAll(/^\[(\d+)\]: (https?:\/\/\S+) "/gm)];
    expect(refs.map(m => Number(m[1]))).toEqual(registry.sources.map(s => s.id));
    expect(refs.map(m => m[2])).toEqual(registry.sources.map(s => s.url));
    const used = new Set([...veilleS49.domaines.flatMap(d => d.sources.map(s => s.id)), ...veilleS49.bonus.sources.map(s => s.id)]);
    expect([...used].sort((a,b) => a-b)).toEqual(registry.sources.map(s => s.id));
    const cited = new Set([...report.split("## Références")[0].matchAll(/\[(\d+)\]/g)].map(m => Number(m[1])));
    expect([...cited].sort((a,b) => a-b)).toEqual(registry.sources.map(s => s.id));
    expect(report).toContain("journal détaillé");
  });
  it("préserve l’anonymisation publique, les versions du socle et le descriptif de partage", () => {
    for (const text of [JSON.stringify(veilleS49), JSON.stringify(registry), readContent("rapport.md"), readContent("journal.md")]) {
      expect(publicText(text)).not.toMatch(/TBS\s*Education|\bTBS\b|Sébastien|Easy\s*Peasy|ServiceForm|Dynamics\s*365/i);
      expect(publicText(text)).not.toMatch(/CVE-\d{4}-\d+|\b(?:PHP|Drupal|WordPress)\s+\d+(?:\.\d+)+/i);
    }
    expect(veilleS49.shareDescription).toContain("une école");
    expect(veilleS49.shareDescription.length).toBeLessThanOrEqual(180);
  });
});
