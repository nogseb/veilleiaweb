import { Header, Footer } from "@/components/Layout";
import EditorialBackground from "@/components/EditorialBackground";
import { allArchives } from "@/data/archives";
import { useFirstPartyAnalytics } from "@/hooks/useFirstPartyAnalytics";
import { compareEditions, editionKey, editionPath } from "../../../shared/editionIdentity";

// Extraire tous les domaines uniques à travers toutes les semaines
const allDomainCodes = Array.from(
  new Set(allArchives.flatMap((a) => a.domaines.map((d) => d.code)))
);

// Semaines triées par ordre chronologique (croissant)
const weeks = [...allArchives].sort(compareEditions);
const recentWeek = weeks.at(-1);
const previousWeek = weeks.at(-2);
const recentKey = recentWeek ? editionKey(recentWeek) : "";
const previousKey = previousWeek ? editionKey(previousWeek) : "";
const recentPairLabel = previousWeek && recentWeek
  ? `S${previousWeek.week} ${previousWeek.year} → S${recentWeek.week} ${recentWeek.year}`
  : "";

// Construire la matrice domaine × semaine
interface CellData {
  badge: string | null;
  titre: string;
}

const matrix: Record<string, Record<string, CellData>> = {};
allDomainCodes.forEach((code) => {
  matrix[code] = {};
  weeks.forEach((w) => {
    const domaine = w.domaines.find((d) => d.code === code);
    if (domaine) {
      matrix[code][editionKey(w)] = { badge: domaine.badge, titre: domaine.titre };
    } else {
      matrix[code][editionKey(w)] = { badge: null, titre: "" };
    }
  });
});

// Niveaux de criticité ordonnés (pour détecter les changements)
const badgeLevel: Record<string, number> = {
  CRITIQUE: 3,
  IMPORTANT: 2,
  "À SURVEILLER": 1,
};

function getBadgeColor(badge: string | null): string {
  if (!badge) return "bg-[#F5F4F0] dark:bg-[#2A2A2D]";
  switch (badge) {
    case "CRITIQUE":
      return "bg-[#FF3E52]";
    case "IMPORTANT":
      return "bg-[#17191C] dark:bg-[#F5F4F0]";
    case "À SURVEILLER":
      return "bg-[#F5F4F0] dark:bg-[#333] border border-[#17191C] dark:border-[#888]";
    default:
      return "bg-[#F5F4F0] dark:bg-[#2A2A2D]";
  }
}

function getBadgeTextColor(badge: string | null): string {
  if (!badge) return "text-[#5B616A] dark:text-[#BBC2CB]";
  switch (badge) {
    case "CRITIQUE":
      return "text-white";
    case "IMPORTANT":
      return "text-white dark:text-[#17191C]";
    case "À SURVEILLER":
      return "text-[#17191C] dark:text-[#F5F4F0]";
    default:
      return "text-[#5B616A] dark:text-[#BBC2CB]";
  }
}

function getEvolutionIndicator(
  code: string,
  weekIndex: number
): { direction: "up" | "down" | "stable" | "new"; color: string } | null {
  if (weekIndex === 0) return null;
  const currentWeek = editionKey(weeks[weekIndex]);
  const prevWeek = editionKey(weeks[weekIndex - 1]);
  const current = matrix[code][currentWeek]?.badge;
  const prev = matrix[code][prevWeek]?.badge;

  if (!prev && current) return { direction: "new", color: "text-[#FF3E52]" };
  if (!current) return null;
  if (!prev) return null;

  const currentLevel = badgeLevel[current] || 0;
  const prevLevel = badgeLevel[prev] || 0;

  if (currentLevel > prevLevel)
    return { direction: "up", color: "text-[#FF3E52]" };
  if (currentLevel < prevLevel)
    return { direction: "down", color: "text-green-600 dark:text-green-400" };
  return { direction: "stable", color: "text-[#5B616A] dark:text-[#BBC2CB]" };
}

