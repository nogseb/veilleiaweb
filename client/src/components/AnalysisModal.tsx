import React, { useEffect, useRef, useState } from "react";
import type { useFirstPartyAnalytics } from "@/hooks/useFirstPartyAnalytics";
import { trackGa4Engagement } from "@/lib/ga4";
import { displayTitle } from "@/lib/editionPresentation";

export type AnalysisContent = {
  id: number; code: string; titre: string; badge: string; previousBadge: string | null;
  description: string; category: string; editorialStatus?: string;
  sources: Array<{ nom: string; url: string; date?: string }>;
  details: string[]; longDescription?: string;
};
export function analysisLabel(content: AnalysisContent) {
  if (content.category === "BONUS") return "BONUS #10 — HORS DOMAINES";
  return content.category === "MESURE" && content.id === 9 ? `TRANSVERSAL — ${content.code}` : `${String(content.id).padStart(2, "0")} — ${content.code}`;
}
type Props = { content: AnalysisContent; week: number; route: "home" | "archives"; onClose: () => void; onTrack: ReturnType<typeof useFirstPartyAnalytics>["track"] };
export default function AnalysisModal({ content, week, route, onClose, onTrack }: Props) {
  const [isFlipped, setIsFlipped] = useState(false);
  const dialog = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const changed = content.previousBadge !== null && content.previousBadge !== content.badge;
  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.querySelector<HTMLButtonElement>("button")?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeRef.current();
      if (event.key !== "Tab") return;
      const nodes = Array.from(dialog.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex="0"]') || []);
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener("keydown", handleKey);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener("keydown", handleKey); trigger?.focus(); };
  }, []);
  return (
    <div className="bento-modal-backdrop" onClick={onClose}>
      <div className={`bento-modal ${isFlipped ? "bento-modal--analysis" : ""}`} ref={dialog} role="dialog" aria-modal="true" aria-label={content.titre} onClick={event => event.stopPropagation()}>
        <div className="bento-modal-toolbar"><span className="bento-eyebrow">{isFlipped ? "ANALYSE COMPLÈTE" : "Lecture rapide"}</span><div>
          {content.longDescription && <button title={isFlipped ? "Retour à la synthèse" : "Voir l’analyse complète"} onClick={() => { if (!isFlipped) onTrack({ name: "domain_analysis_flip", domainCode: content.code }); setIsFlipped(!isFlipped); }}>{isFlipped ? "← RETOUR" : "ANALYSE ↔"}</button>}
          <button onClick={onClose} title="Fermer la modale">FERMER</button>
        </div></div>
        <div className="bento-modal-content" key={isFlipped ? "analysis" : "summary"}>
          <p className="bento-eyebrow">{analysisLabel(content)}</p>
          <div className="bento-modal-status"><span className={`bento-badge bento-badge--${content.badge === "IMPORTANT" ? "important" : content.badge === "CRITIQUE" ? "critical" : content.badge === "BONUS" ? "bonus" : "watch"}`}>{content.badge}</span>{content.editorialStatus && <span>{displayTitle(content.editorialStatus)}</span>}</div>
          {changed && <p className="bento-small">Évolution : {content.previousBadge} → {content.badge}</p>}
          <h2>{displayTitle(content.titre)}</h2>
          {isFlipped ? <p className="bento-analysis-copy">{content.longDescription}</p> : <><p>{content.description}</p><h3 className="bento-eyebrow">POINTS CLÉS</h3><ul className="bento-keypoints">{content.details.map((detail, index) => <li key={index}>{detail}</li>)}</ul></>}
          <h3 className="bento-eyebrow">SOURCES</h3>
          <ul className="bento-modal-sources">{content.sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" onClick={() => { onTrack({ name: "source_click", domainCode: content.code, sourcePublisher: source.nom }); trackGa4Engagement("source_lue", { domainCode: content.code, sourcePublisher: source.nom, week, route }); }}>{source.nom} <span aria-hidden="true">↗</span></a>{source.date && <span>{source.date}</span>}</li>)}</ul>
        </div>
      </div>
    </div>
  );
}
