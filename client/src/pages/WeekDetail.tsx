import { useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { allArchives } from "@/data/archives";
import { Header, Footer } from "@/components/Layout";
import EditorialBackground from "@/components/EditorialBackground";
import EditionView from "@/components/EditionView";
import { editionPath, resolveEditionRoute, yearPath } from "../../../shared/editionRouting";

export default function WeekDetail() {
  const params = useParams<{ year?: string; week: string }>();
  const [location, navigate] = useLocation();
  const route = resolveEditionRoute(params.year ? `/${params.year}/${params.week}` : `/semaine/${params.week}`);
  const edition = route.edition;
  useEffect(() => {
    if (route.canonicalPath && window.location.pathname !== route.canonicalPath) {
      navigate(route.canonicalPath + window.location.search + window.location.hash, { replace: true });
    }
  }, [location, navigate, route.canonicalPath]);
  if (!edition) {
    return <div className="bento-page min-h-screen"><Header activePage="archives" /><main id="main-content" className="container bento-main"><div className="bento-panel"><h1>Édition non disponible</h1><p>Cette semaine n’est pas encore disponible dans les archives.</p><a className="bento-text-link" href="/archives">← Retour aux archives</a></div></main><Footer /></div>;
  }
  const index = allArchives.findIndex(item => item.year === edition.year && item.week === edition.week);
  const prevWeek = index >= 0 ? allArchives[index + 1] : undefined;
  const nextWeek = index > 0 ? allArchives[index - 1] : undefined;
  return (
    <div className="viw-editorial-page bento-page min-h-screen">
      <Header activePage="archives" />
      <EditorialBackground />
      <main id="main-content" className="container bento-main">
        <nav className="bento-breadcrumb" aria-label="Fil d’Ariane"><a href="/archives">Archives</a><span aria-hidden="true">/</span><a href={yearPath(edition.year)}>{edition.year}</a><span aria-hidden="true">/</span><span>S{edition.week}</span></nav>
        <EditionView key={`${edition.year}-${edition.week}`} edition={edition} route="archives" />
        <nav className="bento-week-navigation" aria-label="Navigation entre éditions">
          {prevWeek ? <a href={editionPath(prevWeek)}>← S{prevWeek.week} · {prevWeek.year}</a> : <span />}
          <a href={yearPath(edition.year)}>Toutes les semaines de {edition.year}</a>
          {nextWeek ? <a href={editionPath(nextWeek)}>S{nextWeek.week} · {nextWeek.year} →</a> : <span />}
        </nav>
      </main>
      <Footer />
    </div>
  );
}