export default function Timeline() {
  useFirstPartyAnalytics({ route: "timeline" });

  return (
    <div className="viw-editorial-page bento-page bento-support-page min-h-screen bg-[#F5F4F0] dark:bg-[#101419] transition-colors duration-200">
      <Header activePage="timeline" />
      <EditorialBackground />
      <main id="main-content" className="pt-14">
        <div className="container py-16">
          {/* Titre */}
          <div className="mb-4">
            <span className="text-xs tracking-[0.2em] uppercase text-[#FF3E52]">
              — ÉVOLUTION PAR DOMAINE
            </span>
          </div>
          <h1 className="text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] uppercase text-[#17191C] dark:text-[#F5F4F0] mb-4">
            TIMELINE
          </h1>
          <p className="text-sm text-[#5B616A] dark:text-[#BBC2CB] max-w-xl mb-12">
            Visualisation de l'évolution du niveau de criticité de chaque domaine à travers les éditions hebdomadaires.
          </p>

          {/* Légende */}
          <div className="flex flex-wrap gap-6 mb-10 pb-8 border-b border-[#E5E2DC] dark:border-[#333]">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#FF3E52]" />
              <span className="text-[10px] tracking-[0.15em] uppercase text-[#17191C] dark:text-[#F5F4F0]">
                CRITIQUE
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#17191C] dark:bg-[#F5F4F0]" />
              <span className="text-[10px] tracking-[0.15em] uppercase text-[#17191C] dark:text-[#F5F4F0]">
                IMPORTANT
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#F5F4F0] dark:bg-[#333] border border-[#17191C] dark:border-[#888]" />
              <span className="text-[10px] tracking-[0.15em] uppercase text-[#17191C] dark:text-[#F5F4F0]">
                À SURVEILLER
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#F5F4F0] dark:bg-[#2A2A2D] border border-dashed border-[#5B616A]" />
              <span className="text-[10px] tracking-[0.15em] uppercase text-[#17191C] dark:text-[#F5F4F0]">
                NON COUVERT
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#FF3E52] text-sm">▲</span>
              <span className="text-[10px] tracking-[0.15em] uppercase text-[#17191C] dark:text-[#F5F4F0]">
                CRITICITÉ EN HAUSSE
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-600 dark:text-green-400 text-sm">▼</span>
              <span className="text-[10px] tracking-[0.15em] uppercase text-[#17191C] dark:text-[#F5F4F0]">
                CRITICITÉ EN BAISSE
              </span>
            </div>
          </div>

          {/* Tableau timeline */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="text-left text-[10px] tracking-[0.15em] uppercase text-[#5B616A] dark:text-[#BBC2CB] pb-4 pr-6 w-40 min-w-[140px]">
                    DOMAINE
                  </th>
                  {weeks.map((w) => (
                    <th
                      key={editionKey(w)}
                      className="text-center text-[10px] tracking-[0.15em] uppercase text-[#5B616A] dark:text-[#BBC2CB] pb-4 px-2 min-w-[120px]"
                    >
                      <a
                        href={editionPath(w)}
                        className="hover:text-[#FF3E52] transition-colors duration-150"
                      >
                        S{w.week} · {w.year}
                      </a>
                      <br />
                      <span className="text-[9px] text-[#5B616A] dark:text-[#BBC2CB] normal-case">
                        {w.date}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {allDomainCodes.map((code) => (
                  <tr
                    key={code}
                    className="border-t border-[#E5E2DC] dark:border-[#333]"
                  >
                    <td className="py-4 pr-6">
                      <span className="text-xs tracking-[0.1em] uppercase text-[#17191C] dark:text-[#F5F4F0]">
                        {code}
                      </span>
                    </td>
                    {weeks.map((w, weekIdx) => {
                      const cell = matrix[code][editionKey(w)];
                      const evolution = getEvolutionIndicator(code, weekIdx);
                      return (
                        <td key={editionKey(w)} className="py-4 px-2">
                          <div className="flex flex-col items-center gap-1">
                            <div className="flex items-center gap-1">
                              {evolution && evolution.direction === "up" && (
                                <span className={`text-xs ${evolution.color}`}>
                                  ▲
                                </span>
                              )}
                              {evolution && evolution.direction === "down" && (
                                <span className={`text-xs ${evolution.color}`}>
                                  ▼
                                </span>
                              )}
                              {evolution && evolution.direction === "new" && (
                                <span className={`text-[9px] ${evolution.color}`}>
                                  NEW
                                </span>
                              )}
                              <div
                                className={`px-2 py-1 text-[9px] tracking-[0.1em] uppercase text-center ${getBadgeColor(
                                  cell?.badge || null
                                )} ${getBadgeTextColor(cell?.badge || null)} ${
                                  !cell?.badge
                                    ? "border border-dashed border-[#5B616A]"
                                    : ""
                                }`}
                              >
                                {cell?.badge || "—"}
                              </div>
                            </div>
                            {cell?.titre && (
                              <span className="text-[8px] text-[#5B616A] dark:text-[#BBC2CB] text-center leading-tight max-w-[110px] line-clamp-2">
                                {cell.titre}
                              </span>
                            )}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Résumé des mouvements */}
          <div className="mt-16 pt-8 border-t border-[#E5E2DC] dark:border-[#333]">
            <h2 className="text-[clamp(1.2rem,2.5vw,1.8rem)] leading-[0.95] uppercase text-[#17191C] dark:text-[#F5F4F0] mb-6">
              MOUVEMENTS RÉCENTS
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Hausse */}
              <div className="border border-[#E5E2DC] dark:border-[#333] p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[#FF3E52] text-lg">▲</span>
                  <span className="text-[10px] tracking-[0.15em] uppercase text-[#17191C] dark:text-[#F5F4F0]">
                    EN HAUSSE ({recentPairLabel})
                  </span>
                </div>
                <div className="space-y-2">
                  {allDomainCodes
                    .filter((code) => {
                      const currentBadge = matrix[code][recentKey]?.badge;
                      const previousBadge = matrix[code][previousKey]?.badge;
                      if (!currentBadge) return false;
                      if (!previousBadge) return true; // nouveau
                      return (badgeLevel[currentBadge] || 0) > (badgeLevel[previousBadge] || 0);
                    })
                    .map((code) => (
                      <div key={code} className="flex items-center justify-between">
                        <span className="text-xs text-[#17191C] dark:text-[#F5F4F0]">
                          {code}
                        </span>
                        <span className="text-[9px] text-[#5B616A] dark:text-[#BBC2CB]">
                          {matrix[code][previousKey]?.badge || "—"} → {matrix[code][recentKey]?.badge}
                        </span>
                      </div>
                    ))}
                  {allDomainCodes.filter((code) => {
                    const currentBadge = matrix[code][recentKey]?.badge;
                    const previousBadge = matrix[code][previousKey]?.badge;
                    if (!currentBadge) return false;
                    if (!previousBadge) return true;
                    return (badgeLevel[currentBadge] || 0) > (badgeLevel[previousBadge] || 0);
                  }).length === 0 && (
                    <span className="text-xs text-[#5B616A] dark:text-[#BBC2CB]">Aucun mouvement</span>
                  )}
                </div>
              </div>

              {/* Stable */}
              <div className="border border-[#E5E2DC] dark:border-[#333] p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[#5B616A] dark:text-[#BBC2CB] text-lg">●</span>
                  <span className="text-[10px] tracking-[0.15em] uppercase text-[#17191C] dark:text-[#F5F4F0]">
                    STABLE ({recentPairLabel})
                  </span>
                </div>
                <div className="space-y-2">
                  {allDomainCodes
                    .filter((code) => {
                      const currentBadge = matrix[code][recentKey]?.badge;
                      const previousBadge = matrix[code][previousKey]?.badge;
                      if (!currentBadge || !previousBadge) return false;
                      return (badgeLevel[currentBadge] || 0) === (badgeLevel[previousBadge] || 0);
                    })
                    .map((code) => (
                      <div key={code} className="flex items-center justify-between">
                        <span className="text-xs text-[#17191C] dark:text-[#F5F4F0]">
                          {code}
                        </span>
                        <span className="text-[9px] text-[#5B616A] dark:text-[#BBC2CB]">
                          {matrix[code][recentKey]?.badge}
                        </span>
                      </div>
                    ))}
                </div>
              </div>

              {/* Baisse */}
              <div className="border border-[#E5E2DC] dark:border-[#333] p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-green-600 dark:text-green-400 text-lg">▼</span>
                  <span className="text-[10px] tracking-[0.15em] uppercase text-[#17191C] dark:text-[#F5F4F0]">
                    EN BAISSE ({recentPairLabel})
                  </span>
                </div>
                <div className="space-y-2">
                  {allDomainCodes
                    .filter((code) => {
                      const currentBadge = matrix[code][recentKey]?.badge;
                      const previousBadge = matrix[code][previousKey]?.badge;
                      if (!currentBadge || !previousBadge) return false;
                      return (badgeLevel[currentBadge] || 0) < (badgeLevel[previousBadge] || 0);
                    })
                    .map((code) => (
                      <div key={code} className="flex items-center justify-between">
                        <span className="text-xs text-[#17191C] dark:text-[#F5F4F0]">
                          {code}
                        </span>
                        <span className="text-[9px] text-[#5B616A] dark:text-[#BBC2CB]">
                          {matrix[code][previousKey]?.badge} → {matrix[code][recentKey]?.badge}
                        </span>
                      </div>
                    ))}
                  {allDomainCodes.filter((code) => {
                    const currentBadge = matrix[code][recentKey]?.badge;
                    const previousBadge = matrix[code][previousKey]?.badge;
                    if (!currentBadge || !previousBadge) return false;
                    return (badgeLevel[currentBadge] || 0) < (badgeLevel[previousBadge] || 0);
                  }).length === 0 && (
                    <span className="text-xs text-[#5B616A] dark:text-[#BBC2CB]">Aucun mouvement</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
