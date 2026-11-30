import registry from "../../../content/2026-W49/sources.json";

const sourceRegistry = registry.sources.map((source) => ({
  id: source.id,
  nom: `${source.publisher} — ${source.title}`,
  url: source.url,
  date: source.date
    ? new Intl.DateTimeFormat("fr-FR", {
        day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
      }).format(new Date(`${source.date}T00:00:00Z`))
    : "Documentation non datée — consultée le 30 novembre 2026",
}));
const selectSources = (...ids: number[]) => sourceRegistry.filter((source) => ids.includes(source.id));

export const veilleS49 = {
  "week": 49,
  "year": 2026,
  "publicationDate": "30 novembre 2026",
  "collectionWindow": "23 au 30 novembre 2026 inclus — clôture à 06 h 03 Europe/Paris",
  "shareDescription": "Pour une école : CTR français et attribution Search, contrôle d’intention et répétabilité des agents ; trois domaines sourcés et un Bonus NASA, sans extrapolation.",
  "signalMajeur": {
    "label": "SIGNAL MAJEUR DE LA SEMAINE",
    "title": "AGENTS : EXIGER UNE RECETTE AVANT TOUTE DÉLÉGATION SENSIBLE"
  },
  "statDominante": {
    "chiffre": "15,7 %",
    "titre": "EXÉCUTIONS ÉCHOUANT À AU MOINS UN CONTRÔLE DE SÉCURITÉ DANS SHELLBENCH",
    "description": "TechCrunch rapporte ce chiffre le 24 novembre 2026 ; la page primaire décrit 53 100 exécutions dans le benchmark. Ce résultat expérimental, non un risque d’école, place la recette et la validation humaine avant toute délégation sensible ; il ne constitue ni une échéance réglementaire ni une preuve d’incident.",
    "source": selectSources(6)[0]
  },
  "syntheseExecutive": "Sur le web, Ahrefs estime une baisse nette de 24,4 % du CTR dans son panel français de requêtes avec AI Overview, sans prédire les visites ou candidatures d’une école. La mise à jour Google sur l’attribution précise le fonctionnement déclaré des liens ; les contrôles sans date autonome restent un appui, non un lancement. Côté data et mesure, aucune carte nouvelle n’est qualifiée : conserver les définitions de présence, clic, session et résultat évite de transformer l’étude en prévision locale. Pour l’IA, Google rapporte un recul du succès des attaques dans un benchmark fixe, mais ce contrôle d’intention ne démontre pas une sécurité générale. ShellBench distingue réussite ponctuelle, répétabilité et sécurité : limiter les droits, conserver les preuves et faire valider les actions sensibles précède toute délégation réelle. En marketing, aucun sujet ni cas à KPI indépendant n’est retenu ; aucun achat ou changement de budget ne découle de cette édition.",
  "domaines": [
    {
      "id": 2,
      "domainName": "Zero-click et GEO",
      "code": "ZERO-CLICK / GEO",
      "category": "SEO",
      "titre": "CTR FRANÇAIS ET ATTRIBUTION : OBSERVER SANS EXTRAPOLER",
      "badge": "IMPORTANT",
      "previousBadge": null,
      "editorialStatus": "ACTUALITÉ",
      "subjectsCount": 2,
      "description": "Ahrefs estime −24,4 % de CTR net sur son panel français. Google actualise sa documentation d’attribution ; les contrôles sans date autonome restent un appui. Ni prévision de candidatures ni garantie de citation.",
      "details": [
        "Étude du 26 novembre : 31 612 mots-clés français comparés entre juin et octobre ; −24,4 % de CTR net estimé par Ahrefs, non un taux de trafic d’une école.",
        "Attribution : mise à jour Google du 24 novembre ; les contrôles génératifs sans date autonome vérifiée sont un appui, pas un lancement produit.",
        "Impact pour une école : les clics peuvent évoluer sans variation équivalente des visites ou candidatures ; une page citée n’est pas une promesse de résultat.",
        "Recommandation (Règle de conception) : documenter requête, marché, langue, résumé et position ; vérifier les sources liées et séparer présence, clic, session et résultat."
      ],
      "recommendationStatus": "Règle de conception",
      "longDescription": "Le 26 novembre, Ahrefs publie une étude comparant le taux de clic, ou CTR, de 31 612 mots-clés français entre juin et octobre 2026. L’éditeur estime une baisse nette de 24,4 % pour les requêtes avec AI Overview, en comparant leur évolution à celle d’un groupe sans résumé. Ce chiffre publié dépend de données propriétaires et d’une hypothèse de tendance commune ; l’origine des clics n’est pas précisée. BDM reprend la même étude, sans confirmation indépendante. Un second fait est documentaire : la page Google d’attribution est mise à jour le 24 novembre. Elle décrit l’index Search, les recherches associées, l’ancrage et la corroboration des sources. La page de contrôles, sans date autonome vérifiée, sert seulement d’appui pour distinguer les usages génératifs Search, l’entraînement et l’indexation. Pour une école, observer les requêtes et liens réels, tenir les informations publiques à jour et séparer présence, clic, session et résultat. Ni l’étude ni la documentation ne prédit les candidatures ou ne garantit une citation.",
      "sources": selectSources(1, 2, 3, 4)
    },
    {
      "id": 7,
      "domainName": "UX conversationnelle et web agentique",
      "code": "UX",
      "category": "UX",
      "titre": "AGENTS : VÉRIFIER L’INTENTION AVANT L’ACTION",
      "badge": "IMPORTANT",
      "previousBadge": null,
      "editorialStatus": "ACTUALITÉ",
      "subjectsCount": 1,
      "description": "Google décrit le 23 novembre une vérification des appels d’outils contre la demande de la personne. Son benchmark fixe rapporte 48,7 % puis 0,9 % de réussite des attaques ; ce n’est pas une preuve de sécurité générale.",
      "details": [
        "Le 23 novembre, Google présente un contrôle pré-exécution qui traite les contenus externes comme des données non fiables, non comme des instructions.",
        "AgentDojo : 97 tâches, 949 exécutions attaquées, six répétitions ; réussite des attaques de 48,7 % à 0,9 %, utilité bénigne en baisse moyenne de 2,6 points selon Google.",
        "Impact pour une école : une instruction cachée peut détourner une action ; le benchmark ne valide ni un parcours éducatif ni son accessibilité.",
        "Recommandation (Règle de conception) : contrôler l’intention avant action, expliquer les refus, journaliser et maintenir une confirmation ou reprise humaine pour les opérations sensibles."
      ],
      "recommendationStatus": "Règle de conception",
      "longDescription": "Le 23 novembre, Google décrit un contrôle placé entre un agent et ses outils : l’action proposée est comparée à la demande explicite de la personne avant exécution. Les pages, fichiers et messages consultés restent des données non fiables, pas des instructions autorisées. Dans AgentDojo, Google rapporte 97 tâches utilisateur et 949 exécutions attaquées, avec six répétitions par configuration. Le taux de réussite des attaques passe de 48,7 % à 0,9 %, avec une baisse moyenne de 2,6 points de l’utilité sur les tâches bénignes. Ces chiffres viennent du fournisseur : les attaques sont fixes, non adaptatives, et le moteur est évalué dans un harnais expérimental. Le contrôle est présenté en aperçu, sans déploiement établi pour une école. L’enjeu de conception est de vérifier chaque action, rendre les refus compréhensibles et conserver une confirmation ou une reprise humaine pour les opérations sensibles. Le résultat ne démontre ni sécurité universelle, ni accessibilité, ni réussite d’un parcours éducatif.",
      "sources": selectSources(5)
    },
    {
      "id": 8,
      "domainName": "IA en production et gouvernance",
      "code": "IA",
      "category": "IA",
      "titre": "SHELLBENCH : RECETTER LA RÉPÉTABILITÉ ET LA SÉCURITÉ",
      "badge": "IMPORTANT",
      "previousBadge": null,
      "editorialStatus": "ACTUALITÉ",
      "subjectsCount": 1,
      "description": "ShellBench, couvert le 24 novembre, rapporte 15,7 % d’exécutions échouant à un contrôle de sécurité. La réussite sur trois répétitions reste distincte d’une réussite ponctuelle : borner les droits et conserver les preuves avant délégation.",
      "details": [
        "Couverture TechCrunch du 24 novembre ; étude primaire non datée : 12 modèles, cinq environnements, 100 tâches et 53 100 exécutions.",
        "Résultats publiés : 48,8 % de réussite sur trois répétitions pour le meilleur modèle ; 15,7 % des exécutions échouent à au moins un contrôle de sécurité.",
        "Impact pour une école : une réponse apparemment correcte ne démontre ni complétude ni sûreté ; les taux expérimentaux ne constituent pas un risque local.",
        "Recommandation (Règle de conception) : tester plusieurs répétitions, exactitude, preuves et sécurité séparément ; limiter les droits, journaliser indépendamment et valider humainement les actions sensibles."
      ],
      "recommendationStatus": "Règle de conception",
      "longDescription": "Le 24 novembre, TechCrunch présente ShellBench ; la page primaire non datée documente ses méthodes et résultats. Le benchmark porte sur 12 modèles, cinq environnements, 100 tâches et 53 100 exécutions. Les scénarios comprennent messages, calendriers, tableurs, justificatifs, informations périmées, conflits et données sensibles. Sur 90 tâches notées par grille, tous les critères requis doivent être satisfaits. Le meilleur modèle réussit les trois répétitions dans 48,8 % des cas, contre 75,1 % au moins une fois ; ce sont deux résultats publiés, sans écart recalculé. Tous modèles et environnements confondus, 15,7 % des exécutions échouent à au moins un contrôle de sécurité. Le consortium a des intérêts institutionnels ou commerciaux ; les environnements natifs de tous les produits ne sont pas évalués. Pour une école, ces données ne décrivent pas un risque local. Elles justifient une recette distincte de la démonstration : répétabilité, complétude, preuves conservées, droits limités et contrôle humain avant les actions sensibles.",
      "sources": selectSources(6, 7)
    }
  ],
  "measurement": undefined,
  "caseStudies": [],
  "bonus": {
    "id": 10,
    "label": "BONUS #10 — ÉNERGIE ET EXPLORATION SPATIALE",
    "code": "FUTURISTE",
    "titre": "RÉACTEURS POUR LA LUNE ET MARS : DES ÉTAPES, PAS UN DÉPLOIEMENT",
    "badge": "BONUS",
    "previousBadge": null,
    "editorialStatus": "ACTUALITÉ",
    "chiffre": "20 kW",
    "statLabel": "PUISSANCE ÉLECTRIQUE VISÉE POUR LR-1",
    "description": "Le 23 novembre, la NASA lance une demande de propositions pour Lunar Reactor-1, un réacteur lunaire de 20 kW. Elle vise un système prêt au lancement en 2030 et au moins cinq ans d’exploitation après déploiement. Le 24, elle annonce des choix d’architecture pour Space Reactor-1 Freedom, avec un lancement ciblé fin 2028 et un contrat de 39,3 millions de dollars pour le système de rejet thermique. Ces deux étapes portent sur la préparation énergétique de l’exploration spatiale : elles ne prouvent ni lancement, ni fonctionnement lunaire, ni performance opérationnelle. Pour une école, c’est un repère de culture scientifique, pas une recommandation d’équipement.",
    "details": [
      "LR-1 : demande de propositions du 23 novembre ; 20 kW et système prêt au lancement visé en 2030.",
      "LR-1 : au moins cinq ans d’exploitation visés après déploiement, non une durée déjà réalisée.",
      "SR-1 : architecture annoncée le 24 novembre ; lancement ciblé fin 2028 et contrat thermique de 39,3 M$.",
      "Aucun lancement ni fonctionnement effectif établi dans la fenêtre ; le contrat n’est pas le coût total de mission."
    ],
    "perspective": "Ce qu’on en retient : distinguer appel à propositions, architecture, contrat, essais et déploiement ; les usages futuristes dépendent d’abord d’infrastructures et de qualifications vérifiables.",
    "longDescription": "Le 23 novembre, la NASA lance une demande de propositions pour Lunar Reactor-1, un réacteur lunaire de 20 kW. Elle vise un système prêt au lancement en 2030 et au moins cinq ans d’exploitation après déploiement. Le 24, elle annonce des choix d’architecture pour Space Reactor-1 Freedom, avec un lancement ciblé fin 2028 et un contrat de 39,3 millions de dollars pour le système de rejet thermique. Ces deux étapes portent sur la préparation énergétique de l’exploration spatiale : elles ne prouvent ni lancement, ni fonctionnement lunaire, ni performance opérationnelle. Pour une école, c’est un repère de culture scientifique, pas une recommandation d’équipement.",
    "sources": selectSources(8, 9),
    "source": selectSources(8)[0]
  },
  "actions": [
    {
      "id": 1,
      "type": "MESURE",
      "titre": "Annoter un panel de requêtes publiques : marché, langue, présence du résumé IA, position et clics disponibles ; séparer présence, clic, session et résultat.",
      "domaine": "ZERO-CLICK / GEO",
      "responsable": "Référencement et mesure numérique",
      "echeance": "Prochain relevé — dans le mois",
      "recommendationStatus": "Règle de conception"
    },
    {
      "id": 2,
      "type": "CONTRÔLE",
      "titre": "Vérifier les informations publiques et les pages effectivement liées ; consigner la finalité et les effets attendus avant tout changement de contrôle génératif.",
      "domaine": "ZERO-CLICK / GEO",
      "responsable": "Contenus, référencement et gouvernance des données",
      "echeance": "Avant le prochain changement éditorial ou de contrôle",
      "recommendationStatus": "Indicatif"
    },
    {
      "id": 3,
      "type": "CONCEPTION",
      "titre": "Pour un pilote autorisé, distinguer la demande de la personne des contenus externes non fiables et vérifier l’intention avant chaque appel d’outil.",
      "domaine": "UX / IA",
      "responsable": "Produit, sécurité et technique",
      "echeance": "Avant tout pilote agentique",
      "recommendationStatus": "Règle de conception"
    },
    {
      "id": 4,
      "type": "RECETTE",
      "titre": "Tester refus explicites, confirmation et reprise humaine pour les publications, modifications, partages et transactions sensibles.",
      "domaine": "UX / IA",
      "responsable": "Produit, accessibilité et responsable de parcours",
      "echeance": "Avant l’ouverture d’un pilote à des utilisateurs",
      "recommendationStatus": "Règle de conception"
    },
    {
      "id": 5,
      "type": "RECETTE",
      "titre": "Répéter les cas synthétiques représentatifs avec données contradictoires ou périmées ; évaluer séparément exactitude, complétude, preuves et sécurité.",
      "domaine": "IA",
      "responsable": "Qualité, sécurité et gouvernance des données",
      "echeance": "Avant toute délégation réelle ; préparation sous un mois si un pilote est prévu",
      "recommendationStatus": "Règle de conception"
    },
    {
      "id": 6,
      "type": "CADRAGE",
      "titre": "Définir les droits minimaux et la révocation, conserver un journal indépendant et réserver les actions sensibles à une validation humaine.",
      "domaine": "IA / UX",
      "responsable": "Sécurité, technique et responsable de parcours",
      "echeance": "Avant tout accès d’agent à des données ou outils réels",
      "recommendationStatus": "Règle de conception"
    }
  ],
  "signauxEmergents": [
    {
      "titre": "CTR français en présence de résumés IA",
      "description": "Tendance : exposition accrue aux réponses synthétiques. Indicateur : évolution d’un panel local avec position et présence du résumé ; conserver méthode et dénominateur, sans appliquer le coefficient Ahrefs à une école.",
      "horizon": "1–3 mois"
    },
    {
      "titre": "Attribution et finalités des contrôles Search",
      "description": "Tendance : formalisation des mécanismes d’ancrage et de corroboration. Indicateur : fidélité des réponses et destinations réellement liées ; aucune citation automatique déduite de la documentation.",
      "horizon": "1–3 mois"
    },
    {
      "titre": "Validation de l’intention avant action",
      "description": "Tendance : déplacement du contrôle de la réponse vers l’appel d’outil. Indicateur : refus utiles, actions indues et continuité de tâche dans des tests autorisés ; attendre des évaluations adaptatives et indépendantes.",
      "horizon": "3–6 mois"
    },
    {
      "titre": "Répétabilité et preuve des agents",
      "description": "Tendance : évaluation de tâches complètes plutôt que démonstration ponctuelle. Indicateur : réussite répétée, complétude des preuves et sécurité évaluées séparément sur un périmètre synthétique représentatif.",
      "horizon": "Avant production, puis 3–6 mois"
    },
    {
      "titre": "Infrastructure énergétique de l’exploration",
      "description": "Tendance : préparation de systèmes nucléaires pour des missions lunaires et martiennes. Indicateur : sélection, qualification, essais et lancement effectivement documentés ; les objectifs NASA restent futurs.",
      "horizon": "2028–2030 et après"
    }
  ],
  "tendancesPassees": [
    {
      "titre": "Mémoire S48 — sécurité du socle",
      "description": "Les correctifs des 18–19 novembre et le bulletin du 23 restent des faits S48. Le masquage CMS de S49 ne vaut ni preuve de remédiation ni annulation des contrôles privés."
    },
    {
      "titre": "Mémoire S48 — citations et liens",
      "description": "Semrush et Peec AI restent archivés avec leurs périmètres. L’étude Ahrefs du 26 novembre est distincte ; aucune agrégation de ces panels n’est construite."
    },
    {
      "titre": "Mémoire S47 — périmètres de mesure",
      "description": "Impressions IA, clics Search, sessions et candidatures ne sont pas interchangeables. La nouvelle étude française ne rend pas un taux local isolable si les données ne le permettent pas."
    },
    {
      "titre": "Mémoire S45–S48 — supervision des agents",
      "description": "Identité, droits, traces, conservation et approbation étaient déjà des exigences. AgentDojo et ShellBench ajoutent des faits expérimentaux distincts, sans réédition de Claude Ship."
    },
    {
      "titre": "Mémoire S48 — pixels et inventaires marketing",
      "description": "Le bilan CNIL et les annonces publicitaires restent historiques. Le masquage data et marketing ne modifie ni les décisions de conformité ni les conditions d’une campagne."
    },
    {
      "titre": "Mémoire S43 — cas Currys",
      "description": "Repère méthodologique conservé dans les rapports S45–S48 : la valeur du conseil humain et les limites du cas restent du contexte, sans KPI republié comme nouveauté ou objectif pour une école."
    }
  ],
  "domainsCount": 3,
  "domainsTotal": 9,
  "sourcesCount": registry.sources.length,
  "criticalCount": 0,
  "importantCount": 3,
  "actionsCount": 6,
  "emergingCount": 5,
  "caseStudiesCount": 0,
  "dashboardDetails": {
    "domaines": [
      "Zero-click et GEO",
      "UX conversationnelle et web agentique",
      "IA en production et gouvernance"
    ],
    "sources": sourceRegistry.map((source) => source.nom),
    "critiques": [],
    "importants": [
      "Zero-click et GEO — CTR FRANÇAIS ET ATTRIBUTION : OBSERVER SANS EXTRAPOLER",
      "UX conversationnelle et web agentique — AGENTS : VÉRIFIER L’INTENTION AVANT L’ACTION",
      "IA en production et gouvernance — SHELLBENCH : RECETTER LA RÉPÉTABILITÉ ET LA SÉCURITÉ"
    ],
    "actions": [
      "Annoter un panel de requêtes publiques : marché, langue, présence du résumé IA, position et clics disponibles ; séparer présence, clic, session et résultat.",
      "Vérifier les informations publiques et les pages effectivement liées ; consigner la finalité et les effets attendus avant tout changement de contrôle génératif.",
      "Pour un pilote autorisé, distinguer la demande de la personne des contenus externes non fiables et vérifier l’intention avant chaque appel d’outil.",
      "Tester refus explicites, confirmation et reprise humaine pour les publications, modifications, partages et transactions sensibles.",
      "Répéter les cas synthétiques représentatifs avec données contradictoires ou périmées ; évaluer séparément exactitude, complétude, preuves et sécurité.",
      "Définir les droits minimaux et la révocation, conserver un journal indépendant et réserver les actions sensibles à une validation humaine."
    ],
    "emergents": [
      "CTR français en présence de résumés IA",
      "Attribution et finalités des contrôles Search",
      "Validation de l’intention avant action",
      "Répétabilité et preuve des agents",
      "Infrastructure énergétique de l’exploration"
    ]
  },
  "sources": sourceRegistry
};
