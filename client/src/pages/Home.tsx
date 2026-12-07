import { veilleS50 as veilleData } from "../data/veille-s50";
import { allArchives } from "@/data/archives";
import { Header, Footer } from "@/components/Layout";
import EditorialBackground from "@/components/EditorialBackground";
import EditionView from "@/components/EditionView";

export default function Home() {
  const edition = allArchives.find(item => item.week === veilleData.week && item.year === veilleData.year)!;
  return (
    <div className="viw-editorial-page bento-page min-h-screen">
      <Header activePage="home" />
      <EditorialBackground />
      <main id="main-content" className="container bento-main">
        <EditionView edition={edition} route="home" />
        <a className="bento-archive-cta" href="/archives"><span>La veille se construit dans la durée.</span><strong>Explorer les éditions précédentes <span aria-hidden="true">↗</span></strong></a>
      </main>
      <Footer />
    </div>
  );
}
