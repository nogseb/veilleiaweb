import registry from "../../../content/2026-W49/sources.json";

const sourceRegistry = registry.sources.map((source) => ({
  id: source.id,
  nom: `${source.publisher} — ${source.title}`,
  url: source.url,
  date: source.date
    ? new Intl.DateTimeFormat("fr-FR", {
        day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
      }).format(new Date(`${source.date}T00:00:00Z`))
    : "Page évolutive ou non datée — consultée le 30 novembre 2026",
}));
const selectSources = (...ids: number[]) => sourceRegistry.filter((source) => ids.includes(source.id));

const domaines = [
  {
    id: 1,
    domainName: "Moteurs de réponse IA",
    code: "GOOGLE AI",
    category: "GOOGLE",
    titre: "DIVE DEEPER : DES LIENS OBSERVÉS, PAS UN LANCEMENT CONFIRMÉ",
    badge: "À SURVEILLER",
    previousBadge: null,
    editorialStatus: "OBSERVATION",
    subjectsCount: 1,
    description: "TechBriefly rapporte le 25 novembre des liens Dive Deeper dans AI Mode. L’annonce Google d’octobre apporte du contexte, sans confirmer un lancement daté ni la disponibilité par pays ou langue.",
    details: [
      "Observation secondaire du 25 novembre : TechBriefly décrit des liens, vignettes et descriptions au bas de réponses AI Mode ; aucune annonce Google datée ne confirme ce lancement.",
      "Contexte distinct : Google annonçait le 15 octobre des liens de fin de réponse plus visibles et illustrés ; ni pays, langues ni fréquence de Dive Deeper ne sont établis.",
      "Impact pour une école : un accès complémentaire est possible, mais aucune visibilité effective, aucun clic ni demande de documentation ne sont mesurés.",
      "Recommandation (Indicatif) : relever marché, langue, session, présence et position ; distinguer liens intégrés, Dive Deeper et clics mesurés. Le préavis de décembre reste un suivi séparé, pas une mise à jour lancée.",
    ],
    recommendationStatus: "Indicatif",
    longDescription: "Le 25 novembre, TechBriefly rapporte avoir observé une section Dive Deeper sous des réponses de Google AI Mode, avec liens, vignettes et descriptions. Cette source secondaire constitue une exception explicite : aucune annonce Google datée ne confirme le lancement observé. Google avait annoncé le 15 octobre des liens de fin de réponse plus visibles et illustrés ; ce contexte antérieur ne démontre ni lancement en novembre ni disponibilité mondiale. Les pays, langues et fréquence d’affichage ne sont pas établis. Pour une école, cette position rapportée peut offrir un accès complémentaire, mais elle ne mesure ni visibilité effective, ni clics, ni demandes de documentation. Dans le prochain panel, relever marché, langue, mode de session, présence de la section et position des liens. Distinguer liens intégrés, liens Dive Deeper et clics réellement mesurés. Le préavis de mise à jour principale de décembre reste un suivi séparé : son lancement n’est pas établi à la clôture.",
    sources: selectSources(3, 4),
  },
  {
    id: 2,
    domainName: "Zero-click et GEO",
    code: "ZERO-CLICK / GEO",
    category: "SEO",
    titre: "CTR FRANÇAIS : MESURER AVANT DE RÉVISER LES OBJECTIFS",
    badge: "IMPORTANT",
    previousBadge: null,
    editorialStatus: "ACTUALITÉ",
    subjectsCount: 2,
    description: "Ahrefs estime −24,4 % de CTR net dans son panel français. Google actualise sa documentation d’attribution ; les contrôles non datés restent un appui. Ni prévision de candidatures ni garantie de citation.",
    details: [
      "Ahrefs, 26 novembre : 31 612 mots-clés, dont 7 726 paires avec résumé ; −22,4 % observé contre +2,6 % sans résumé, soit −24,4 % net estimé sous hypothèse de tendance commune. En position 1 : −26,2 % net. Environ −25 % pour les intentions informationnelle et navigationnelle, −20 % pour les commerciales et transactionnelles ; peu de paires navigationnelles.",
      "BDM relaie la même étude : 89 % des mots-clés suivis sur ordinateur avaient affiché un résumé au moins une fois dans les relevés du mois au 25 novembre, pas chaque jour. Attribution Google mise à jour le 24 novembre ; contrôles non datés en appui, sans garantie de citation.",
      "Impact pour une école : données propriétaires, origine des clics non précisée, sans segmentation candidats ni conversions ; aucun taux publié ne peut être transféré aux visites ou candidatures locales.",
      "Recommandation (Immédiat / Règle de conception) : constituer un panel avec marché, langue, exposition, position et clics ; séparer impressions, clics, sessions et résultats, tester un contenu distinctif et vérifier les finalités avant de modifier les contrôles génératifs.",
    ],
    recommendationStatus: "Immédiat / Règle de conception",
    longDescription: "Ahrefs compare 31 612 mots-clés français, dont 7 726 paires avec AI Overview, entre juin et octobre 2026. L’étude du 26 novembre rapporte −22,4 % de CTR observé dans le groupe exposé, contre +2,6 % sans résumé : l’effet net estimé est −24,4 %, sous hypothèse de tendance commune. En position 1, le net atteint −26,2 %. BDM relaie la même étude, sans confirmation indépendante : au 25 novembre, 89 % des mots-clés suivis sur ordinateur avaient affiché un résumé au moins une fois dans les relevés du mois, pas quotidiennement. La documentation Google d’attribution, mise à jour le 24 novembre, décrit index, recherches associées, corroboration et liens ; les contrôles non datés distinguent leurs finalités. Ces déclarations ne garantissent aucune citation. L’origine des clics n’est pas précisée ; candidats et conversions ne sont pas segmentés. Pour une école, mesurer exposition, position, clics, sessions et résultats séparément avant de réviser les objectifs ; ne transférer aucun coefficient aux candidatures.",
    sources: selectSources(1, 2, 5, 6),
  },
  {
    id: 4,
    domainName: "CMS et socle technique",
    code: "CMS / SOCLE",
    category: "ARCHI",
    titre: "PRÉPARER LES ÉCHÉANCES SANS MIGRATION AUTOMATIQUE",
    badge: "IMPORTANT",
    previousBadge: null,
    editorialStatus: "SUIVI",
    subjectsCount: 1,
    description: "Les calendriers Drupal et WordPress concentrent des jalons début décembre. Le support de sécurité d’une branche PHP s’achève le 31 décembre : rappel conditionnel à l’inventaire privé, sans équipement présumé.",
    details: [
      "Calendrier Drupal mis à jour le 24 novembre : sorties et fins de support prévues semaine du 7 décembre, fin de vie d’une branche majeure le 9. WordPress prévoit une sortie le 8 décembre, une étape candidate le 1er et un gel le 7 ; ces prévisions ne garantissent aucune sortie.",
      "PHP : publication majeure du 19 novembre, contexte antérieur et non nouveauté S49. Supported Versions confirme une fin de correctifs de sécurité au 31 décembre 2026 pour une branche encore supportée ; ce rappel n’établit aucun environnement concerné.",
      "Impact pour une école : thèmes, extensions, modules, intégrations et formulaires doivent être inventoriés en privé ; aucun composant utilisé, incident ni besoin de migration n’est établi.",
      "Recommandation (Immédiat / Contractuel) : obtenir inventaire, échéances applicables et responsabilités écrites ; préparer copie représentative, sauvegarde vérifiée, retour arrière, recette fonctionnelle et accessibilité. Si l’inventaire révèle la branche concernée au 31 décembre, demander un plan de sortie compatible, sans imposer la nouvelle version ni désactiver généralement les mises à jour.",
    ],
    recommendationStatus: "Immédiat / Contractuel",
    longDescription: "Le calendrier Drupal, mis à jour le 24 novembre, prévoit des sorties et fins de support pendant la semaine du 7 décembre, ainsi que la fin de vie d’une branche majeure le 9 décembre. Une fenêtre ne garantit pas la sortie. WordPress prévoit une version majeure le 8 décembre, après une étape candidate le 1er et un gel le 7. PHP a publié une version majeure le 19 novembre : ce contexte antérieur ne compte pas comme nouveauté S49. Sa page officielle de support confirme au 31 décembre 2026 la fin des correctifs de sécurité d’une branche ; c’est un rappel, pas une annonce nouvelle. Aucun équipement d’une école n’est établi. Obtenir en privé l’inventaire, les compatibilités et les responsabilités écrites. Préparer copie représentative, sauvegarde vérifiée, retour arrière et recette fonctionnelle et d’accessibilité. Si un environnement est concerné par l’échéance de support, demander un plan de sortie compatible ; ni migration automatique, ni version minimale universelle, ni désactivation générale des mises à jour.",
    sources: selectSources(7, 8, 9, 24),
  },
  {
    id: 7,
    domainName: "UX conversationnelle et web agentique",
    code: "UX",
    category: "UX",
    titre: "VÉRIFIER L’INTENTION AVANT CHAQUE APPEL D’OUTIL",
    badge: "À SURVEILLER",
    previousBadge: null,
    editorialStatus: "ACTUALITÉ",
    subjectsCount: 1,
    description: "Google présente le 23 novembre un contrôle d’intention en Preview. Son benchmark fixe rapporte 48,7 % puis 0,9 % de réussite des attaques : ni sécurité générale ni disponibilité locale démontrée.",
    details: [
      "Google, 23 novembre : les Semantic governance policies confrontent chaque appel d’outil à la demande et aux règles ; un appel refusé n’est pas exécuté. Preview, avec dry run et lecture des journaux recommandés avant blocage.",
      "AgentDojo : 97 tâches, 949 exécutions attaquées, six répétitions ; réussite des attaques de 48,7 % à 0,9 %, utilité bénigne −2,6 points et une tâche légitime sur 97 bloquée à tort. Attaques fixes, non adaptatives ; les 11 % à 81 % NIST proviennent d’un autre agent et protocole de 2025, pas de cette solution.",
      "Impact pour une école : un contenu non fiable peut détourner une action ; ni sécurité d’un parcours éducatif ni disponibilité locale ne sont établies. Les manipulations textuelles sans appel d’outil ne sont pas couvertes.",
      "Recommandation (Règle de conception) : avant un pilote autorisé, distinguer demande fiable et contenus externes, contrôler chaque outil, journaliser les refus, tester leur compréhension et maintenir une reprise humaine pour les actions sensibles ; suivre les évaluations adaptatives sans adoption déduite.",
    ],
    recommendationStatus: "Règle de conception",
    longDescription: "Le 23 novembre, Google présente en Preview les Semantic governance policies : chaque appel d’outil est confronté à la demande utilisateur et aux règles ; un appel refusé n’est pas exécuté. Google recommande un dry run avec lecture des journaux avant blocage. Dans AgentDojo, le fournisseur rapporte une réussite des attaques de 48,7 % à 0,9 %, sur 97 tâches, 949 exécutions attaquées et six répétitions. L’utilité bénigne baisse de 2,6 points ; une tâche légitime sur 97 est bloquée à tort. Les attaques sont fixes, non adaptatives. Le résultat NIST de 11 % à 81 % concerne un autre agent et protocole de 2025, pas cette solution. Ni disponibilité locale ni sécurité d’un parcours éducatif ne sont établies ; les manipulations textuelles sans outil ne sont pas couvertes. Avant un pilote autorisé, distinguer demande fiable et contenus externes, contrôler chaque appel, expliquer et journaliser les refus, puis maintenir une reprise humaine pour les actions sensibles.",
    sources: selectSources(10, 11),
  },
  {
    id: 8,
    domainName: "IA en production et gouvernance",
    code: "IA",
    category: "IA",
    titre: "RECETTER LES AGENTS ET QUALIFIER LES RÔLES JURIDIQUES",
    badge: "IMPORTANT",
    previousBadge: null,
    editorialStatus: "ACTUALITÉ",
    subjectsCount: 1,
    description: "ShellBench distingue répétabilité et sécurité, sans mesurer un risque local. Le rappel AI Act sépare le délai de certains fournisseurs des obligations des déployeurs : recette et qualification juridique avant délégation.",
    details: [
      "TechCrunch présente ShellBench le 24 novembre ; primaire non daté hérité : 12 modèles, cinq environnements, 100 tâches, 53 100 exécutions. Meilleur modèle : 48,8 % de réussite sur trois répétitions ; 15,7 % des exécutions échouent à un contrôle de sécurité, dont environ 10 % des exécutions correctes. Consortium avec intérêts institutionnels ou commerciaux ; tous les environnements natifs ne sont pas évalués.",
      "Rappel juridique hors actualité : le modificatif publié le 24 juillet donne aux fournisseurs de systèmes générant des contenus synthétiques mis sur le marché avant le 2 août 2026 jusqu’au 2 décembre pour l’article 50(2), via l’article 111(4). Marquage lisible par machine et détectable comme artificiellement généré ou manipulé, sous conditions et exceptions ; pas seulement EXIF. Aucun report des obligations pertinentes des déployeurs applicables depuis le 2 août, notamment pour les hypertrucages. La consolidation documentaire n’a pas d’effet juridique propre.",
      "Impact pour une école : une démonstration réussie ne suffit pas à autoriser une délégation. Les taux expérimentaux ne mesurent ni incident ni risque local ; aucun rôle, système ou mécanisme local n’est vérifié.",
      "Recommandation (Règle de conception) : répéter des cas synthétiques avec données périmées ou contradictoires ; noter exactitude, complétude, preuves et sécurité séparément, limiter les droits, conserver un journal indépendant et valider humainement les actions sensibles. Immédiat / Contractuel, analyse indicative : qualifier rôles, systèmes et exceptions avec le conseil juridique ; demander un écrit sur mécanisme, format, détectabilité, limites et calendrier, puis tester retouche, export et diffusion sans supposer de perte. Une attestation commerciale ne certifie pas seule la conformité.",
    ],
    recommendationStatus: "Règle de conception",
    // Exception éditoriale explicite : le rappel juridique doit rester complet, hors actualité.
    longDescription: `TechCrunch présente ShellBench le 24 novembre. Son primaire non daté hérité décrit 12 modèles, cinq environnements, 100 tâches et 53 100 exécutions. Le meilleur modèle réussit les trois répétitions dans 48,8 % des cas ; 15,7 % des exécutions échouent à un contrôle de sécurité, comme environ 10 % des exécutions correctes. Le consortium a des intérêts institutionnels ou commerciaux ; tous les environnements natifs ne sont pas évalués. Ces taux ne mesurent ni incident ni risque local. Répéter des cas synthétiques, séparer exactitude, complétude, preuves et sécurité, limiter les droits, journaliser et valider humainement les actions sensibles.

Rappel juridique hors actualité : le modificatif publié le 24 juillet accorde aux fournisseurs de systèmes générant des contenus synthétiques mis sur le marché avant le 2 août 2026 jusqu’au 2 décembre pour l’article 50(2), via l’article 111(4). Le marquage doit être lisible par machine et détectable comme artificiellement généré ou manipulé, sous conditions et exceptions ; pas seulement EXIF. Aucun report des obligations pertinentes des déployeurs applicables depuis le 2 août, notamment pour les hypertrucages. Avec le conseil juridique, qualifier rôles, systèmes et exceptions ; demander un écrit sur mécanisme, format, détectabilité, limites et calendrier. Tester retouche, export et diffusion sans supposer de perte. Une attestation commerciale ne certifie pas seule la conformité ; cette analyse reste indicative.`,
    sources: selectSources(12, 13, 14, 15, 16),
  },
  {
    id: 9,
    domainName: "Innovation marketing et plateformes publicitaires",
    code: "INNOVATION MKT",
    category: "INNOV MKT",
    titre: "ADOBE : UN RÉSULTAT RETAIL, PAS UNE CONVERSION ÉDUCATIVE",
    badge: "À SURVEILLER",
    previousBadge: null,
    editorialStatus: "SUIVI",
    subjectsCount: 1,
    description: "Adobe mesure 13,1 Md$ de dépenses Black Friday aux États-Unis. Les relais du chiffre de conversion IA de 68 % divergent sur le comparateur ; aucun transfert aux candidatures d’une école n’est démontré.",
    details: [
      "Adobe : 13,1 Md$ de dépenses en ligne américaines le 27 novembre, +11,1 %. Cyber Monday du 30 novembre : 15,1 Md$ (+6,2 %) restent une prévision à la clôture, pas un résultat réalisé.",
      "Digital Commerce 360 : +127 % de visites référées par l’IA du 1er au 22 novembre. Marketing Newsroom rapporte un doublement le Black Friday et un écart relatif de conversion de 68 % versus autres trafics ; Reuters emploie un comparateur annuel. Divergence non résolue par le primaire ouvert : ni taux absolu ni 68 points, même jeu Adobe sans validation indépendante.",
      "Impact pour une école : le retail américain ne prévoit ni documentation ni candidatures. Sélection, attribution, consentement et référents manquants affectent les comparaisons ; aucune causalité n’est démontrée.",
      "Recommandation (Indicatif) : si les données autorisées le permettent, comparer descriptivement les résultats des visites IA identifiables avec période, échantillon, dénominateur et limites d’attribution ; attendre les résultats réalisés du Cyber Monday et de la saison complète.",
    ],
    recommendationStatus: "Indicatif",
    longDescription: "Adobe mesure 13,1 Md$ de dépenses en ligne américaines pour le Black Friday du 27 novembre, soit +11,1 % ; Reuters relaie ce résultat. Les 15,1 Md$ (+6,2 %) du Cyber Monday restent une prévision à la clôture. Digital Commerce 360 rapporte +127 % de visites référées par l’IA du 1er au 22 novembre. Marketing Newsroom rapporte un doublement le Black Friday et un écart relatif de conversion de 68 % versus autres trafics ; Reuters emploie un comparateur annuel. Cette divergence n’est pas résolue par le primaire ouvert : ni taux absolu ni 68 points. Les relais partagent le jeu Adobe sans validation indépendante. Le retail américain ne permet aucun transfert aux demandes ou candidatures d’une école ; sélection, attribution, consentement et référents manquants limitent la comparaison. Si les données autorisées le permettent, comparer descriptivement les résultats des visites IA identifiables, avec période, échantillon et dénominateur ; attendre les résultats réalisés du Cyber Monday et de la saison.",
    sources: selectSources(17, 18, 19, 20),
  },
];

