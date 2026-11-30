import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Header, Footer } from "@/components/Layout";
import EditorialBackground from "@/components/EditorialBackground";
import { useFirstPartyAnalytics } from "@/hooks/useFirstPartyAnalytics";
import { displayTitle } from "@/lib/editionPresentation";
import { timelineWeeks as weeks, timelineDomains as domains, timelineMatrix as matrix, evolutionFor, timelineWindow, type Evolution } from "@/lib/timeline";
import { editionKey, editionPath } from "../../../shared/editionIdentity";
import "@/styles/timeline-bento.css";

const badgeClass: Record<string, string> = { CRITIQUE: "critical", IMPORTANT: "important", "À SURVEILLER": "watch" };
const evolutionLabels: Record<Evolution, string> = { up: "Criticité en hausse", down: "Criticité en baisse", stable: "Criticité stable", new: "Couvert dans cette édition, absent de la précédente" };
const latest = weeks.at(-1);
const previous = weeks.at(-2);
const recentIndex = weeks.length - 1;
const recentPair = previous && latest ? `S${previous.week} ${previous.year} → S${latest.week} ${latest.year}` : "";

export default function Timeline() {
  useFirstPartyAnalytics({ route: "timeline" });
  const [viewSize, setViewSize] = useState("8");
  const [page, setPage] = useState(0);
  const scroll = useRef<HTMLDivElement>(null);
  const range = timelineWindow(weeks.length, viewSize === "all" ? weeks.length : Number(viewSize), page);
  const visibleWeeks = weeks.slice(range.start, range.end);
  const first = visibleWeeks[0], last = visibleWeeks.at(-1);
  const period = first && last ? `S${first.week} ${first.year} → S${last.week} ${last.year}` : "Aucune édition";
  useEffect(() => {
    // Défilement local immédiat, sans animation : garder la fin de période visible sur mobile.
    if (scroll.current) { scroll.current.scrollLeft = scroll.current.scrollWidth; scroll.current.scrollTop = 0; }
  }, [range.start, range.end]);
  const movements = [
    { key: "up", title: "En hausse ou de nouveau couvert", symbol: "▲", codes: domains.filter(code => ["up", "new"].includes(evolutionFor(code, recentIndex) || "")) },
    { key: "stable", title: "Criticité stable", symbol: "—", codes: domains.filter(code => evolutionFor(code, recentIndex) === "stable") },
    { key: "down", title: "Criticité en baisse", symbol: "▼", codes: domains.filter(code => evolutionFor(code, recentIndex) === "down") },
  ];
  return <div className="viw-editorial-page bento-page min-h-screen">
    <Header activePage="timeline" />
    <EditorialBackground />
    <main id="main-content" className="container bento-main bento-timeline">
      <div className="bento-index-hero bento-timeline-hero"><div><p className="bento-eyebrow">Évolution par domaine</p><h1>Timeline</h1><p className="bento-small">Suivre la criticité au fil des éditions, repérer les évolutions et retrouver les analyses.</p></div><div className="bento-timeline-total"><strong>{weeks.length}</strong><span>éditions disponibles</span><a href="/archives">Voir les archives ↗</a></div></div>
      <section className="bento-panel bento-timeline-panel" aria-labelledby="timeline-matrix-title">
        <div className="bento-timeline-toolbar"><div><p className="bento-eyebrow">Lecture chronologique</p><h2 id="timeline-matrix-title">Criticité au fil des éditions</h2><p className="bento-small" aria-live="polite">{period} · {visibleWeeks.length} éditions affichées</p></div><div className="bento-timeline-controls"><label>Éditions par vue<select value={viewSize} onChange={event => { setViewSize(event.target.value); setPage(0); }}><option value="8">8 éditions</option><option value="16">16 éditions</option><option value="all">Toutes les éditions</option></select></label><div className="bento-timeline-paging"><button className="bento-icon-button" aria-label="Éditions précédentes" disabled={range.page >= range.count - 1} onClick={() => setPage(range.page + 1)}><ChevronLeft size={18} /></button><button className="bento-icon-button" aria-label="Éditions suivantes" disabled={range.page === 0} onClick={() => setPage(range.page - 1)}><ChevronRight size={18} /></button><button className="bento-timeline-latest" disabled={range.page === 0} onClick={() => setPage(0)}>Les plus récentes</button></div></div></div>
        <div className="bento-timeline-legend" aria-label="Légende de la timeline"><span className="bento-badge bento-badge--critical">Critique</span><span className="bento-badge bento-badge--important">Important</span><span className="bento-badge bento-badge--watch">À surveiller</span><span className="bento-timeline-uncovered">— Non couvert</span><span><i className="bento-evolution-up" aria-hidden="true">▲</i> Criticité en hausse</span><span><i className="bento-evolution-down" aria-hidden="true">▼</i> Criticité en baisse</span></div>
        <p className="bento-timeline-hint" id="timeline-scroll-help">Défilez dans le tableau pour parcourir la période. Les domaines restent visibles ; cliquez sur une cellule pour lire l’édition.</p>
        <div ref={scroll} className="bento-timeline-scroll" tabIndex={0} role="region" aria-label="Tableau de criticité par domaine et édition" aria-describedby="timeline-scroll-help">
          <table className="bento-timeline-table"><caption className="sr-only">Évolution de la criticité par domaine, {period}</caption><thead><tr><th scope="col">Domaine</th>{visibleWeeks.map(week => <th scope="col" key={editionKey(week)} data-latest={editionKey(week) === (latest ? editionKey(latest) : "")}><a href={editionPath(week)}>S{week.week} · {week.year}<small>{week.date}</small></a></th>)}</tr></thead><tbody>{domains.map(code => <tr key={code}><th scope="row">{code}</th>{visibleWeeks.map((week, index) => {
            const cell = matrix[code][editionKey(week)];
            const evolution = evolutionFor(code, range.start + index);
            return <td key={editionKey(week)}>{cell.badge ? <a className="bento-timeline-cell" href={editionPath(week)} title={cell.titre} aria-label={`${code}, S${week.week} ${week.year} : ${cell.badge}. ${cell.titre}${evolution ? `. ${evolutionLabels[evolution]}` : ""}`}><span className="bento-timeline-cell-status">{evolution && evolution !== "stable" && <span className={`bento-evolution-${evolution}`} title={evolutionLabels[evolution]} aria-hidden="true">{evolution === "up" ? "▲" : evolution === "down" ? "▼" : "+"}</span>}<span className={`bento-badge bento-badge--${badgeClass[cell.badge] || "watch"}`}>{cell.badge}</span></span><span className="bento-timeline-cell-title">{displayTitle(cell.titre)}</span></a> : <span className="bento-timeline-empty" aria-label="Non couvert">—</span>}</td>;
          })}</tr>)}</tbody></table>
        </div>
        <p className="bento-timeline-note">Les évolutions comparent chaque édition à la précédente, même hors de la vue affichée. « + » indique un domaine couvert après une absence. « Non couvert » n’est pas un niveau de criticité.</p>
      </section>
      <section className="bento-timeline-movements" aria-labelledby="timeline-movements-title"><div className="bento-section-heading"><div><p className="bento-eyebrow">Les deux dernières éditions</p><h2 id="timeline-movements-title">Mouvements récents</h2></div><span className="bento-small">{recentPair}</span></div><div className="bento-timeline-movement-grid">{movements.map(group => <article className="bento-panel" key={group.key}><p className="bento-eyebrow"><span className={`bento-evolution-${group.key}`} aria-hidden="true">{group.symbol}</span> {group.title}</p><strong className="bento-timeline-movement-count">{group.codes.length}</strong><ul>{group.codes.map(code => <li key={code}><span>{code}</span><small>{group.key === "stable" ? matrix[code][editionKey(latest!)]?.badge : `${matrix[code][editionKey(previous!)]?.badge || "Non couvert"} → ${matrix[code][editionKey(latest!)]?.badge}`}</small></li>)}</ul>{group.codes.length === 0 && <p className="bento-small">Aucun mouvement</p>}</article>)}</div><p className="bento-timeline-note">La première carte inclut les reprises de couverture : elles ne démontrent pas, à elles seules, une aggravation de la criticité.</p></section>
    </main><Footer />
  </div>;
}
