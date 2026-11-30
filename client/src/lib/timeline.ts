import { allArchives } from "@/data/archives";
import { compareEditions, editionKey } from "../../../shared/editionIdentity";

export const timelineWeeks = [...allArchives].sort(compareEditions);
export const timelineDomains = Array.from(new Set(allArchives.flatMap(edition => edition.domaines.map(domain => domain.code))));
export const badgeLevel: Record<string, number> = { CRITIQUE: 3, IMPORTANT: 2, "À SURVEILLER": 1 };
export type Evolution = "up" | "down" | "stable" | "new";
export interface TimelineCell { badge: string | null; titre: string }
export const timelineMatrix: Record<string, Record<string, TimelineCell>> = Object.fromEntries(timelineDomains.map(code => [code, Object.fromEntries(timelineWeeks.map(week => {
  const domain = week.domaines.find(item => item.code === code);
  return [editionKey(week), { badge: domain?.badge || null, titre: domain?.titre || "" }];
}))]));

export function badgeEvolution(current: string | null, previous: string | null): Evolution | null {
  if (!current) return null;
  if (!previous) return "new";
  const difference = (badgeLevel[current] || 0) - (badgeLevel[previous] || 0);
  return difference > 0 ? "up" : difference < 0 ? "down" : "stable";
}
export function evolutionFor(code: string, weekIndex: number): Evolution | null {
  if (weekIndex <= 0) return null;
  return badgeEvolution(timelineMatrix[code][editionKey(timelineWeeks[weekIndex])]?.badge || null, timelineMatrix[code][editionKey(timelineWeeks[weekIndex - 1])]?.badge || null);
}
// Pages comptées depuis la fin : la première vue contient toujours les éditions récentes.
export function timelineWindow(total: number, size: number, page: number) {
  const count = Math.max(1, Math.ceil(total / Math.max(1, size)));
  const currentPage = Math.min(count - 1, Math.max(0, page));
  const end = Math.max(0, total - currentPage * Math.max(1, size));
  return { start: Math.max(0, end - Math.max(1, size)), end, page: currentPage, count };
}