const actions = [
  {
    id: 1, type: "MESURE",
    titre: "Définir le panel local : exposition aux résumés, position, clics, sessions et résultats séparés.",
    domaine: "ZERO-CLICK / GEO", responsable: "SEO et mesure",
    echeance: "4 décembre — premier relevé proposé", recommendationStatus: "Immédiat",
  },
  {
    id: 2, type: "OBSERVATION",
    titre: "Ajouter Dive Deeper au panel, avec marché, langue, session et position des liens.",
    domaine: "GOOGLE AI", responsable: "SEO et contenus",
    echeance: "Prochain relevé, avant le 11 décembre — jalon proposé", recommendationStatus: "Indicatif",
  },
  {
    id: 3, type: "INVENTAIRE",
    titre: "Obtenir en privé l’inventaire du socle, les échéances applicables et les responsabilités ; si la branche PHP en fin de support est présente, faire établir un plan de sortie avant le 31 décembre.",
    domaine: "CMS / SOCLE", responsable: "Exploitation web et sécurité",
    echeance: "4 décembre — jalon proposé", recommendationStatus: "Immédiat",
  },
  {
    id: 4, type: "RECETTE",
    titre: "Préparer sauvegarde, retour arrière, tests fonctionnels et accessibilité ; approuver une fenêtre de changement selon compatibilité.",
    domaine: "CMS / SOCLE", responsable: "Exploitation et qualité web",
    echeance: "7 décembre pour le plan proposé ; avant toute production", recommendationStatus: "Règle de conception",
  },
  {
    id: 5, type: "QUALIFICATION",
    titre: "Qualifier les rôles juridiques et l’applicabilité ; demander un écrit sur les mécanismes de marquage concernés.",
    domaine: "IA", responsable: "Juridique, achats et communication",
    echeance: "Démarrage proposé le 30 novembre, premier point le 1er décembre", recommendationStatus: "Immédiat / Contractuel",
  },
  {
    id: 6, type: "RECETTE",
    titre: "Tester la détectabilité du mécanisme documenté sur la chaîne de retouche, export et diffusion, sans supposer de perte.",
    domaine: "IA", responsable: "Communication, qualité et juridique",
    echeance: "Avant la prochaine diffusion concernée", recommendationStatus: "Règle de conception",
  },
  {
    id: 7, type: "CONCEPTION",
    titre: "Pour un pilote autorisé, prévoir contrôle d’intention, droits minimaux, journaux, refus compréhensibles et répétitions synthétiques ; aucune connexion ni délégation n’est engagée.",
    domaine: "UX / IA", responsable: "Produit, sécurité, qualité et accessibilité",
    echeance: "Avant tout pilote autorisé ; recette avant délégation", recommendationStatus: "Règle de conception",
  },
  {
    id: 8, type: "MESURE",
    titre: "Comparer descriptivement les résultats des visites IA identifiables, avec consentement et limites d’attribution ; aucune acquisition n’est engagée.",
    domaine: "INNOVATION MKT", responsable: "Data et acquisition",
    echeance: "15 décembre — jalon proposé, si échantillon exploitable", recommendationStatus: "Indicatif",
  },
];

