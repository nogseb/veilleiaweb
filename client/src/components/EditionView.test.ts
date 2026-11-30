import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import EditionView from "./EditionView";
import { allArchives } from "../data/archives";
import { veilleS49 } from "../data/veille-s49";
import { displayTitle, editionSources, presentationFor } from "../lib/editionPresentation";
vi.mock("@/hooks/useFirstPartyAnalytics", () => ({ useFirstPartyAnalytics: () => ({ track: vi.fn() }) }));
const current = allArchives.find(edition => edition.week === 49 && edition.year === 2026)!;
const htmlFor = (edition = current) => renderToStaticMarkup(createElement(EditionView, { edition, route: "home" }));

describe("Édition bento — contenus et composants", () => {
  it("affiche le duo, les trois repères et les réserves de la S49", () => {
    const html = htmlFor();
    for (const text of ["IA &amp; WEB", "VEILLE STRATÉGIQUE", "6", "24", "8", "domaines sur 9", "−24,4 %", "prévision de candidatures", "L’essentiel en 30 secondes"]) expect(html).toContain(text);
  });
  it("conserve toutes les cartes et le Bonus hors du comptage des domaines", () => {
    const html = htmlFor();
    expect(html.match(/aria-haspopup="dialog"/g)).toHaveLength(7);
    expect(html).toContain("Bonus #10 · Hors domaines");
    expect(current.domaines).toHaveLength(6);
    expect(html).toContain("Production annoncée pour janvier 2027");
  });
  it("n’affiche pas de catégories vides ni de badge Nouveau clignotant", () => {
    const html = htmlFor();
    expect(html).not.toContain("animate-pulse");
    expect(html).not.toContain(">CDP</button>");
    expect(html).toContain('aria-pressed="true"');
  });
  it("rend les 24 URL de références, y compris les contextes globaux", () => {
    const html = htmlFor();
    expect(editionSources(current)).toHaveLength(24);
    for (const source of veilleS49.sources) expect(html).toContain(source.url.replaceAll("&", "&amp;"));
  });
  it("préserve la synthèse et toutes les actions dans leur intégralité", () => {
    const html = htmlFor();
    const escape = (text: string) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("'", "&#x27;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    expect(html).toContain(escape(veilleS49.syntheseExecutive));
    for (const action of veilleS49.actions) { expect(html).toContain(escape(action.titre)); expect(html).toContain(`id="action-${action.id}"`); }
  });
  it("separe présentation courte et données de fond", () => {
    const before = JSON.stringify(veilleS49);
    htmlFor(); presentationFor(current);
    expect(JSON.stringify(veilleS49)).toBe(before);
    expect(current.domaines[1].description).toContain("−24,4 %");
  });
  it("rend toutes les éditions sans supposer Bonus, échéances ou sources globales", () => {
    for (const edition of allArchives) {
      const html = htmlFor(edition);
      expect(html).toContain("Analyses par domaine");
      expect(html.match(/aria-haspopup="dialog"/g) || []).toHaveLength(edition.domaines.length + (edition.measurement ? 1 : 0) + (edition.bonus ? 1 : 0));
    }
  });
  it("conserve les acronymes dans la casse de lecture", () => {
    expect(displayTitle("MESURER LE CTR AVANT LE SEO ET LE GEO")).toBe("Mesurer le CTR avant le SEO et le GEO");
    expect(displayTitle("XPENG IRON : CAPACITÉ ANNONCÉE")).toBe("XPeng iron : capacité annoncée");
  });
  it("prévoit le bento mobile, le Bonus double largeur et les deux thèmes", () => {
    const css = readFileSync(new URL("../styles/bento-design.css", import.meta.url), "utf8");
    expect(css).toContain("--bento-accent: #FF3E52");
    expect(css).toContain(".dark {");
    expect(css).toContain(".bento-bonus { grid-column: 1 / -1;");
    expect(css).toContain(".bento-bonus-content { width: calc(50% - 8px)");
    expect(css).toContain("@media (prefers-reduced-motion: reduce)");
  });
  it("affiche la synthèse sur rouge de marque avec texte blanc, indépendamment du thème", () => {
    const css = readFileSync(new URL("../styles/bento-design.css", import.meta.url), "utf8");
    const rule = css.match(/\.bento-synthesis \{([^}]+)\}/)?.[1];
    expect(rule).toContain("background: var(--bento-accent)");
    expect(rule).toContain("color: #FFFFFF");
    expect(rule).toContain("--bento-ink: #FFFFFF");
    expect(rule).toContain("--bento-muted: #FFFFFF");
    for (const edition of allArchives) expect(htmlFor(edition)).toContain('class="bento-panel bento-synthesis" id="synthese"');
  });
  it("hiérarchise IA & WEB et VEILLE STRATÉGIQUE dans un seul titre d’ouverture", () => {
    for (const edition of allArchives) {
      const html = htmlFor(edition);
      expect(html).toContain('<span class="bento-display-main">IA &amp; WEB</span>');
      expect(html).toContain('<span class="bento-display-subtitle">VEILLE STRATÉGIQUE</span>');
      expect(html).not.toContain("DÉCISIONS.");
      expect(html.match(/<h1 /g)).toHaveLength(1);
    }
    const css = readFileSync(new URL("../styles/bento-design.css", import.meta.url), "utf8");
    expect(css).toContain('.bento-display-main { display: block; }');
    expect(css).toContain('.bento-display-subtitle { display: block; font-size: clamp(20px, 2.2vw, 34px)');
  });
});
