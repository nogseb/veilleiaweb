import { archives as allArchives } from "@/data/archives";
import { Header, Footer } from "@/components/Layout";
import EditorialBackground from "@/components/EditorialBackground";
import { useFirstPartyAnalytics } from "@/hooks/useFirstPartyAnalytics";
import { createSingleEventGuard, trackGa4ArchivesView } from "@/lib/ga4";
import { displayTitle } from "@/lib/editionPresentation";
import { useCallback, useEffect, useRef } from "react";
import { useLocation, useParams } from "wouter";
import NotFound from "./NotFound";
import { editionKey, editionPath } from "../../../shared/editionIdentity";
import { resolveYearRoute, yearPath } from "../../../shared/editionRouting";
const availableYears = Array.from(new Set(allArchives.map(edition => edition.year))).sort((a,b) => b-a);
export default function Archives() {
  const params = useParams<{ year?: string }>();
  const [location, navigate] = useLocation();
  const yearRoute = resolveYearRoute(params.year ? `/${params.year}/` : "/archives");
  const isAnnual = yearRoute.isYearPath;
  const editions = isAnnual ? yearRoute.editions : allArchives;
  const latestEdition = allArchives[0];
  const { track } = useFirstPartyAnalytics({ route: "archives" });
  const firstPartyArchiveGuard = useRef(createSingleEventGuard());
  const ga4ArchiveGuard = useRef(createSingleEventGuard());
  const trackArchiveGa4 = useCallback(() => {
    if (!ga4ArchiveGuard.current()) return;
    const sent = trackGa4ArchivesView();
    if (!sent) ga4ArchiveGuard.current = createSingleEventGuard();
  }, []);
  useEffect(() => {
    if (firstPartyArchiveGuard.current()) track({ name: "archive_view" });
    trackArchiveGa4();
    window.addEventListener("ga4-consent-granted", trackArchiveGa4);
    return () => window.removeEventListener("ga4-consent-granted", trackArchiveGa4);
  }, [track,trackArchiveGa4]);
  useEffect(() => {
    if (yearRoute.canonicalPath && window.location.pathname !== yearRoute.canonicalPath) navigate(yearRoute.canonicalPath + window.location.search + window.location.hash, { replace: true });
  }, [location,navigate,yearRoute.canonicalPath]);
  if (params.year && !isAnnual) return <NotFound />;
  return (
    <div className="viw-editorial-page bento-page min-h-screen">
      <Header activePage="archives" />
      <EditorialBackground />
      <main id="main-content" className="container bento-main">
        <div className="bento-panel bento-index-hero"><p className="bento-eyebrow">La mémoire des veilles</p><h1>ARCHIVES{isAnnual ? ` · ${yearRoute.year}` : ""}</h1><p>Retrouver un signal, relire sa source, comprendre son contexte. Les éditions disponibles sont présentées de la plus récente à la plus ancienne.</p></div>
        <nav className="bento-filters" aria-label="Archives par année"><a className="bento-family-button" href="/archives" aria-current={!isAnnual ? "page" : undefined}>Toutes les années</a>{availableYears.map(year => <a key={year} className="bento-family-button" href={yearPath(year)} aria-current={year === yearRoute.year ? "page" : undefined}>{year}</a>)}</nav>
        {editions.length ? <div className="bento-archive-grid" aria-label={isAnnual ? `Éditions disponibles en ${yearRoute.year}` : "Éditions disponibles"}>{editions.map((edition,index) => {
          const isCurrent = edition.year === latestEdition?.year && edition.week === latestEdition?.week;
          return <a key={editionKey(edition)} data-viw-reveal={index < 4 ? "true" : undefined} data-viw-delay={index < 4 ? index : undefined} href={editionPath(edition)} aria-label={`Lire la veille semaine ${edition.week} de ${edition.year}`} onClick={() => track({ name: "archive_edition_open", week: edition.week, target: isCurrent ? "current_edition" : "archive_edition" })} className="bento-week-card viw-week-card viw-interactive-card">
            <div className="bento-week-card-top"><span>Édition {edition.year}</span>{isCurrent && <span className="bento-badge bento-badge--watch">ACTUELLE</span>}</div><span className="bento-week-number">S{String(edition.week).padStart(2,"0")}</span><span className="bento-small">{edition.date}</span><h2>{displayTitle(edition.signalMajeur)}</h2><div className="bento-week-card-bottom"><span>{edition.domainsCount} domaines · {edition.sourcesCount} sources</span><strong>Lire <span className="viw-card-arrow" aria-hidden="true">↗</span></strong></div>
          </a>;
        })}</div> : <div className="bento-panel"><h2>Aucune édition disponible pour {yearRoute.year}</h2><p>Les semaines apparaîtront ici dès qu’une édition de cette année sera ajoutée.</p></div>}
        <p className="bento-small">{editions.length} éditions disponibles{isAnnual ? ` en ${yearRoute.year}` : ""}</p>
      </main>
      <Footer />
    </div>
  );
}