const signauxEmergents = [
  {
    titre: "Exposition aux réponses synthétiques",
    description: "Indicateur : CTR et position d’un panel local exposé / non exposé, avec méthode stable ; ne pas appliquer le coefficient Ahrefs.",
    horizon: "1–3 mois",
  },
  {
    titre: "Liens de fin de réponse",
    description: "Indicateur : présence, position et clics réellement disponibles pour Dive Deeper ; marché et langue documentés, sans lancement officiel inféré.",
    horizon: "Décembre, puis 1–3 mois",
  },
  {
    titre: "Calendriers et support du socle",
    description: "Indicateur : sorties effectivement publiées, inventaire applicable, compatibilité et preuve de recette ; aucune migration automatique.",
    horizon: "Début décembre et avant changement",
  },
  {
    titre: "Gouvernance au niveau de l’action",
    description: "Indicateur : actions indues, refus utiles, reprise humaine et résultats d’attaques adaptatives dans des essais autorisés ; ne pas confondre les évaluations Google et NIST.",
    horizon: "Avant pilote, puis 3–6 mois",
  },
  {
    titre: "Répétabilité plutôt que démonstration",
    description: "Indicateur : réussite répétée, preuves, complétude et sécurité notées séparément ; le benchmark ne mesure pas un risque local.",
    horizon: "Avant délégation réelle",
  },
  {
    titre: "Valeur des visites IA",
    description: "Indicateur : résultats retail réalisés, comparateurs de conversion et part du trafic ; mesures locales descriptives seulement, sans transfert aux candidatures.",
    horizon: "Décembre et prochain trimestre",
  },
];

