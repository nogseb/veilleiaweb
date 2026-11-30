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
const card = (id: number) => veilleS49.domaines.find(d => d.id === id)!;
const source = (id: number) => registry.sources.find(s => s.id === id)!;
const allSourceIds = Array.from({ length: 24 }, (_, i) => i + 1);

describe("Veille S49 — consolidation fidèle, six domaines et Bonus XPeng distinct", () => {
  it("respecte la fenêtre inclusive, la clôture et les identités sans renumérotation", () => {
    expect([veilleS49.week, veilleS49.year]).toEqual([49, 2026]);
    expect(veilleS49.publicationDate).toBe("30 novembre 2026");
    expect(registry.publicationDate).toBe("2026-11-30");
    expect([registry.windowStart, registry.windowEnd]).toEqual(["2026-11-23", "2026-11-30"]);
    expect(registry.referenceTime).toBe("2026-11-30T09:55:00+01:00");
    expect(veilleS49.collectionWindow).toContain("09 h 55 Europe/Paris");
    expect(veilleS49.domaines.map(d => d.id)).toEqual([1, 2, 4, 7, 8, 9]);
    expect(registry.retainedDomains).toEqual([1, 2, 4, 7, 8, 9]);
    for (const d of veilleS49.domaines) {
      expect(d.domainName).toBe(orderedDomains[d.id - 1]);
      expect(analysisLabel(d)).toMatch(new RegExp(`^0${d.id} —`));
      expect(d.previousBadge).toBeNull();
      expect(d.subjectsCount).toBe(d.id === 2 ? 2 : 1);
    }
    expect(veilleS49.measurement).toBeUndefined();
  });

  it("sépare les états éditoriaux, criticités et catégories des recommandations", () => {
    expect(veilleS49.domaines.filter(d => d.badge === "IMPORTANT").map(d => d.id)).toEqual([2, 4, 8]);
    expect(veilleS49.domaines.filter(d => d.badge === "À SURVEILLER").map(d => d.id)).toEqual([1, 7, 9]);
    expect(["OBSERVATION", "SUIVI"]).toContain(card(1).editorialStatus);
    expect([card(2), card(4), card(7), card(8), card(9)].map(d => d.editorialStatus))
      .toEqual(["ACTUALITÉ", "SUIVI", "ACTUALITÉ", "ACTUALITÉ", "SUIVI"]);
    expect(veilleS49.domaines.map(d => d.category)).toEqual(["GOOGLE", "SEO", "ARCHI", "UX", "IA", "INNOV MKT"]);
    expect(card(7).recommendationStatus).toBe("Règle de conception");
    expect(card(8).subjectsCount).toBe(1); // Le rappel juridique n’est pas un sujet nouveau.
  });

  it("compte six cartes, vingt-quatre URL et treize références de faits ou jalons", () => {
    expect(veilleS49.domainsCount).toBe(6);
    expect(veilleS49.domainsCount).toBe(veilleS49.domaines.length);
    expect(registry.domainsCount).toBe(veilleS49.domainsCount);
    expect(veilleS49.domainsTotal).toBe(9);
    expect(veilleS49.sourcesCount).toBe(24);
    expect(registry.sourcesCount).toBe(registry.sources.length);
    expect(new Set(registry.sources.map(s => s.url)).size).toBe(24);
    expect(registry.sources.map(s => s.id)).toEqual(allSourceIds);
    expect(registry.windowFactURLsCount).toBe(13);
    expect(registry.supportContextRecallURLsCount).toBe(11);
    expect(registry.sources.filter(s => s.countedInWindow)).toHaveLength(13);
    expect(registry.sources.filter(s => !s.countedInWindow)).toHaveLength(11);
    expect(veilleS49.criticalCount).toBe(0);
    expect(veilleS49.importantCount).toBe(3);
    expect(veilleS49.criticalCount).toBe(veilleS49.domaines.filter(d => d.badge === "CRITIQUE").length);
    expect(veilleS49.importantCount).toBe(veilleS49.domaines.filter(d => d.badge === "IMPORTANT").length);
  });

  it("dérive les compteurs et détails du tableau de bord des contenus publiés", () => {
    expect(veilleS49.actionsCount).toBe(8);
    expect(veilleS49.actionsCount).toBe(veilleS49.actions.length);
    expect(veilleS49.emergingCount).toBe(6);
    expect(veilleS49.emergingCount).toBe(veilleS49.signauxEmergents.length);
    expect(veilleS49.tendancesPassees).toHaveLength(7);
    expect(veilleS49.dashboardDetails.domaines).toEqual(veilleS49.domaines.map(d => d.domainName));
    expect(veilleS49.dashboardDetails.sources).toEqual(veilleS49.sources.map(s => s.nom));
    expect(veilleS49.dashboardDetails.critiques).toEqual([]);
    expect(veilleS49.dashboardDetails.importants).toEqual(veilleS49.domaines.filter(d => d.badge === "IMPORTANT").map(d => `${d.domainName} — ${d.titre}`));
    expect(veilleS49.dashboardDetails.actions).toEqual(veilleS49.actions.map(a => a.titre));
    expect(veilleS49.dashboardDetails.emergents).toEqual(veilleS49.signauxEmergents.map(s => s.titre));
  });

  it("préserve l’audit initial de dix items à trois requêtes et ne masque que trois domaines", () => {
    expect(registry.audit.queries.map(q => q.id)).toEqual([1,2,3,4,5,6,7,8,9,10]);
    for (const item of registry.audit.queries) {
      expect(item.queries).toHaveLength(3);
      expect(item.queries.some(q => /TechCrunch|The Verge|404 Media/.test(q.query))).toBe(true);
    }
    expect(registry.maskedDomains.map(d => d.id)).toEqual([3,5,6]);
    for (const d of registry.maskedDomains) {
      expect(d.queries).toHaveLength(3);
      expect(d.reason.length).toBeGreaterThan(50);
      expect(veilleS49.domaines.some(c => c.id === d.id)).toBe(false);
      expect(d.name).toBe(orderedDomains[d.id - 1]);
    }
    const journal = readContent("journal.md");
    for (const site of ["PHP.net", "Drupal Security", "WordPress News", "CERT-FR"]) expect(journal).toContain(site);
    expect(registry.audit.duplicates.join(" ")).toContain("Claude Ship");
    expect(registry.audit.duplicates.join(" ")).toContain("SOFA Week");
  });

  it("autorise les dates de contexte et ne confond pas consultation et date de publication", () => {
    expect(registry.sources.filter(s => s.date === null).map(s => s.id)).toEqual([6,8,13,17,24]);
    for (const s of registry.sources) {
      if (s.date === null) {
        expect(veilleS49.sources.find(v => v.id === s.id)?.date)
          .toBe("Page évolutive ou non datée — consultée le 30 novembre 2026");
      } else {
        expect(s.date <= registry.windowEnd).toBe(true);
        if (s.date < registry.windowStart) expect(s.countedInWindow).toBe(false);
      }
      if (s.countedInWindow) {
        const eventDate = "windowEventDate" in s ? s.windowEventDate : s.date;
        expect(eventDate).toBeTruthy();
        expect(eventDate! >= registry.windowStart && eventDate! <= registry.windowEnd).toBe(true);
      }
    }
    expect(source(8).windowEventDate).toBe("2026-11-24");
    expect(source(17).windowEventDate).toBe("2026-11-27");
    expect(source(23).countedInWindow).toBe(false); // Date de la fenêtre, mais suivi hérité S48.
    expect(source(24).url).toBe("https://www.php.net/supported-versions.php");
    expect(source(24).countedInWindow).toBe(false);
  });

  it("conserve des preuves attribuées, la provenance héritée et les limites de confiance", () => {
    for (const s of registry.sources) {
      expect(s.opened).toBe(true); // Lecture établie en amont, pas nouvelle recherche.
      expect(["N1", "N2"]).toContain(s.level);
      expect(s.claims.length).toBeGreaterThan(0);
      expect(s.limitations.length).toBeGreaterThan(0);
      expect(s.evidence_excerpt.length).toBeGreaterThan(0);
      expect(s.provenance.length).toBeGreaterThan(0);
      expect(s.evidenceType).toContain("pas citation littérale");
    }
    for (const id of [5,6,13]) expect(source(id).provenance).toContain("inherited_registry");
    for (const id of [22,23]) expect(source(id).provenance).toContain("inherited_registry_S48");
    expect(source(24).provenance).toContain("direct_targeted_verification");
    expect(source(3).limitations.join(" ")).toMatch(/secondaire|aucun pays/);
    expect(source(13).limitations.join(" ")).toContain("intérêts institutionnels ou commerciaux");
    expect(source(20).limitations.join(" ")).toMatch(/divergent|méthodologie absente/);
    expect(registry.independence).toContain("pas les mesures indépendantes");
  });

  it("publie quatre détails et des analyses de longueur contrôlée, avec exception juridique explicite", () => {
    for (const d of veilleS49.domaines) {
      expect(d.details).toHaveLength(4);
      expect(d.details.some(t => t.includes("Impact pour une école"))).toBe(true);
      expect(d.details.some(t => t.includes(`Recommandation (${d.recommendationStatus})`))).toBe(true);
      expect(d.sources.length).toBeGreaterThan(0);
      // Domaine 8 : 180–230 mots pour préserver le rappel fournisseur/déployeur et ses exceptions.
      expect(words(d.longDescription)).toBeGreaterThanOrEqual(d.id === 8 ? 180 : 120);
      expect(words(d.longDescription)).toBeLessThanOrEqual(d.id === 8 ? 230 : 170);
    }
    expect(card(1).sources.map(s => s.id)).toEqual([3,4]);
    expect(card(2).sources.map(s => s.id)).toEqual([1,2,5,6]);
    expect(card(4).sources.map(s => s.id)).toEqual([7,8,9,24]);
    expect(card(7).sources.map(s => s.id)).toEqual([10,11]);
    expect(card(8).sources.map(s => s.id)).toEqual([12,13,14,15,16]);
    expect(card(9).sources.map(s => s.id)).toEqual([17,18,19,20]);
  });

  it("place l’effet net Ahrefs en signal majeur, sans transfert de performance locale", () => {
    expect(veilleS49.statDominante.chiffre).toBe("−24,4 %");
    expect(veilleS49.statDominante.source.id).toBe(1);
    expect(veilleS49.signalMajeur.title).toContain("MESURER LE CTR");
    expect(veilleS49.statDominante.description).toContain("ni une prévision de candidatures");
    expect(card(2).longDescription).toContain("hypothèse de tendance commune");
    expect(card(2).longDescription).toContain("sans confirmation indépendante");
    expect(card(2).longDescription).toContain("au moins une fois");
    expect(card(1).longDescription).toContain("aucune annonce Google datée ne confirme");
    expect(card(1).longDescription).toContain("source secondaire");
  });

  it("sépare benchmark, risque local et comparateurs de conversion non résolus", () => {
    expect(card(7).longDescription).toContain("fixes, non adaptatives");
    expect(card(7).longDescription).toContain("autre agent et protocole de 2025, pas cette solution");
    expect(card(7).longDescription).toContain("Preview");
    expect(card(8).longDescription).toContain("15,7 %");
    expect(card(8).longDescription).toContain("ne mesurent ni incident ni risque local");
    expect(card(9).longDescription).toContain("Reuters emploie un comparateur annuel");
    expect(card(9).longDescription).toContain("ni taux absolu ni 68 points");
    expect(card(9).longDescription).toContain("aucun transfert");
    expect(card(9).longDescription).toContain("prévision à la clôture");
  });

  it("préserve le rappel AI Act hors actualité et la condition d’inventaire du socle", () => {
    const governance = card(8).longDescription;
    for (const text of ["Rappel juridique hors actualité", "fournisseurs", "avant le 2 août 2026", "2 décembre", "article 50(2)", "article 111(4)", "lisible par machine", "sous conditions et exceptions", "pas seulement EXIF", "déployeurs", "hypertrucages", "conseil juridique", "retouche, export et diffusion", "sans supposer de perte", "attestation commerciale"])
      expect(governance).toContain(text);
    expect(governance).toContain("Aucun report");
    expect(source(14).countedInWindow).toBe(false);
    expect(source(15).countedInWindow).toBe(false);
    expect(source(16).countedInWindow).toBe(false);
    expect(card(4).longDescription).toContain("31 décembre 2026");
    expect(card(4).longDescription).toContain("Aucun équipement d’une école n’est établi");
    expect(card(4).longDescription).toContain("ni migration automatique");
    expect(card(4).longDescription).toContain("ne compte pas comme nouveauté S49");
  });

  it("garde huit actions proposées dont trois immédiates et conditionne tout pilote", () => {
    expect(veilleS49.actions.filter(a => a.recommendationStatus.startsWith("Immédiat")).map(a => a.id)).toEqual([1,3,5]);
    for (const a of veilleS49.actions) {
      expect(a.echeance.length).toBeGreaterThan(0);
      expect(a.responsable.length).toBeGreaterThan(0);
    }
    expect(veilleS49.syntheseExecutive).toContain("jalons proposés");
    expect(veilleS49.actions[2].titre).toContain("si la branche PHP en fin de support est présente");
    expect(veilleS49.actions[6].titre).toContain("pilote autorisé");
    expect(veilleS49.actions[6].titre).toContain("aucune connexion ni délégation n’est engagée");
    expect(veilleS49.actions[7].echeance).toContain("si échantillon exploitable");
  });

  it("garde un Bonus XPeng de 80 à 120 mots à source unique hors domaines et sans cas nouveau", () => {
    expect(veilleS49.bonus.id).toBe(10);
    expect(veilleS49.bonus.label).toContain("BONUS #10");
    expect(words(veilleS49.bonus.description)).toBeGreaterThanOrEqual(80);
    expect(words(veilleS49.bonus.description)).toBeLessThanOrEqual(120);
    expect(veilleS49.bonus.perspective).toContain("Ce qu’on en retient");
    expect(veilleS49.bonus.description).toContain("la production commencée et la cadence réelle ne sont pas démontrées");
    expect(veilleS49.bonus.description).toContain("Le primaire et la date exacte de l’événement n’ont pas été établis");
    expect(veilleS49.bonus.sources.map(s => s.id)).toEqual([21]);
    expect(veilleS49.bonus.source.id).toBe(21);
    expect(veilleS49.caseStudies).toEqual([]);
    expect(veilleS49.caseStudiesCount).toBe(0);
    expect(veilleS49.tendancesPassees.some(t => /Currys/.test(t.titre) && /aucun KPI ancien/.test(t.description))).toBe(true);
  });

  it("synchronise vingt-quatre références et conserve les deux sources de mémoire globales", () => {
    const report = readContent("rapport.md");
    const refs = [...report.matchAll(/^\[(\d+)\]: (https?:\/\/\S+) "/gm)];
    expect(refs).toHaveLength(24);
    expect(refs.map(m => Number(m[1]))).toEqual(registry.sources.map(s => s.id));
    expect(refs.map(m => m[2])).toEqual(registry.sources.map(s => s.url));
    const usedByCards = new Set([...veilleS49.domaines.flatMap(d => d.sources.map(s => s.id)), ...veilleS49.bonus.sources.map(s => s.id)]);
    expect(allSourceIds.filter(id => !usedByCards.has(id))).toEqual([22,23]);
    // Ces références de mémoire ne sont pas artificiellement ajoutées à une carte nouvelle.
    const memorySources = registry.sources.filter(s => s.provenance.includes("inherited_registry_S48"));
    expect(memorySources.map(s => s.id)).toEqual([22,23]);
    expect(veilleS49.tendancesPassees.some(t => t.description.includes("clôture CNIL du 3 décembre"))).toBe(true);
    expect(veilleS49.tendancesPassees.some(t => t.description.includes("lancement de la mise à jour principale reste non établi"))).toBe(true);
    const used = new Set([...usedByCards, ...memorySources.map(s => s.id)]);
    expect([...used].sort((a,b) => a-b)).toEqual(allSourceIds);
    expect(veilleS49.sources.map(s => s.id)).toEqual(allSourceIds);
    const cited = new Set([...report.split("## Références")[0].matchAll(/\[(\d+)\]/g)].map(m => Number(m[1])));
    expect([...cited].sort((a,b) => a-b)).toEqual(allSourceIds);
    expect(report).toContain("journal détaillé");
  });

  it("préserve l’anonymisation, les URL brutes et un descriptif de partage court", () => {
    for (const text of [JSON.stringify(veilleS49), JSON.stringify(registry), readContent("rapport.md"), readContent("journal.md")]) {
      expect(publicText(text)).not.toMatch(/TBS\s*Education|\bTBS\b|Sébastien|Easy\s*Peasy|ServiceForm|Dynamics\s*365/i);
      expect(publicText(text)).not.toMatch(/CVE-\d{4}-\d+|\b(?:PHP|Drupal|WordPress)\s+\d+(?:\.\d+)*/i);
    }
    for (const s of registry.sources) expect(veilleS49.sources.find(v => v.id === s.id)?.url).toBe(s.url);
    expect(veilleS49.shareDescription).toContain("une école");
    expect(veilleS49.shareDescription.length).toBeLessThanOrEqual(180);
  });
});
