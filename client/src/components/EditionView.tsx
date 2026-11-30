import React, { useState } from "react";
import type { ArchiveEdition } from "@/data/archives";
import AnalysisModal, { analysisLabel, type AnalysisContent } from "./AnalysisModal";
import { useFirstPartyAnalytics } from "@/hooks/useFirstPartyAnalytics";
import { trackGa4Engagement } from "@/lib/ga4";
import { activateCardOnKey } from "@/lib/cardInteraction";
import { presentationFor, displayTitle, editionSources } from "@/lib/editionPresentation";

export function PriorityBadge({ type }: { type: string }) {
  return <span className={`bento-badge bento-badge--${type === "CRITIQUE" ? "critical" : type === "IMPORTANT" ? "important" : type === "BONUS" ? "bonus" : "watch"}`}>{type}</span>;
}

export default function EditionView({ edition, route }: { edition: ArchiveEdition; route: "home" | "archives" }) {
  const [filter, setFilter] = useState("TOUS");
  const [selection, setSelection] = useState<AnalysisContent | null>(null);
  const { track } = useFirstPartyAnalytics({ route, week: edition.week, trackEdition: true });
  const presentation = presentationFor(edition);
  const analyses = [...edition.domaines, ...(edition.measurement ? [edition.measurement] : [])];
  const categories = ["TOUS", ...Array.from(new Set(analyses.map(d => d.category)))];
  const visible = filter === "TOUS" ? analyses : analyses.filter(d => d.category === filter);
  const sources = editionSources(edition);
  const signalSource = edition.statDominante.source;
  const signalDomain = signalSource && analyses.find(d => d.sources.some(s => s.url === signalSource.url));
  const bonus = edition.bonus;
  const openAnalysis = (content: AnalysisContent) => {
    track({ name: "domain_open", domainCode: content.code });
    trackGa4Engagement("analyse_ouverte", { domainCode: content.code, week: edition.week, route });
    setSelection(content);
  };
  const openBonus = () => {
    if (!bonus) return;
    openAnalysis({ id: 10, code: "BONUS", category: "BONUS", titre: bonus.titre, badge: "BONUS", previousBadge: null, description: bonus.description, details: [bonus.statLabel + " : " + bonus.chiffre, ...bonus.details, bonus.perspective], longDescription: bonus.longDescription, sources: [bonus.source] });
  };
  return (
    <>
      <section className="bento-opening" aria-label="Vue d’ensemble de l’édition">
        <div className="bento-panel bento-intro">
          <p className="bento-eyebrow"><span className="bento-dot" /> S{edition.week} · {edition.date}</p>
          <h1 className="bento-display"><span className="bento-display-main">IA & WEB</span>{" "}<span className="bento-display-subtitle">VEILLE STRATÉGIQUE</span></h1>
          <p className="bento-tagline">Comprendre ce qui change.<br className="bento-mobile-break" /> Décider de ce qu’il faut vérifier.</p>
          <div className="bento-counters">
            <a href="#analyses"><strong>{edition.domainsCount}</strong><span>domaines{edition.domainsTotal ? ` sur ${edition.domainsTotal}` : " analysés"}</span></a>
            <a href="#sources"><strong>{edition.sourcesCount}</strong><span>sources citées</span></a>
            <a href="#actions"><strong>{edition.actionsCount}</strong><span>actions proposées</span></a>
          </div>
        </div>
        <div className="bento-panel bento-ink bento-signal">
          <p className="bento-eyebrow">Le signal à retenir</p>
          <div className="bento-stat">{edition.statDominante.chiffre}</div>
          <h2>{displayTitle(edition.signalMajeur)}</h2>
          <p className="bento-signal-limit">{presentation.signalNote || edition.statDominante.description}</p>
          {signalSource && <p className="bento-source-line">{signalSource.nom.split(" — ")[0]} · {signalSource.date}</p>}
          {signalDomain ? <button className="bento-primary" onClick={() => openAnalysis(signalDomain)}>Lire l’analyse <span aria-hidden="true">↗</span></button> : <a className="bento-primary" href="#synthese">Lire la synthèse <span aria-hidden="true">↗</span></a>}
          {presentation.signalNote && <details className="bento-signal-details"><summary>Périmètre et méthode du chiffre</summary><p>{edition.statDominante.description}</p></details>}
        </div>
      </section>

      <section className="bento-briefing" aria-label="Lecture rapide">
        <div className="bento-panel bento-essential">
          <h2>L’essentiel en 30 secondes</h2>
          <ol>{presentation.essential.map((item, index) => <li key={item}><span>{index + 1}</span><p>{item}</p></li>)}</ol>
        </div>
        <div className="bento-panel bento-tint bento-implications">
          <p className="bento-eyebrow">Ce que cela change pour une école</p>
          <h2>{presentation.implication}</h2>
          <p>{presentation.reserve}</p>
        </div>
      </section>

      <section className="bento-panorama" id="analyses">
        <div className="bento-panel bento-domain-panel">
          <div className="bento-section-heading"><div><p className="bento-eyebrow">Panorama de l’édition</p><h2>Analyses par domaine</h2></div><span className="bento-count">{edition.domainsCount}{edition.domainsTotal ? ` / ${edition.domainsTotal}` : ""}</span></div>
          <div className="bento-filters" aria-label="Filtrer les analyses">{categories.map(category => <button key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category === "TOUS" ? "Tous" : category}</button>)}</div>
          <div className="bento-domain-grid">
            {visible.map(domain => <article key={domain.id} className="viw-interactive-card bento-domain-card" role="button" tabIndex={0} aria-haspopup="dialog" aria-label={`Ouvrir l’analyse : ${domain.titre}`} onKeyDown={activateCardOnKey} onClick={() => openAnalysis(domain)}>
              <p className="bento-domain-name">{domain.domainName ? `${String(domain.id).padStart(2, "0")} · ${domain.domainName}` : analysisLabel(domain)}</p>
              <PriorityBadge type={domain.badge} />
              {domain.editorialStatus && <p className="bento-status"><span />{displayTitle(domain.editorialStatus)}</p>}
              <h3>{presentation.domainSummaries?.[domain.id]?.title || displayTitle(domain.titre)}</h3>
              <p className="bento-domain-excerpt">{presentation.domainSummaries?.[domain.id]?.excerpt || domain.description}</p>
              {domain.sources[0] && <p className="bento-card-source">{domain.sources[0].nom.split(" — ")[0]} {domain.sources[0].date && `· ${domain.sources[0].date}`}</p>}
              <span className="viw-card-cta" aria-hidden="true">Lire l’analyse <span className="viw-card-arrow">↗</span></span>
            </article>)}
          </div>
          <p className="bento-panorama-note">Priorité et temporalité sont distinctes. Le Bonus reste hors des domaines.</p>
        </div>
        <aside className="bento-side">
          <div className="bento-panel bento-milestones"><h2>Prochains jalons</h2><p className="bento-small">Propositions éditoriales, pas un calendrier engagé.</p>
            {edition.actions.filter(action => action.echeance).slice(0, 3).map(action => <a href={`#action-${action.id}`} key={action.id}><span className="bento-dot" /><div><strong>{action.echeance}</strong><span>{action.responsable}</span></div><span aria-hidden="true">↗</span></a>)}
            <a className="bento-text-link" href="#actions">Voir toutes les actions →</a>
          </div>
          {bonus && <article className="bento-panel bento-ink bento-bonus viw-interactive-card viw-card--bonus" role="button" tabIndex={0} aria-haspopup="dialog" aria-label={`Ouvrir le bonus : ${bonus.titre}`} onKeyDown={activateCardOnKey} onClick={openBonus}>
            <div className="bento-bonus-content"><p className="bento-eyebrow">Bonus #10 · Hors domaines</p><h2>{displayTitle(bonus.titre)}</h2><p>{presentation.bonusNote || bonus.perspective}</p><span className="viw-card-cta" aria-hidden="true">Explorer le bonus <span className="viw-card-arrow">↗</span></span></div>
          </article>}
        </aside>
      </section>

      <section className="bento-panel bento-synthesis" id="synthese"><details><summary><span><span className="bento-eyebrow">Lecture approfondie</span><span className="bento-summary-title">Synthèse exécutive</span></span><span aria-hidden="true">+</span></summary><p>{edition.syntheseExecutive}</p></details>
        <div className="bento-detail-stats"><span>{edition.criticalCount} signaux critiques</span><span>{edition.importantCount} importants</span><span>{edition.emergingCount} émergents</span>{edition.caseStudiesCount !== undefined && <span>{edition.caseStudiesCount} cas d’école</span>}</div>
      </section>

      <section className="bento-panel bento-ink bento-actions" id="actions"><p className="bento-eyebrow">Échéances et arbitrages</p><h2>{edition.actionsCount} actions proposées</h2><p className="bento-small">À instruire selon les responsabilités, les dépendances et les conditions indiquées.</p><div className="bento-action-grid">{edition.actions.map(action => <article key={action.id} id={`action-${action.id}`}><span className="bento-action-id">{String(action.id).padStart(2, "0")}</span><div><h3>{action.titre}</h3><p>{action.domaine} · {action.responsable}</p>{action.echeance && <p className="bento-action-date">{action.echeance}</p>}</div></article>)}</div></section>

      <section className="bento-followup"><div className="bento-panel"><p className="bento-eyebrow">Moyen terme</p><h2>Signaux émergents</h2><p className="bento-small">Un horizon de suivi, pas un engagement de déploiement.</p>{edition.signauxEmergents.map(signal => <details key={signal.titre}><summary>{displayTitle(signal.titre)}<span>{signal.horizon}</span></summary><p>{signal.description}</p></details>)}</div><div className="bento-panel"><p className="bento-eyebrow">Mémoire stratégique</p><h2>Tendances passées</h2>{edition.tendancesPassees.map(signal => <details key={signal.titre}><summary>{displayTitle(signal.titre)}<span aria-hidden="true">+</span></summary><p>{signal.description}</p></details>)}</div></section>

      <section className="bento-panel bento-sources" id="sources"><p className="bento-eyebrow">Provenance et vérification</p><h2>Sources de l’édition</h2><p className="bento-small">Les références peuvent documenter un fait, un contexte ou un rappel ; elles ne constituent pas autant de confirmations indépendantes.</p><details><summary>Consulter les références ({sources.length}) <span aria-hidden="true">+</span></summary><ol>{sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" onClick={() => { track({ name: "source_click", sourcePublisher: source.nom }); trackGa4Engagement("source_lue", { domainCode: "REFERENCES", sourcePublisher: source.nom, week: edition.week, route }); }}>{source.nom} <span aria-hidden="true">↗</span></a>{source.date && <span>{source.date}</span>}</li>)}</ol></details></section>
      {selection && <AnalysisModal key={selection.code} content={selection} week={edition.week} route={route} onTrack={track} onClose={() => setSelection(null)} />}
    </>
  );
}