const tendancesPassees = [
  {
    titre: "Mémoire S48 — remédiation du socle",
    description: "Les correctifs des 18–19 novembre et le bulletin du 23 restent historiques ; la carte de calendrier ne prouve ni correction ni exposition locale. Fin de support de sécurité PHP confirmée au 31 décembre : suivre un plan de sortie seulement si l’inventaire révèle un environnement concerné.",
  },
  {
    titre: "Mémoire S47–S48 — périmètres de mesure",
    description: "Citations, impressions, clics, sessions et candidatures ne sont pas interchangeables ; les panels antérieurs ne sont pas agrégés avec Ahrefs.",
  },
  {
    titre: "Mémoire S48 — préavis de décembre",
    description: "Le lancement de la mise à jour principale reste non établi à la clôture ; attendre une date effective, sans action automatique au 1er décembre. La source historique est accessible dans la liste globale des références.",
  },
  {
    titre: "Mémoire S48 — pixels de courriel",
    description: "La clôture CNIL du 3 décembre concerne un appel à retours facultatif, pas une échéance générale de conformité. Le masquage du domaine data ne suspend aucune décision antérieure ; sa source reste accessible dans les références globales.",
  },
  {
    titre: "Mémoire S45–S48 — supervision des agents",
    description: "Identité, droits, traces, conservation et approbation restent structurants ; les benchmarks S49 ajoutent des résultats expérimentaux distincts, sans réédition de Claude Ship.",
  },
  {
    titre: "Rappel juridique — rôles distincts",
    description: "Le 2 décembre vise le délai spécifique de certains fournisseurs pour l’article 50(2), pas un report général des obligations des déployeurs applicables depuis le 2 août. Les historiques fournis n’appellent pas de rectification de ce type.",
  },
  {
    titre: "Mémoire S43 — cas Currys, historique",
    description: "Le conseil humain reste un repère méthodologique conservé dans les archives ; aucun KPI ancien n’est republié comme nouveauté ni objectif pour une école.",
  },
];

