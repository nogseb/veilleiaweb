import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import Timeline from "./Timeline";
vi.mock("@/hooks/useFirstPartyAnalytics", () => ({ useFirstPartyAnalytics: () => ({ track: vi.fn() }) }));
vi.mock("@/contexts/ThemeContext", () => ({ useTheme: () => ({ theme: "light", toggleTheme: vi.fn() }) }));

describe("Timeline — vue bento", () => {
  const html = () => renderToStaticMarkup(createElement(Timeline));
  it("affiche S42–S49 par défaut et laisse tout l’historique accessible", () => {
    const page = html();
    expect(page).toContain('href="/2026/42"');
    expect(page).toContain('href="/2026/49"');
    expect(page).not.toContain('href="/2026/10"');
    expect(page).toContain("Toutes les éditions");
    expect(page).toContain("39");
  });
  it("expose une région défilable au clavier et des en-têtes de ligne/colonne", () => {
    const page = html();
    expect(page).toContain('tabindex="0" role="region"');
    expect(page).toContain('scope="col"');
    expect(page).toContain('scope="row"');
    expect(page).toContain("<caption");
    expect(page).toContain("Non couvert");
  });
  it("explique les comparaisons et ne présente pas la reprise comme une aggravation", () => {
    const page = html();
    expect(page).toContain("même hors de la vue affichée");
    expect(page).toContain("elles ne démontrent pas");
    expect(page).toContain("Mouvements récents");
  });
});
