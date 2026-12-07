import registry from "../../../content/2026-W50/sources.json";

const sourceRegistry = registry.sources.map(source => ({
  id: source.id,
  nom: `${source.publisher} — ${source.title}`,
  url: source.url,
  date: new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${source.date}T00:00:00Z`)),
}));
const selectSources = (...ids: number[]) =>
  sourceRegistry.filter(source => ids.includes(source.id));

const domaines = [
  {
    id: 1,
    domainName: "Moteurs de réponse IA",
    code: "GOOGLE AI",
    category: "GOOGLE",
    titre: "Des réponses sourcées aux usages locaux",
    badge: "À SURVEILLER",
    previousBadge: null,
    editorialStatus: "ACTUALITÉ",
    subjectsCount: 2,
    description:
      "Apple annonce des liens vers les sources de presse ; ChatGPT étend la recherche d’événements et de séances aux États-Unis.",
    details: [
      "Faits : annonces du 30 novembre ; séances ajoutées le 1er décembre.",
      "Périmètre : Siri AI en bêta et indisponible dans l’UE sur les systèmes cités ; fonctions locales ChatGPT limitées aux États-Unis.",
      "Impact pour une école : une information publique datée peut préparer la découvrabilité, sans garantie de citation.",
      "Recommandation (Indicatif) : préciser dates, lieux, responsables et inscriptions ; attendre une disponibilité locale démontrée.",
    ],
    recommendationStatus: "Indicatif",
    longDescription:
      "Les moteurs de réponse élargissent à la fois leurs sources et leurs usages. Apple annonce le 30 novembre des accords avec des éditeurs de presse et précise que Siri AI affiche des liens vers les contenus utilisés. Cette annonce ne démontre pas qu’une école soit éligible à ces partenariats ; la fonction reste en bêta et indisponible dans l’Union européenne sur les systèmes cités. Dans ses notes datées, OpenAI ajoute la recherche d’événements le 30 novembre, puis celle de films et séances le 1er décembre, en déploiement progressif aux États-Unis. La transaction reste chez le fournisseur de billets. Pour une école, ces évolutions invitent à rendre les événements et les informations de formation explicites et vérifiables. Elles ne justifient ni une promesse de présence dans ces réponses, ni un chantier local dédié avant disponibilité. Le suivi utile portera sur les territoires effectivement servis et les liens réellement exposés.",
    sources: selectSources(3, 4),
  },
  {
    id: 2,
    domainName: "Zero-click et GEO",
    code: "ZERO-CLICK / GEO",
    category: "SEO",
    titre: "Mesurer la présence IA sans la confondre avec le recrutement",
    badge: "IMPORTANT",
    previousBadge: null,
    editorialStatus: "ACTUALITÉ",
    subjectsCount: 1,
    description:
      "Google ajoute clics et CTR aux rapports IA ; les thèmes de requêtes ne dévoilent pas les recherches individuelles.",
    details: [
      "Faits : clics et CTR ajoutés le 1er décembre aux rapports IA avec les impressions.",
      "Limite : groupes de requêtes et part d’impression déployés progressivement ; requêtes individuelles non exposées.",
      "Impact pour une école : distinguer visibilité, clic et résultat de recrutement.",
      "Recommandation (Immédiat) : dater l’accès aux rapports et rapprocher les mesures de résultats aval sans inventer l’attribution.",
    ],
    recommendationStatus: "Immédiat",
    longDescription:
      "Google Search Central annonce le 1er décembre l’ajout de clics et de taux de clic aux rapports de performance de ses fonctionnalités IA. Les impressions restent une métrique distincte. Des groupes de requêtes proches sémantiquement et une part d’impression par groupe sont annoncés en déploiement progressif ; les requêtes individuelles demeurent masquées pour des raisons de confidentialité. Pour une école, le fait nouveau est la possibilité de séparer une partie de la visibilité IA de la recherche habituelle, pas l’apparition d’une mesure complète du parcours de recrutement. Une impression ne démontre ni la qualité d’une citation ni une candidature. Le reporting doit conserver la date d’accès, le périmètre et les unités d’origine, puis suivre séparément les visites utiles, contacts et candidatures. L’annonce Google commune aux deux collectes n’est publiée qu’ici. Les ratios d’un réseau de sites commercial ne sont pas retenus comme référence sectorielle.",
    sources: selectSources(5),
  },
  {
    id: 3,
    domainName: "Données structurées et accès des robots",
    code: "SCHEMA / ACCÈS",
    category: "SEO",
    titre: "Robots : la documentation est corrigée, pas le comportement",
    badge: "À SURVEILLER",
    previousBadge: null,
    editorialStatus: "ACTUALITÉ",
    subjectsCount: 2,
    description:
      "Google corrige robots.txt le 2 décembre et reclassifie Storebot le 4 ; aucune évolution du comportement des robots n’est annoncée.",
    details: [
      "Faits : changelog officiel des 2 et 4 décembre ; gestion des erreurs robots.txt corrigée et Storebot reclassé parmi les crawlers particuliers.",
      "Statut : corrections de documentation ; Google précise que le comportement des crawlers ne change pas.",
      "Impact pour une école : la disponibilité de robots.txt reste un contrôle utile ; le cas Storebot est marchand, sans extension présumée aux admissions.",
      "Recommandation (Indicatif) : surveiller erreurs et indisponibilités ; vérifier les procédures Storebot seulement si un service marchand est concerné.",
    ],
    recommendationStatus: "Indicatif",
    longDescription:
      "Le changelog officiel Google corrige le 2 décembre la documentation de robots.txt : HTTP 429 rejoint le traitement des erreurs serveur, le cas des erreurs sans cache est précisé et les erreurs DNS ou réseau sont clarifiées. Google indique explicitement que le comportement de ses crawlers ne change pas ; il corrige le texte pour refléter le fonctionnement réel et la norme. Le 4 décembre, Storebot-Google est déplacé des crawlers communs aux crawlers particuliers. Les références de vérification IP et DNS associées sont corrigées. Ce robot explore des services marchands sous accords Merchant Center : ce cas ne s’étend ni à tous les robots Google ni aux admissions. Pour une école, surveiller la disponibilité du fichier et les erreurs demeure utile. Le seul reclassement documentaire ne justifie aucune modification générale des règles. Une procédure Storebot ne doit être revue que si un périmètre marchand applicable est confirmé en privé.",
    sources: selectSources(6),
  },
  {
    id: 4,
    domainName: "CMS et socle technique",
    code: "CMS / SOCLE",
    category: "ARCHI",
    titre:
      "Traduction IA : vérifier les droits ; candidate CMS : tester à part",
    badge: "IMPORTANT",
    previousBadge: null,
    editorialStatus: "SUIVI",
    subjectsCount: 2,
    description:
      "Un correctif Drupal du 2 décembre invite à vérifier droits et envoi des contenus ; la candidate WordPress du 1er reste réservée aux tests.",
    details: [
      "Faits : Drupal publie le 2 décembre un correctif pour une extension de traduction IA ; vérifier en privé si elle est présente.",
      "SUIVI : WordPress publie réellement une candidate le 1er décembre, avec corrections ; la sortie stable prévue le 8 n’est pas acquise.",
      "Impact pour une école : conserver les droits sur les contenus avant tout envoi à un service externe ; aucune utilisation locale n’est présumée.",
      "Recommandation (Immédiat / Règle de conception) : vérifier l’inventaire et appliquer le correctif si concerné ; tester la candidate hors production et attendre la stable.",
    ],
    recommendationStatus: "Immédiat / Règle de conception",
    longDescription:
      "Drupal publie le 2 décembre un avis et un correctif concernant une extension contribuée de traduction IA. Le contrôle des droits sur les contenus et leur envoi au service externe configuré sont concernés ; un rôle autorisé à traduire est nécessaire. Il ne s’agit pas du cœur du CMS et aucun usage ni incident local n’est établi. Pour une école, vérifier en privé l’inventaire, les droits éditoriaux et le correctif applicable avant d’envoyer des contenus à une IA. Le second fait est un SUIVI : WordPress publie réellement une candidate le 1er décembre, après le calendrier présenté en S49. Le logiciel reste en développement et l’éditeur déconseille les tests en production. La sortie stable du 8 décembre demeure prévue, non acquise. Séparer inventaire et correction conditionnelle du contrôle de compatibilité ; ce dernier doit rester isolé. Aucun numéro de version, composant utilisé ou configuration d’une école n’est exposé.",
    sources: selectSources(7, 15),
  },
  {
    id: 5,
    domainName: "Data first-party, consentement, navigateurs",
    code: "CDP / DATA",
    category: "CDP",
    titre: "Contrôler les formulaires dès la frappe",
    badge: "CRITIQUE",
    previousBadge: null,
    editorialStatus: "ACTUALITÉ",
    subjectsCount: 1,
    description:
      "Huit établissements américains observés transmettaient des identifiants hachés avant validation du formulaire.",
    details: [
      "Faits : recherche publiée le 3 décembre ; TechCrunch reproduit le mécanisme avec des données factices.",
      "Limite : échantillon américain non représentatif ; rapprochement avec les comptes de plateforme non démontré.",
      "Impact pour une école : candidature, inscription, contact ou don doivent être testés avant même l’envoi.",
      "Recommandation (Immédiat) : bloquer les tags non nécessaires et vérifier les états de consentement avec des données factices.",
    ],
    recommendationStatus: "Immédiat",
    longDescription:
      "Une recherche publiée le 3 décembre décrit des envois d’identifiants hachés vers des plateformes publicitaires sur huit banques ou coopératives de crédit américaines. Les données pouvaient quitter le navigateur pendant la saisie, avant validation du formulaire. TechCrunch a reproduit le mécanisme avec une demande factice et rapporte qu’un établissement a suspendu sa collecte après signalement. La recherche prouve des transmissions, mais pas le rapprochement effectif de chaque visite avec un compte de plateforme. Elle n’établit aucun incident dans une école française. Le risque est néanmoins directement pertinent pour les candidatures, inscriptions, contacts et dons : le bouton d’envoi ne constitue pas à lui seul une frontière de protection. Un contrôle sous trente jours est recommandé avec des données factices et plusieurs états de consentement. Le hachage ne doit pas être considéré comme une anonymisation par défaut. Le badge CRITIQUE exprime cette urgence de vérification, sans qualifier juridiquement les sites observés.",
    sources: selectSources(1, 2),
  },
  {
    id: 6,
    domainName: "Mesure et attribution",
    code: "MESURE",
    category: "MESURE",
    titre: "Adresses IP : préparer l’échéance annoncée du 1er février",
    badge: "IMPORTANT",
    previousBadge: null,
    editorialStatus: "ACTUALITÉ",
    subjectsCount: 1,
    description:
      "PPC Land rapporte un usage publicitaire des IP issues d’Analytics par les comptes Ads liés à partir du 1er février 2027.",
    details: [
      "Faits : article du 3 décembre citant un e-mail du 2 décembre ; périmètre EEE, Royaume-Uni et Suisse.",
      "Réserve : la FAQ officielle consultée confirme un cadre général, pas cette date opérationnelle.",
      "Impact pour une école : inventorier les liaisons et vérifier information, consentement et périmètre des KPI.",
      "Recommandation (Contractuel) : faire confirmer le message applicable aux comptes concernés et préparer une revue avant l’échéance annoncée.",
    ],
    recommendationStatus: "Contractuel",
    longDescription:
      "PPC Land publie le 3 décembre un e-mail de service Google Analytics daté du 2 décembre. Selon ce message, les adresses IP collectées par Analytics ou Firebase pourront être utilisées pour la mesure et la personnalisation publicitaires dans les comptes Google Ads liés à partir du 1er février 2027. Le périmètre annoncé couvre l’Espace économique européen, le Royaume-Uni et la Suisse. Cette date n’apparaît pas dans la FAQ officielle lue par le collecteur ; elle reste donc une échéance rapportée, à confirmer dans les communications applicables aux comptes concernés. La FAQ non datée est conservée comme contrôle, sans compter comme actualité. Pour une école, il faut inventorier les liaisons, identifier les signaux transmis et faire examiner l’information ainsi que le consentement. Aucun gain d’attribution n’est démontré. Un changement de périmètre devra être annoté dans les tableaux de bord, et non interprété automatiquement comme une amélioration de performance.",
    sources: selectSources(8),
  },
  {
    id: 7,
    domainName: "UX conversationnelle et web agentique",
    code: "UX",
    category: "UX",
    titre: "Un agent doit savoir rendre la main",
    badge: "IMPORTANT",
    previousBadge: null,
    editorialStatus: "ACTUALITÉ",
    subjectsCount: 1,
    description:
      "Un essai d’achat agentique échoue à finaliser une commande ; vérifications et données sensibles exigent l’humain.",
    details: [
      "Faits : un test rapporte 16 minutes de navigation, demandes de vérification et intervention humaine, puis un échec.",
      "Limite : un essai ultérieur est donné comme réussi ; aucun taux de réussite général n’est mesuré.",
      "Impact pour une école : authentification, inscription et paiement exigent une reprise manuelle intelligible.",
      "Recommandation (Immédiat) : prévoir points d’arrêt, messages d’état, journal des actions et parcours stable de secours.",
    ],
    recommendationStatus: "Immédiat",
    longDescription:
      "Le 3 décembre, The Verge publie un test d’agent d’achat sur le web. La comparaison de produits fonctionne, mais la finalisation entraîne des demandes de vérification répétées, une intervention humaine pour une donnée de paiement et un échec après seize minutes de navigation. L’article rapporte également un essai ultérieur réussi : il ne permet donc pas de calculer un taux de succès ni de conclure à l’échec général du shopping agentique. Pour une école, l’intérêt est surtout une règle de conception. Un assistant ne doit pas masquer les étapes engageantes d’une inscription, d’une authentification ou d’un paiement. Il doit annoncer son état, demander une confirmation claire et laisser reprendre un parcours manuel stable. Le journal des actions aide à comprendre les incidents sans supposer une autonomie complète. L’étude de cas promotionnelle sur une interface adaptative est écartée ; aucune performance d’accessibilité ou de conversion n’est ajoutée à partir de cette promesse.",
    sources: selectSources(9),
  },
  {
    id: 8,
    domainName: "IA en production et gouvernance",
    code: "IA",
    category: "IA",
    titre: "Interdictions explicites, responsabilités humaines",
    badge: "CRITIQUE",
    previousBadge: null,
    editorialStatus: "ACTUALITÉ",
    subjectsCount: 2,
    description:
      "Les nouvelles interdictions de l’article 5 s’appliquent depuis le 2 décembre, sous conditions ; les agents de code restent à superviser.",
    details: [
      "Faits : le texte modificatif de juillet prévoit au 2 décembre l’application de nouvelles interdictions ; la Commission actualise sa présentation ce jour.",
      "Portée : conditions de mise sur le marché et usage volontaire par un déployeur sont distincts ; pas d’interdiction générale d’utiliser une IA licite.",
      "Impact pour une école : qualifier les usages de génération et le signalement ; l’interview sur le code ne constitue pas une preuve de productivité.",
      "Recommandation (Immédiat) : faire valider les rôles et usages concernés avec le juridique ; maintenir tests et revue humaine du code sensible.",
    ],
    recommendationStatus: "Immédiat",
    longDescription:
      "Le modificatif de l’AI Act publié en juillet ajoute à l’article 5 des interdictions relatives aux contenus intimes non consentis représentant une personne identifiable et aux contenus d’abus sexuel d’enfants. L’article 113 modifié fixe leur application au 2 décembre 2026 : c’est le fait nouveau, distinct du délai de marquage traité en S49. Le texte sépare les conditions de mise sur le marché et l’usage volontaire du système par un déployeur pour produire ces contenus. Il n’interdit pas par défaut l’usage licite général d’un outil de génération ; les conditions et exceptions doivent être qualifiées. Pour une école, examiner les usages accessibles, responsabilités et signalements avec le conseil juridique, sans supposer d’incident. Cette analyse reste indicative. Une interview TechCrunch du 2 décembre rappelle aussi le besoin de contexte et de revue des agents de code. Son intervenant a un intérêt commercial ; aucun gain de productivité n’est mesuré. Conserver tests, droits limités et retour arrière avant production.",
    sources: selectSources(10, 11, 16),
  },
  {
    id: 9,
    domainName: "Innovation marketing et plateformes publicitaires",
    code: "INNOVATION MKT",
    category: "INNOV MKT",
    titre: "Automatiser sans inventer l’attribution",
    badge: "IMPORTANT",
    previousBadge: null,
    editorialStatus: "ACTUALITÉ",
    subjectsCount: 2,
    description:
      "Une enquête signale des pertes de requêtes ; un agent publicitaire lance des campagnes sans KPI indépendant publié.",
    details: [
      "Faits : 39 % déclarent perdre des données de requêtes dans l’enquête américaine publiée le 3 décembre.",
      "Périmètre : 350 décideurs de mesure, terrain du 30 juillet au 19 août, structures à au moins 1 million de dollars de budget annuel.",
      "Impact pour une école : distinguer conversion observée, source transmise, déclarée et inconnue.",
      "Recommandation (Règle de conception) : ne pas réallouer au seul dernier clic ; encadrer tout pilote publicitaire par budget, validation et arrêt.",
    ],
    recommendationStatus: "Règle de conception",
    longDescription:
      "L’IAB publie le 3 décembre une enquête menée auprès de trois cent cinquante décideurs de la mesure aux États-Unis, dans des structures disposant d’au moins un million de dollars de budget publicitaire annuel. Le terrain va du 30 juillet au 19 août. Trente-neuf pour cent des répondants déclarent perdre des données de requêtes de recherche dans le contexte de la découverte par chat IA. Ce résultat déclaratif n’est ni une mesure de causalité ni une référence représentative d’une école française. Il invite à séparer conversion observée, source transmise, source déclarée et zone inconnue. Le même jour, TechCrunch rapporte un agent qui crée, exécute et optimise des campagnes Google Ads pour les clients d’une plateforme de création de sites. Aucun résultat indépendant n’est publié. Pour une école, un éventuel pilote réclame des budgets plafonnés, une validation humaine et des critères d’arrêt, sans promesse de retour sur investissement.",
    sources: selectSources(12, 13),
  },
];

const actions = [
  {
    id: 1,
    type: "CONTRÔLE",
    titre:
      "Tester les formulaires dès la frappe, avec données factices et états refuser/accepter/retirer ; bloquer les tags non nécessaires. Statut : Immédiat.",
    domaine: "CDP / DATA",
    responsable: "Web, admissions, référent protection des données",
    echeance: "18 décembre 2026",
    recommendationStatus: "Immédiat",
  },
  {
    id: 2,
    type: "CONTRÔLE",
    titre:
      "Qualifier les usages concernés par les nouvelles interdictions de l’article 5 ; formaliser responsabilité et signalement avec le juridique. Statut : Immédiat.",
    domaine: "IA",
    responsable: "Direction, référent IA, juridique",
    echeance: "11 décembre 2026",
    recommendationStatus: "Immédiat",
  },
  {
    id: 3,
    type: "CONTRÔLE",
    titre:
      "Activer une vue séparée des impressions, clics et CTR IA dès accès ; relever la date et le périmètre. Statut : Immédiat.",
    domaine: "ZERO-CLICK / GEO",
    responsable: "SEO, marketing, data",
    echeance: "18 décembre 2026, sous réserve d’accès",
    recommendationStatus: "Immédiat",
  },
  {
    id: 4,
    type: "CADRAGE",
    titre:
      "Mettre à jour dates, lieux, horaires, accessibilité et liens d’inscription des événements publics. Statut : Règle de conception.",
    domaine: "GOOGLE AI",
    responsable: "Communication, admissions, web",
    echeance: "15 janvier 2027",
    recommendationStatus: "Règle de conception",
  },
  {
    id: 5,
    type: "CONTRÔLE",
    titre:
      "Vérifier en privé droits et correctif de traduction IA si concerné ; tester la candidate CMS hors production, sans anticiper la stable. Statut : Immédiat / Règle de conception.",
    domaine: "CMS / SOCLE",
    responsable: "Web, exploitation, responsables éditoriaux",
    echeance:
      "11 décembre 2026 pour l’inventaire et le correctif applicable ; candidate hors production seulement",
    recommendationStatus: "Immédiat / Règle de conception",
  },
  {
    id: 6,
    type: "CADRAGE",
    titre:
      "Inventorier les liaisons Analytics–Ads et faire valider données, information et consentement ; confirmer la date applicable. Statut : Contractuel.",
    domaine: "MESURE",
    responsable: "Data, marketing, juridique, référent protection des données",
    echeance: "15 janvier 2027, avant le 1er février annoncé",
    recommendationStatus: "Contractuel",
  },
  {
    id: 7,
    type: "CONTRÔLE",
    titre:
      "Tester les points d’arrêt humains, messages d’état et reprise manuelle des parcours agentiques. Statut : Immédiat.",
    domaine: "UX",
    responsable: "UX, web, admissions",
    echeance: "15 janvier 2027",
    recommendationStatus: "Immédiat",
  },
  {
    id: 8,
    type: "CADRAGE",
    titre:
      "Séparer les sources connues et inconnues dans le reporting ; n’autoriser un pilote publicitaire qu’avec budget plafonné, journal et arrêt. Statut : À arbitrer.",
    domaine: "INNOVATION MKT",
    responsable: "Marketing, data, achats",
    echeance: "31 janvier 2027",
    recommendationStatus: "À arbitrer",
  },
];
const signauxEmergents = [
  {
    titre: "Mesure GEO par thèmes, pas par requêtes individuelles",
    description:
      "Les groupes et la part d’impression annoncés sont à vérifier lors de leur disponibilité effective ; ils ne reconstituent pas le parcours complet. Indicateur : Disponibilité réelle des rapports, thèmes et part d’impression dans les comptes concernés.",
    horizon: "1–3 mois",
  },
  {
    titre: "Découverte locale conversationnelle",
    description:
      "Événements et séances arrivent dans un déploiement américain ; suivre un fait d’ouverture locale plutôt que supposer la disponibilité française. Indicateur : Territoires et langues effectivement ouverts aux événements et séances.",
    horizon: "3–6 mois, selon annonce locale",
  },
  {
    titre: "Les parcours agentiques restent hybrides",
    description:
      "L’authentification et les étapes engageantes imposent des interventions humaines ; demander des tests multi-sites avant de parler de fiabilité générale. Indicateur : Tests indépendants multi-sites, reprises manuelles et confirmations d’actions sensibles.",
    horizon: "Avant pilote, puis 1–3 mois",
  },
  {
    titre: "La mesure publicitaire suit le trajet des signaux",
    description:
      "L’échéance IP rapportée appelle une confirmation de compte et une revue des liaisons, pas une promesse d’attribution améliorée. Indicateur : Communication applicable aux comptes et date confirmée du partage IP Analytics–Ads.",
    horizon: "Avant le 1er février 2027 annoncé",
  },
  {
    titre: "Création de site et achat média se rapprochent",
    description:
      "L’agent publicitaire annoncé invite à surveiller ouverture externe, garde-fous et résultats indépendants ; rien ne prouve un gain à ce stade. Indicateur : Ouverture externe, plafonds, validations et résultats indépendants de campagne.",
    horizon: "2027, sans engagement à ce stade",
  },
];
const tendancesPassees = [
  {
    titre: "Une citation n’est pas une candidature",
    description:
      "Les nouveaux rapports rendent visible une partie du parcours, sans abolir la séparation entre impression, clic et conversion. Mémoire issue du suivi CTR et visibilité de S47–S49, pas une nouvelle statistique.",
  },
  {
    titre: "Un calendrier annoncé n’est pas une sortie stable",
    description:
      "Le calendrier CMS de S49 reste une prévision ; la publication d’une candidate est un fait distinct et les tests doivent rester isolés.",
  },
  {
    titre: "Le consentement se vérifie dans les flux",
    description:
      "La frontière de protection se contrôle dès la frappe et selon les choix de l’usager, pas uniquement dans le texte d’une bannière.",
  },
  {
    titre: "L’autonomie utile reste réversible",
    description:
      "Reprise manuelle, confirmations et responsabilités demeurent des conditions de conception ; un test individuel ne fournit pas un taux de fiabilité.",
  },
  {
    titre: "La gouvernance IA sépare faits, droit et conseil",
    description:
      "Le délai de marquage article 50 traité en S49 reste distinct des nouvelles interdictions article 5 appliquées en S50 ; qualifier les rôles et exceptions avec le juridique.",
  },
  {
    titre: "Les cas historiques ne reviennent pas comme nouveautés",
    description:
      "Les cas Currys de S43 et Chili’s de S42 restent des repères historiques du brief. Aucune période ni aucun KPI n’est reconstruit ou réutilisé en S50.",
  },
];

export const veilleS50 = {
  week: 50,
  year: 2026,
  publicationDate: "7 décembre 2026",
  collectionWindow:
    "30 novembre au 7 décembre 2026 inclus — clôture à 06 h 21 Europe/Paris",
  shareDescription:
    "Pour une école : contrôler les formulaires dès la saisie, mesurer la visibilité IA et préparer les changements de mesure ; S50, neuf domaines et Bonus Digit.",
  signalMajeur: {
    label: "SIGNAL MAJEUR DE LA SEMAINE",
    title: "Avant « Envoyer », les données peuvent déjà être parties",
  },
  statDominante: {
    chiffre: "8",
    titre: "établissements américains observés",
    description:
      "Une recherche publiée le 3 décembre a observé, sur huit banques ou coopératives de crédit américaines, la transmission d’identifiants hachés à des plateformes publicitaires avant l’envoi des formulaires ; TechCrunch a reproduit le mécanisme avec des données factices. Pour une école, l’urgence est de tester les parcours de candidature et d’inscription dès la frappe, sans présumer qu’ils présentent ce problème. Le hachage ne doit pas être assimilé par défaut à une anonymisation, et le rapprochement effectif avec des comptes de plateforme n’est pas démontré.",
    source: selectSources(1)[0],
  },
  syntheseExecutive:
    "Le web de recrutement doit être lisible par les moteurs de réponse et rester utilisable quand un agent échoue. Google annonce des métriques séparées pour ses fonctionnalités IA, mais leur disponibilité progressive ne permet pas de reconstruire toutes les recherches ni les candidatures. Côté data, les formulaires deviennent le premier point de contrôle : des champs peuvent quitter le navigateur avant validation, même sous forme hachée. Un usage publicitaire des adresses IP européennes issues d’Analytics est annoncé pour le 1er février 2027 par un e-mail rapporté par la presse spécialisée, sans confirmation publique de cette date dans la FAQ consultée. La gouvernance IA doit distinguer les interdictions désormais applicables selon le texte juridique des simples recommandations de supervision des agents de code. En innovation marketing, une enquête déclarative américaine signale des pertes de données de requêtes, tandis qu’un nouvel agent publicitaire reste sans performance indépendante publiée. La priorité n’est donc pas d’automatiser davantage, mais de préserver consentement, traçabilité, reprise humaine et comparabilité des mesures.",
  domaines,
  measurement: undefined,
  caseStudies: [],
  bonus: {
    id: 10,
    label: "BONUS #10 — ROBOTIQUE ET FUTUR",
    code: "FUTURISTE",
    titre: "Digit rejoint une équipe robotique d’inspection",
    badge: "BONUS",
    previousBadge: null,
    editorialStatus: "ANNONCÉ — INTÉGRATION ET TESTS À VENIR",
    chiffre: "18 mois",
    statLabel: "durée annoncée du contrat d’intégration",
    description:
      "Le 3 décembre, un contrat de 18 mois a été annoncé pour intégrer l’humanoïde Digit à une équipe d’inspection d’aéronefs comprenant drones et robots quadrupèdes. Le programme porte sur l’intégration et les tests, pas sur un déploiement opérationnel achevé. Pour une école, il offre un exemple concret de répartition des tâches et de supervision humaine en robotique multi-agents. Aucune mesure indépendante de performance ni protocole d’essai public n’est établi dans la preuve retenue. Les promesses de réduction du temps ne deviennent donc pas un résultat. Ce qu’on en retient : l’humanoïde apparaît comme une brique spécialisée d’une équipe robotique, et non comme un remplaçant autonome généraliste.",
    details: [
      "Contrat d’intégration et de test annoncé, pas de déploiement final prouvé.",
      "Exemple pédagogique de flotte hétérogène sous supervision.",
      "Aucun gain de temps indépendant n’est établi.",
      "Recommandation : discuter rôles, sécurité et niveaux d’autonomie en atelier.",
    ],
    perspective:
      "Ce qu’on en retient : l’humanoïde devient une brique spécialisée d’une équipe robotique, plutôt qu’un remplaçant autonome généraliste.",
    longDescription:
      "Le 3 décembre, un contrat de 18 mois a été annoncé pour intégrer l’humanoïde Digit à une équipe d’inspection d’aéronefs comprenant drones et robots quadrupèdes. Le programme porte sur l’intégration et les tests, pas sur un déploiement opérationnel achevé. Pour une école, il offre un exemple concret de répartition des tâches et de supervision humaine en robotique multi-agents. Aucune mesure indépendante de performance ni protocole d’essai public n’est établi dans la preuve retenue. Les promesses de réduction du temps ne deviennent donc pas un résultat. Ce qu’on en retient : l’humanoïde apparaît comme une brique spécialisée d’une équipe robotique, et non comme un remplaçant autonome généraliste.",
    sources: selectSources(14),
    source: selectSources(14)[0],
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
    sources: sourceRegistry.map(s => s.nom),
    critiques: domaines
      .filter(d => d.badge === "CRITIQUE")
      .map(d => `${d.domainName} — ${d.titre}`),
    importants: domaines
      .filter(d => d.badge === "IMPORTANT")
      .map(d => `${d.domainName} — ${d.titre}`),
    actions: actions.map(a => a.titre),
    emergents: signauxEmergents.map(s => s.titre),
  },
  sources: sourceRegistry,
};