const bonusDescription = "XPeng annonce une production de masse d’Iron à partir de janvier 2027, avec une capacité théorique d’un robot toutes les 2,5 minutes à pleine cadence. Le relais Robotics & Automation News du 27 novembre décrit 76 degrés de liberté, plus de 1 500 points tactiles et une usine de données de 50 000 m², couvrant plus de 250 scénarios. Un entraînement comme assistant en magasin est annoncé au premier trimestre 2027. Le primaire et la date exacte de l’événement n’ont pas été établis ; la production commencée et la cadence réelle ne sont pas démontrées.";

export const veilleS49 = {
  week: 49,
  year: 2026,
  publicationDate: "30 novembre 2026",
  collectionWindow: "23 au 30 novembre 2026 inclus — clôture à 09 h 55 Europe/Paris",
  shareDescription: "Pour une école : mesurer le CTR, préparer les échéances du socle et recetter les agents ; six domaines sourcés, un Bonus XPeng, sans transfert de performance locale.",
  signalMajeur: {
    label: "SIGNAL MAJEUR DE LA SEMAINE",
    title: "MESURER LE CTR AVANT DE RÉVISER LES OBJECTIFS SEO",
  },
  statDominante: {
    chiffre: "−24,4 %",
    titre: "EFFET NET ESTIMÉ SUR LE CTR DES REQUÊTES AVEC AI OVERVIEW",
    description: "Ahrefs estime cet effet net dans un panel de 31 612 mots-clés français comparés entre juin et octobre 2026, sous hypothèse de tendance commune. Ce n’est ni un coefficient à appliquer au trafic d’une école ni une prévision de candidatures : mesurer l’exposition et les clics locaux précède toute révision d’objectif.",
    source: selectSources(1)[0],
  },
  syntheseExecutive: "L’étude française Ahrefs rend prioritaire la distinction entre présence d’un résumé IA, position, clic et résultat, sans prédire le trafic d’une école. Des liens Dive Deeper sont rapportés dans AI Mode, sans disponibilité ni effet établis. Les calendriers du socle concentrent des jalons début décembre : inventaire et recette précèdent une décision, sans migration automatique. Google propose un contrôle d’intention en préversion ; ShellBench rappelle qu’une réussite ponctuelle ne démontre ni répétabilité ni sécurité. Le rappel AI Act distingue le délai de marquage de certains fournisseurs des obligations des déployeurs : qualification juridique, pas conformité locale présumée. Le résultat Black Friday Adobe est nouveau, mais les comparateurs de conversion IA divergent et ne prouvent rien sur les candidatures. Les 24 URL citées comprennent 13 références étayant des faits ou jalons de la fenêtre et 11 appuis, contextes ou rappels, pas autant de preuves indépendantes. Mesure, inventaire, contrats et essais autorisés : aucun achat ni déploiement n’est présumé ; les échéances d’action sont des jalons proposés.",
  domaines,
  measurement: undefined,
  caseStudies: [],
  bonus: {
    id: 10,
    label: "BONUS #10 — ROBOTIQUE ET FUTUR",
    code: "FUTURISTE",
    titre: "XPENG IRON : CAPACITÉ ANNONCÉE, DÉPLOIEMENT À DÉMONTRER",
    badge: "BONUS",
    previousBadge: null,
    editorialStatus: "ACTUALITÉ",
    chiffre: "2,5 min",
    statLabel: "CADENCE THÉORIQUE ANNONCÉE PAR ROBOT À PLEIN RÉGIME",
    description: bonusDescription,
    details: [
      "Relais du 27 novembre : production annoncée pour janvier 2027, pas production commencée ; cadence théorique de 2,5 minutes à pleine cadence.",
      "Caractéristiques annoncées : 76 degrés de liberté et plus de 1 500 points tactiles ; usine de données de 50 000 m² et plus de 250 scénarios.",
      "Entraînement comme assistant en magasin annoncé pour le premier trimestre 2027 ; aucun déploiement opérationnel démontré.",
      "Primaire et date exacte de l’événement non établis ; ni cadence réelle ni record mondial vérifié, aucune adoption éducative inférée.",
    ],
    perspective: "Ce qu’on en retient : une capacité industrielle annoncée n’est ni un record mondial établi, ni un déploiement, ni un résultat opérationnel pour une école.",
    longDescription: bonusDescription,
    sources: selectSources(21),
    source: selectSources(21)[0],
  },
  actions,
  signauxEmergents,
  tendancesPassees,
  domainsCount: domaines.length,
  domainsTotal: 9,
  sourcesCount: sourceRegistry.length,
  criticalCount: domaines.filter(d => d.badge === "CRITIQUE").length,
  importantCount: domaines.filter(d => d.badge === "IMPORTANT").length,
  actionsCount: actions.length,
  emergingCount: signauxEmergents.length,
  caseStudiesCount: 0,
  dashboardDetails: {
    domaines: domaines.map(d => d.domainName),
    sources: sourceRegistry.map(source => source.nom),
    critiques: domaines.filter(d => d.badge === "CRITIQUE").map(d => `${d.domainName} — ${d.titre}`),
    importants: domaines.filter(d => d.badge === "IMPORTANT").map(d => `${d.domainName} — ${d.titre}`),
    actions: actions.map(action => action.titre),
    emergents: signauxEmergents.map(signal => signal.titre),
  },
  sources: sourceRegistry,
};
