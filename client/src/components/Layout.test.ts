import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { FamilyNavigation, Header, Footer } from "./Layout";
vi.mock("@/contexts/ThemeContext", () => ({ useTheme: () => ({ theme: "light", toggleTheme: vi.fn() }) }));
const render = (component: Parameters<typeof createElement>[0], props = {}) => renderToStaticMarkup(createElement(component, props));

describe("Header — menu et famille des veilles", () => {
  it("garde les quatre entrées et retire Domaines et Sources", () => {
    const html = render(Header);
    for (const label of ["La veille", "Archives", "Timeline", "Méthode"]) expect(html).toContain(label);
    for (const label of ["Domaines", "Sources", "/#analyses", "/#sources"]) expect(html).not.toContain(label);
  });
  it("déclenche la bande par un bouton accessible, fermé par défaut", () => {
    const html = render(Header);
    expect(html).toMatch(/<button[^>]*aria-expanded="false"[^>]*aria-controls="bento-header-family"/);
    expect(html).toMatch(/id="bento-header-family"[^>]*hidden=""/);
    expect(html).not.toContain('href="#nos-veilles"');
  });
  it("partage exactement les cinq liens du footer et leurs attributs externes", () => {
    const family = render(FamilyNavigation);
    expect(family.match(/<a /g) || []).toHaveLength(5);
    expect(family.match(/target="_blank"/g) || []).toHaveLength(4);
    expect(family.match(/rel="noopener noreferrer"/g) || []).toHaveLength(4);
    for (const html of [render(Header), render(Footer)]) expect(html).toContain(family);
    for (const href of ["https://nogues.app/veille-cm/", "https://nogues.app/veille-esr/", "/", "https://nogues.app/robotique/", "https://nogues.app/presidentielle/"]) expect(family).toContain(`href="${href}"`);
  });
  it("ne masque plus Timeline/Méthode et réserve le bouton de famille sur mobile", () => {
    const css = readFileSync(new URL("../styles/bento-design.css", import.meta.url), "utf8");
    expect(css).not.toContain("a:nth-last-child(-n+2)");
    expect(css).toContain(".bento-family-button:not(.bento-family-trigger)");
    expect(css).toContain('.bento-header-family[hidden] { display: none; }');
  });
  it("limite le fondu/glissement de 200 ms à la bande du header ouverte par pointeur", () => {
    const css = readFileSync(new URL("../styles/bento-design.css", import.meta.url), "utf8");
    expect(css).toMatch(/@media \(prefers-reduced-motion: no-preference\)[\s\S]*\.bento-header-family\[data-motion="pointer"\]:not\(\[hidden\]\) \{ animation: bento-family-in 200ms/);
    expect(css).toContain('@keyframes bento-family-in { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }');
    expect(css).not.toMatch(/bento-family-in[^;]*infinite/);
  });
  it("prévoit une ouverture immédiate au clavier et avec réduction des mouvements", () => {
    const html = render(Header);
    expect(html).toMatch(/id="bento-header-family"[^>]*data-motion="keyboard"[^>]*hidden=""/);
    const css = readFileSync(new URL("../styles/bento-design.css", import.meta.url), "utf8");
    expect(css).toContain('@media (prefers-reduced-motion: reduce) { .bento-modal-content, .bento-header-family { animation: none; } }');
  });
});
