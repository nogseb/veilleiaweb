import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { veilleS50 } from "./veille-s50";
import registry from "../../../content/2026-W50/sources.json";
import { analysisLabel } from "../components/AnalysisModal";

const content = (name: string) => readFileSync(resolve(process.cwd(), "content/2026-W50", name), "utf8");
const publicText = (text: string) => text.replace(/https?:\/\/[^\s"<>]+/g, "[URL]");
const words = (text: string) => text.trim().split(/\s+/).length;
const card = (id: number) => veilleS50.domaines.find(d => d.id === id)!;
const ids = registry.sources.map(s => s.id);
const names = ["Moteurs de réponse IA", "Zero-click et GEO", "Données structurées et accès des robots", "CMS et socle technique", "Data first-party, consentement, navigateurs", "Mesure et attribution", "UX conversationnelle et web agentique", "IA en production et gouvernance", "Innovation marketing et plateformes publicitaires"];

describe("Veille S50 — neuf domaines vérifiés, Bonus Digit distinct", () => {
  it("respecte la semaine ISO, la fenêtre inclusive et la clôture réelle", () => {
    expect([veilleS50.year, veilleS50.week]).toEqual([2026, 50]);
    expect(veilleS50.publicationDate).toBe("7 décembre 2026");
    expect([registry.windowStart, registry.windowEnd]).toEqual(["2026-11-30", "2026-12-07"]);
    expect(registry.referenceTime).toMatch(/^2026-12-07T06:21:00\+01:00$/);
    expect(veilleS50.collectionWindow).toContain("06 h 21 Europe/Paris");
    expect(veilleS50.domaines.map(d => d.id)).toEqual([1,2,3,4,5,6,7,8,9]);
    expect(veilleS50.domaines.map(d => d.domainName)).toEqual(names);
    expect(veilleS50.domaines.map(d => d.code)).toEqual(["GOOGLE AI", "ZERO-CLICK / GEO", "SCHEMA / ACCÈS", "CMS / SOCLE", "CDP / DATA", "MESURE", "UX", "IA", "INNOVATION MKT"]);
    expect(veilleS50.domaines.map(d => d.category)).toEqual(["GOOGLE", "SEO", "SEO", "ARCHI", "CDP", "MESURE", "UX", "IA", "INNOV MKT"]);
    for (const d of veilleS50.domaines) expect(analysisLabel(d)).toMatch(new RegExp(`^0${d.id} —`));
  });

  it("dérive tous les compteurs des contenus réels et garde le Bonus hors domaines", () => {
    expect(veilleS50.domainsCount).toBe(9);
    expect(veilleS50.domainsCount).toBe(veilleS50.domaines.length);
    expect(registry.domainsCount).toBe(veilleS50.domainsCount);
    expect(veilleS50.domainsTotal).toBe(9);
    expect(veilleS50.sourcesCount).toBe(16);
    expect(registry.sourcesCount).toBe(registry.sources.length);
    expect(veilleS50.sourcesCount).toBe(registry.sources.length);
    expect(new Set(registry.sources.map(s => s.url)).size).toBe(registry.sourcesCount);
    expect(ids).toEqual(Array.from({length:16},(_,i)=>i+1));
    expect(veilleS50.criticalCount).toBe(veilleS50.domaines.filter(d => d.badge === "CRITIQUE").length);
    expect(veilleS50.importantCount).toBe(veilleS50.domaines.filter(d => d.badge === "IMPORTANT").length);
    expect(veilleS50.actionsCount).toBe(veilleS50.actions.length);
    expect(veilleS50.emergingCount).toBe(veilleS50.signauxEmergents.length);
    expect(veilleS50.actions).toHaveLength(8);
    expect(veilleS50.signauxEmergents).toHaveLength(5);
    expect(veilleS50.tendancesPassees).toHaveLength(6);
    expect(veilleS50.dashboardDetails.sources).toEqual(veilleS50.sources.map(s => s.nom));
    expect(veilleS50.dashboardDetails.domaines).toEqual(names);
    expect(veilleS50.dashboardDetails.actions).toEqual(veilleS50.actions.map(a => a.titre));
    expect(veilleS50.measurement).toBeUndefined();
    expect(veilleS50.caseStudies).toEqual([]);
    expect(veilleS50.caseStudiesCount).toBe(0);
  });

  it("sépare priorité, SUIVI et catégories de recommandations", () => {
    for (const d of veilleS50.domaines) {
      expect(["CRITIQUE", "IMPORTANT", "À SURVEILLER"]).toContain(d.badge);
      expect(d.previousBadge).toBeNull();
      expect(d.subjectsCount).toBeGreaterThanOrEqual(1);
      expect(d.subjectsCount).toBeLessThanOrEqual(2);
      expect(d.details).toHaveLength(4);
      expect(d.details.some(t => t.includes("Impact pour une école"))).toBe(true);
      expect(d.details.some(t => t.includes(`Recommandation (${d.recommendationStatus})`))).toBe(true);
      expect(words(d.longDescription)).toBeGreaterThanOrEqual(120);
      expect(words(d.longDescription)).toBeLessThanOrEqual(210);
      expect(d.sources.length).toBeGreaterThan(0);
    }
    expect(card(4).editorialStatus).toBe("SUIVI");
    expect(card(4).badge).toBe("IMPORTANT");
    expect(card(4).subjectsCount).toBe(2);
    for (const a of veilleS50.actions) {
      expect(a.echeance.length).toBeGreaterThan(0);
      expect(a.responsable.length).toBeGreaterThan(0);
      expect(a.titre).toContain(`Statut : ${a.recommendationStatus}`);
    }
    for (const s of veilleS50.signauxEmergents) {
      expect(s.description).toContain("Indicateur :");
      expect(s.horizon.length).toBeGreaterThan(0);
    }
  });

  it("place le signal formulaires au premier plan sans extrapolation locale", () => {
    expect(veilleS50.statDominante.chiffre).toBe("8");
    expect(veilleS50.statDominante.source.id).toBe(1);
    expect(veilleS50.statDominante.description).toContain("sans présumer");
    expect(card(5).longDescription).toContain("aucun incident dans une école");
    expect(card(5).longDescription).toContain("pas le rapprochement effectif");
    expect(card(5).sources.map(s=>s.id)).toEqual([1,2]);
    expect(registry.independence).toContain("pas les preuves indépendantes");
  });

  it("corrige les robots avec un primaire, sans annoncer un changement opérationnel", () => {
    expect(card(3).sources.map(s=>s.id)).toEqual([6]);
    expect(registry.sources[5].url).toBe("https://developers.google.com/crawling/docs/changelog");
    expect(registry.sources[5].date).toBe("2026-12-02");
    expect(card(3).subjectsCount).toBe(2);
    expect(card(3).longDescription).toContain("comportement de ses crawlers ne change pas");
    expect(card(3).longDescription).toContain("Le 4 décembre");
    expect(card(3).longDescription).toContain("ni à tous les robots Google ni aux admissions");
    expect(veilleS50.sources.some(s=>s.url.includes("optimize360"))).toBe(false);
  });

  it("qualifie le correctif contribué et le texte juridique authentique", () => {
    expect(card(4).sources.map(s=>s.id)).toEqual([7,15]);
    expect(card(4).longDescription).toContain("aucun usage ni incident local n’est établi");
    expect(card(4).longDescription).toContain("Le logiciel reste en développement");
    expect(card(8).sources.map(s=>s.id)).toEqual([10,11,16]);
    const law=registry.sources.find(s=>s.id===16)!;
    expect(law.date).toBe("2026-07-24");
    expect(law.windowEventDate).toBe("2026-12-02");
    expect(card(8).longDescription).toContain("L’article 113 modifié");
    expect(card(8).longDescription).toContain("usage volontaire");
    expect(card(8).longDescription).toContain("n’interdit pas par défaut l’usage licite");
    expect(card(8).longDescription).toContain("analyse reste indicative");
    expect(card(8).longDescription).toContain("distinct du délai de marquage traité en S49");
  });

  it("préserve les limites des mesures, tests et déclarations", () => {
    expect(card(2).longDescription).toContain("requêtes individuelles demeurent masquées");
    expect(card(6).longDescription).toContain("échéance rapportée, à confirmer");
    expect(card(7).longDescription).toContain("ne permet donc pas de calculer un taux de succès");
    expect(card(9).longDescription).toContain("Ce résultat déclaratif");
    expect(card(9).longDescription).toContain("Aucun résultat indépendant");
  });

  it("garde le Bonus de 80 à 120 mots dans le champ existant", () => {
    expect(veilleS50.bonus.id).toBe(10);
    expect(veilleS50.bonus.label).toContain("BONUS #10");
    expect(words(veilleS50.bonus.description)).toBeGreaterThanOrEqual(80);
    expect(words(veilleS50.bonus.description)).toBeLessThanOrEqual(120);
    expect(veilleS50.bonus.perspective).toContain("Ce qu’on en retient");
    expect(veilleS50.bonus.description).toContain("pas sur un déploiement opérationnel achevé");
    expect(veilleS50.bonus.sources.map(s=>s.id)).toEqual([14]);
    expect(veilleS50.bonus.source.id).toBe(14);
    expect(veilleS50.tendancesPassees.some(s=>/Currys/.test(s.description))).toBe(true);
  });

  it("synchronise les références et cite uniquement les pages lues", () => {
    const report=content("rapport.md");
    const refs=[...report.matchAll(/^\[(\d+)\]: (https?:\/\/\S+) "/gm)];
    expect(refs.map(m=>Number(m[1]))).toEqual(ids);
    expect(refs.map(m=>m[2])).toEqual(registry.sources.map(s=>s.url));
    expect(report).not.toMatch(/\[\d+\]\[\d+\]/);
    const used=new Set([...veilleS50.domaines.flatMap(d=>d.sources.map(s=>s.id)),...veilleS50.bonus.sources.map(s=>s.id)]);
    expect([...used].sort((a,b)=>a-b)).toEqual(ids);
    for (const s of registry.sources) {
      expect(s.opened).toBe(true);
      expect(["N1","N2"]).toContain(s.level);
      expect(s.claims.length).toBeGreaterThan(0);
      expect(s.limitations.length).toBeGreaterThan(0);
      const date = "windowEventDate" in s ? s.windowEventDate : s.date;
      if (s.countedInWindow) expect(date! >= registry.windowStart && date! <= registry.windowEnd).toBe(true);
    }
    expect(registry.audit.queries).toHaveLength(10);
    for (const q of registry.audit.queries) expect(q.queries).toHaveLength(3);
    const journal=content("journal.md");
    for (const site of ["PHP.net","Drupal Security","WordPress News","CERT-FR"]) expect(journal).toContain(site);
    expect(report).toContain("journal détaillé");
    expect(report.indexOf("## Cas d’école KPI")).toBeLessThan(report.indexOf("## Bonus #10"));
  });

  it("anonymise rapport, registre et données, sans altérer les URL", () => {
    for (const text of [JSON.stringify(veilleS50), JSON.stringify(registry), content("rapport.md"), content("journal.md")]) {
      expect(publicText(text)).not.toMatch(/TBS\s*Education|\bTBS\b|Sébastien|Easy\s*Peasy|ServiceForm|Dynamics\s*365/i);
      expect(publicText(text)).not.toMatch(/CVE-\d{4}-\d+|SA-(?:CORE|CONTRIB)-\d{4}-\d+|\b(?:PHP|Drupal|WordPress)\s+\d+(?:\.\d+)*/i);
    }
    expect(veilleS50.shareDescription).toContain("une école");
    expect(veilleS50.shareDescription.length).toBeLessThanOrEqual(180);
    for (const s of registry.sources) expect(veilleS50.sources.find(v=>v.id===s.id)?.url).toBe(s.url);
  });
});
