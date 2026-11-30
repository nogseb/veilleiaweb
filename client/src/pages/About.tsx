import { Header, Footer } from "@/components/Layout";
import EditorialBackground from "@/components/EditorialBackground";

export default function About() {
  return (
    <div className="viw-editorial-page bento-page bento-support-page min-h-screen bg-[#F5F4F0] dark:bg-[#101419] overflow-x-hidden">
      <Header activePage="about" />
      <EditorialBackground />
      <main id="main-content" className="container pt-28 pb-16">
        <div className="flex items-center gap-3 pb-4">
          <div className="w-12 h-px bg-[#FF3E52]" />
          <span className="text-xs tracking-[0.15em] uppercase text-[#FF3E52]">PRÉSENTATION</span>
        </div>

        <h1 className="text-[clamp(3rem,8vw,6rem)] leading-[0.9] tracking-[-0.02em] uppercase text-[#17191C] dark:text-[#F5F4F0] pb-12">
          À PROPOS
        </h1>

        {/* Objectif */}
        <section className="pb-12">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 md:gap-16">
            <h2 className="text-[clamp(1.5rem,3vw,2.5rem)] leading-[0.95] uppercase text-[#17191C] dark:text-[#F5F4F0]">
              OBJECTIF
            </h2>
            <div className="space-y-4">
              <p className="text-base text-[#17191C] dark:text-[#F5F4F0] leading-relaxed">
                Cette veille stratégique hebdomadaire a pour objectif de fournir aux équipes digitales, marketing et techniques d’une école une synthèse actionnable des évolutions majeures dans les domaines de l’intelligence artificielle, du web, du SEO/GEO, de la data et du marketing digital.
              </p>
              <p className="text-sm text-[#5B616A] dark:text-[#BBC2CB] leading-relaxed">
                Elle vise à identifier les signaux faibles et forts qui éclairent la stratégie digitale, à prioriser les sujets à examiner et à anticiper les transformations structurelles du paysage numérique.
              </p>
            </div>
          </div>
        </section>

        {/* Méthodologie */}
        <section className="pb-12 border-t border-[#E5E2DC] dark:border-[#333] pt-12">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 md:gap-16">
            <h2 className="text-[clamp(1.5rem,3vw,2.5rem)] leading-[0.95] uppercase text-[#17191C] dark:text-[#F5F4F0]">
              MÉTHODOLOGIE
            </h2>
            <div className="space-y-6">
              <p className="text-base text-[#17191C] dark:text-[#F5F4F0] leading-relaxed">
                Chaque semaine, un processus structuré de collecte, d'analyse et de hiérarchisation est appliqué pour produire cette veille.
              </p>
              <div className="space-y-4">
                <div className="border-l-2 border-[#FF3E52] pl-4">
                  <h4 className="text-xs tracking-[0.15em] uppercase text-[#17191C] dark:text-[#F5F4F0] pb-1">01 — COLLECTE</h4>
                  <p className="text-sm text-[#5B616A] dark:text-[#BBC2CB] leading-relaxed">
                    Chaque semaine, trois recherches sont menées pour chacun des neuf domaines et les quatre dernières publications pertinentes sont lues. Les sources prioritaires de niveaux N1 et N2 sont privilégiées ; les contenus promotionnels et les articles sous paywall non lus sont exclus.
                  </p>
                </div>
                <div className="border-l-2 border-[#FF3E52] pl-4">
                  <h4 className="text-xs tracking-[0.15em] uppercase text-[#17191C] dark:text-[#F5F4F0] pb-1">02 — ANALYSE</h4>
                  <p className="text-sm text-[#5B616A] dark:text-[#BBC2CB] leading-relaxed">
                    Chaque signal est évalué selon 4 critères : impact potentiel, urgence d’action, fiabilité de la source et convergence avec d’autres signaux. Les informations sont croisées entre plusieurs sources pour validation.
                  </p>
                </div>
                <div className="border-l-2 border-[#FF3E52] pl-4">
                  <h4 className="text-xs tracking-[0.15em] uppercase text-[#17191C] dark:text-[#F5F4F0] pb-1">03 — HIÉRARCHISATION</h4>
                  <p className="text-sm text-[#5B616A] dark:text-[#BBC2CB] leading-relaxed">
                    Attribution d’un niveau de criticité (Critique / Important / À surveiller) selon l’imminence et l’ampleur de l’impact : moins de 30 jours pour les sujets critiques, de 1 à 6 mois pour les sujets importants. Les signaux à horizon plus lointain restent à surveiller.
                  </p>
                </div>
                <div className="border-l-2 border-[#FF3E52] pl-4">
                  <h4 className="text-xs tracking-[0.15em] uppercase text-[#17191C] dark:text-[#F5F4F0] pb-1">04 — PUBLICATION</h4>
                  <p className="text-sm text-[#5B616A] dark:text-[#BBC2CB] leading-relaxed">
                    Mise en forme éditoriale et publication chaque lundi. Le format privilégie la lisibilité rapide et l'actionnabilité immédiate pour les décideurs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Domaines couverts */}
        <section className="pb-12 border-t border-[#E5E2DC] dark:border-[#333] pt-12">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 md:gap-16">
            <h2 className="text-[clamp(1.5rem,3vw,2.5rem)] leading-[0.95] uppercase text-[#17191C] dark:text-[#F5F4F0]">
              DOMAINES<br />COUVERTS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { code: "MOTEURS DE RÉPONSE IA", desc: "Évolutions des moteurs de réponse, formats de restitution et usages de recherche" },
                { code: "ZERO-CLICK ET GEO", desc: "Visibilité sans clic, optimisation pour moteurs génératifs et citations" },
                { code: "DONNÉES STRUCTURÉES ET ACCÈS DES ROBOTS", desc: "Balisage, crawl, indexation et contrôles d’accès aux contenus" },
                { code: "CMS ET SOCLE TECHNIQUE", desc: "Systèmes de gestion de contenu, architecture et continuité de service" },
                { code: "DATA FIRST-PARTY, CONSENTEMENT ET NAVIGATEURS", desc: "Collecte, consentement, identité et évolutions des navigateurs" },
                { code: "MESURE ET ATTRIBUTION", desc: "Indicateurs, qualité des données, marquage et attribution des parcours" },
                { code: "UX CONVERSATIONNELLE ET WEB AGENTIQUE", desc: "Expérience conversationnelle, accessibilité, permissions et supervision" },
                { code: "IA EN PRODUCTION ET GOUVERNANCE", desc: "Déploiement responsable, contrôle humain, risques et gouvernance" },
                { code: "INNOVATION MARKETING ET PLATEFORMES PUBLICITAIRES", desc: "Nouveaux formats, plateformes, audiences et mécanismes publicitaires" },
              ].map((domain) => (
                <div key={domain.code} className="border border-[#E5E2DC] dark:border-[#333] p-4">
                  <span className="text-xs tracking-[0.15em] uppercase text-[#FF3E52] pb-1 block">{domain.code}</span>
                  <p className="text-sm text-[#5B616A] dark:text-[#BBC2CB] leading-relaxed">{domain.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sources */}
        <section className="pb-12 border-t border-[#E5E2DC] dark:border-[#333] pt-12">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 md:gap-16">
            <h2 className="text-[clamp(1.5rem,3vw,2.5rem)] leading-[0.95] uppercase text-[#17191C] dark:text-[#F5F4F0]">
              SOURCES
            </h2>
            <div className="space-y-6">
              <p className="text-base text-[#17191C] dark:text-[#F5F4F0] leading-relaxed">
                Les sources sont sélectionnées selon leur fiabilité, leur expertise reconnue et leur pertinence éditoriale. Les sources de niveaux N1 et N2 sont prioritaires ; les contenus promotionnels et les articles sous paywall non lus sont écartés.
              </p>
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs tracking-[0.15em] uppercase text-[#5B616A] dark:text-[#BBC2CB] pb-2">PRESSE SPÉCIALISÉE</h4>
                  <p className="text-sm text-[#17191C] dark:text-[#F5F4F0] leading-relaxed">
                    Search Engine Journal, Search Engine Land, Search Engine Roundtable, Computerworld, MarTech.org, Advertising Week, Forbes Tech
                  </p>
                </div>
                <div>
                  <h4 className="text-xs tracking-[0.15em] uppercase text-[#5B616A] dark:text-[#BBC2CB] pb-2">SOURCES OFFICIELLES</h4>
                  <p className="text-sm text-[#17191C] dark:text-[#F5F4F0] leading-relaxed">
                    Google Blog, Google Search Central, Microsoft Tech Community, Commission Européenne, CNIL
                  </p>
                </div>
                <div>
                  <h4 className="text-xs tracking-[0.15em] uppercase text-[#5B616A] dark:text-[#BBC2CB] pb-2">ANALYSTES & RECHERCHE</h4>
                  <p className="text-sm text-[#17191C] dark:text-[#F5F4F0] leading-relaxed">
                    Gartner, Forrester, McKinsey Digital, arXiv, Databricks, ISG Research
                  </p>
                </div>
                <div>
                  <h4 className="text-xs tracking-[0.15em] uppercase text-[#5B616A] dark:text-[#BBC2CB] pb-2">EXPERTS & BLOGS</h4>
                  <p className="text-sm text-[#17191C] dark:text-[#F5F4F0] leading-relaxed">
                    DLA Piper, KNIME, Oracle CX Blog, BrandLab, UX Matters, Digital Applied, Croct
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Niveaux de criticité */}
        <section className="pb-12 border-t border-[#E5E2DC] dark:border-[#333] pt-12">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 md:gap-16">
            <h2 className="text-[clamp(1.5rem,3vw,2.5rem)] leading-[0.95] uppercase text-[#17191C] dark:text-[#F5F4F0]">
              NIVEAUX DE<br />CRITICITÉ
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4 py-4 border-t border-[#E5E2DC] dark:border-[#333]">
                <span className="inline-block px-2 py-0.5 text-[10px] tracking-[0.1em] uppercase bg-[#FF3E52] text-white shrink-0">CRITIQUE</span>
                <p className="text-sm text-[#17191C] dark:text-[#F5F4F0] leading-relaxed">
                  Impact potentiel à moins de 30 jours. Vérification et décision à engager sans délai excessif.
                </p>
              </div>
              <div className="flex items-start gap-4 py-4 border-t border-[#E5E2DC] dark:border-[#333]">
                <span className="inline-block px-2 py-0.5 text-[10px] tracking-[0.1em] uppercase bg-[#17191C] text-white dark:bg-[#F5F4F0] dark:text-[#17191C] shrink-0">IMPORTANT</span>
                <p className="text-sm text-[#17191C] dark:text-[#F5F4F0] leading-relaxed">
                  Impact potentiel entre 1 et 6 mois. Planification et approfondissement recommandés.
                </p>
              </div>
              <div className="flex items-start gap-4 py-4 border-t border-[#E5E2DC] dark:border-[#333]">
                <span className="inline-block px-2 py-0.5 text-[10px] tracking-[0.1em] uppercase bg-transparent text-[#17191C] dark:text-[#F5F4F0] border border-[#17191C] dark:border-[#F5F4F0] shrink-0">À SURVEILLER</span>
                <p className="text-sm text-[#17191C] dark:text-[#F5F4F0] leading-relaxed">
                  Signal émergent à horizon plus lointain. Pas d’action immédiate requise, mais suivi éditorial recommandé.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="border-t border-[#E5E2DC] dark:border-[#333] pt-12">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 md:gap-16">
            <h2 className="text-[clamp(1.5rem,3vw,2.5rem)] leading-[0.95] uppercase text-[#17191C] dark:text-[#F5F4F0]">
              CONTACT
            </h2>
            <div className="space-y-4">
              <p className="text-base text-[#17191C] dark:text-[#F5F4F0] leading-relaxed">
                Cette veille est une publication éditoriale destinée à éclairer les décisions digitales d’une école.
              </p>
              <div className="border-l-2 border-[#FF3E52] pl-4">
                <p className="text-sm text-[#17191C] dark:text-[#F5F4F0] leading-relaxed">
                  <strong className="font-normal">ÉQUIPE ÉDITORIALE</strong><br />
                  Veille stratégique IA & Web<br />
                  Publication hebdomadaire
                </p>
                <a href="/about" className="text-sm text-[#FF3E52] hover:underline mt-2 inline-block">
                  Veille éditoriale →
                </a>
              </div>
              <p className="text-sm text-[#5B616A] dark:text-[#BBC2CB] leading-relaxed">
                Les suggestions de sources et demandes d’approfondissement sont examinées selon les mêmes critères éditoriaux.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
