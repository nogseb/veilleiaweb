import registry from "../../../content/2026-W51/sources.json";

const sourceRegistry = registry.sources.map(source => ({
  id: source.id,
  nom: `${source.publisher} — ${source.title}`,
  url: source.url,
  date: new Intl.DateTimeFormat("fr-FR", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  }).format(new Date(`${source.date}T00:00:00Z`)),
}));
const selectSources = (...ids: number[]) => sourceRegistry.filter(source => ids.includes(source.id));
const editorial = {
  "week": 51,
  "year": 2026,
  "publicationDate": "14 décembre 2026",
  "collectionWindow": "7 au 14 décembre 2026 inclus — collecte reçue le 14 à 06 h 17 Europe/Paris",
  "shareDescription": "Pour une école : mesurer les clics IA, vérifier les formulaires et maîtriser les agents ; S51, huit domaines et un Bonus lunaire.",
  "signalMajeur": {
    "label": "SIGNAL MAJEUR DE LA SEMAINE",
    "title": "La part d’impressions IA ne suffit pas à piloter le recrutement"
  },
  "statDominante": {
    "chiffre": "1,46 %",
    "titre": "CTR des liens AI Search dans un échantillon de 52 sites",
    "description": "L’analyse publiée le 7 décembre porte sur le 31 août–30 novembre 2026 : le CTR des liens AI Search atteint 1,46 %, contre 1,79 % hors AI. La hausse de part d’impressions provient en partie de la baisse des impressions non-AI ; l’échantillon n’est pas représentatif d’une école. Sous trente jours, séparer impressions, clics et CTR disponibles, puis corriger les défauts des pages prioritaires.",
    "sourceId": 2
  },
  "syntheseExecutive": "Le web de recrutement demande une mesure séparée des impressions et des clics IA : l’analyse de 52 sites montre pourquoi une part croissante peut masquer un dénominateur en baisse. Le diagnostic GEO privilégie des corrections limitées de pages utiles, avec des résultats encore expérimentaux. Côté socle, le correctif des soumissions impose une vérification privée de configuration, tandis que la sortie stable du CMS demande une qualification en préproduction. Côté data, l’enquête américaine GPC invite à contrôler la préférence navigateur avant les tags, sans nouvelle obligation française démontrée. L’IA contextuelle dans Chrome renforce le besoin de visibilité et de confirmation ; l’intégration d’un modèle tiers chez Microsoft appelle une revue des droits et de la localisation. En innovation marketing, la trajectoire d’achat média agentique reste un objectif sous supervision, sans KPI indépendant. La priorité éditoriale est de tester les flux et les contrôles existants avant tout nouveau pilote, sans modifier les règles d’attribution sur une piste non confirmée.",
  "domaines": [
    {
      "id": 1,
      "domainName": "Moteurs de réponse IA",
      "code": "GOOGLE AI",
      "category": "GOOGLE",
      "titre": "Business Agents : un lien partageable, un accès encore américain",
      "badge": "À SURVEILLER",
      "previousBadge": null,
      "editorialStatus": "SUIVI",
      "subjectsCount": 1,
      "description": "OpenAI ajoute le 7 décembre un lien direct vers les Business Agents. Le périmètre publié reste celui d’entreprises éligibles aux États-Unis.",
      "details": [
        "Faits : mise à jour officielle du 7 décembre ; le lien se partage depuis Business Hub.",
        "Périmètre : entreprises éligibles de l’e-commerce et des services en ligne aux États-Unis ; l’accès d’une école en France n’est pas établi.",
        "Impact pour une école : suivre les conditions de représentation d’une organisation dans ChatGPT avant d’envisager un agent dédié.",
        "Recommandation (Contractuel) : vérifier mensuellement pays, catégories et conditions de données ; n’engager aucun déploiement avant confirmation applicable."
      ],
      "recommendationStatus": "Contractuel",
      "longDescription": "La mise à jour du 7 décembre permet aux entreprises de diffuser un lien direct vers leur Business Agent dans ChatGPT. Le point nouveau est la distribution de la conversation, après le Business Hub déjà suivi dans les éditions précédentes. OpenAI décrit encore ces agents dans un périmètre d’entreprises éligibles de l’e-commerce et des services en ligne aux États-Unis.\n\nPour une école, l’intérêt serait de rendre une information institutionnelle maintenue par l’organisation accessible dans une conversation dédiée. La disponibilité française et l’éligibilité du secteur éducatif ne sont pas établies. La décision utile consiste donc à suivre les conditions publiées, puis à obtenir une confirmation de périmètre avant toute intégration. Préparer des informations publiques fiables reste pertinent ; transmettre un catalogue ou des données personnelles exige un cadre distinct. Aucune mesure de trafic, de satisfaction ou de recrutement n’accompagne cette mise à jour. Le suivi portera sur une extension géographique et sectorielle explicite, plutôt que sur une promesse de visibilité.",
      "sourceIds": [
        1
      ]
    },
    {
      "id": 2,
      "domainName": "Zero-click et GEO",
      "code": "ZERO-CLICK / GEO",
      "category": "SEO",
      "titre": "AI Search : suivre les clics, puis corriger les pages utiles",
      "badge": "CRITIQUE",
      "previousBadge": null,
      "editorialStatus": "SUIVI",
      "subjectsCount": 2,
      "description": "Une analyse de 52 sites distingue impressions et clics AI Search ; une étude expérimentale privilégie le diagnostic GEO ciblé.",
      "details": [
        "Faits — mesure : du 31 août au 30 novembre, le CTR des liens AI Search est de 1,46 %, contre 1,79 % hors AI dans 52 sites. Les parts sont de 16,6 % des impressions et 14,0 % des clics.",
        "Faits — diagnostic : sur 949 paires de pages, 65,5 % des défauts sont sémantiques et 23,6 % techniques. Google AI Overviews et AI Mode ne sont pas testés.",
        "Impact pour une école : les pages de formation doivent être évaluées par visibilité et clics propres ; les chiffres externes ne constituent pas une référence de recrutement. Le rapport général contient déjà l’IA : ne pas additionner les rapports.",
        "Recommandation (Immédiat / Règle de conception) : extraire les métriques séparées si disponibles, puis auditer 5–10 pages prioritaires et retester des corrections limitées."
      ],
      "recommendationStatus": "Immédiat / Règle de conception",
      "longDescription": "L’analyse publiée le 7 décembre exploite trois mois de données Search Console de 52 sites multisectoriels. Les liens présents dans AI Overviews et AI Mode affichent un CTR de 1,46 %, contre 1,79 % dans la recherche web non-AI. Les surfaces AI représentent 16,6 % des impressions et 14,0 % des clics de cet échantillon. La progression de leur part d’impressions vient en partie de la baisse des impressions non-AI. Le rapport général inclut déjà les clics et impressions IA : ne pas additionner les deux rapports. Comparer à dates et filtre identiques ; les compteurs quotidiens exacts évitent les arrondis des cartes. Dan Lauer dirige le SEO/GEO chez Walker Sands : intérêt commercial d’agence explicite, sans représentativité scolaire. Cette mesure ne couvre pas tous les effets du zero-click ni les clics perdus sur les résultats organiques situés sous une réponse IA.\n\nLe second sujet, publié le même jour, rapporte une recherche sur le diagnostic de visibilité GEO. Sur 949 paires de pages, l’alignement sémantique concentre 65,5 % des défauts classés et l’intégrité technique 23,6 %. Les expériences favorisent des corrections ciblées par rapport à une réécriture générale. Elles utilisent majoritairement des moteurs simulés et ne testent pas les surfaces IA de Google.\n\nPour une école, constituer une vue séparée des impressions, clics et CTR disponibles, avec fenêtre et dénominateur documentés. Auditer ensuite les informations manquantes, la fraîcheur et le rendu de 5–10 pages de programme, d’admission ou de frais. Corriger les défauts observés sans produire de variantes artificielles. Le badge exprime une action sous trente jours, pas une prévision de baisse de trafic.",
      "sourceIds": [
        2,
        3
      ]
    },
    {
      "id": 3,
      "domainName": "Données structurées et accès des robots",
      "code": "SCHEMA / ACCÈS",
      "category": "SEO",
      "titre": "UGC : attribuer les contributions avant de viser la visibilité",
      "badge": "À SURVEILLER",
      "previousBadge": null,
      "editorialStatus": "ACTUALITÉ",
      "subjectsCount": 1,
      "description": "Google clarifie le 11 décembre les critères UGC Fresh Data et ajoute les discussions Q&A au périmètre. Le programme vise des plateformes publiques à fort volume.",
      "details": [
        "Faits : profil public dédié facultatif, attribution persistante requise et exemples QAPage avec upvoteCount et answerCount.",
        "Périmètre : pipeline spécialisé distinct du crawling général, réservé à des contenus UGC publics ; aucune acceptation garantie.",
        "Impact pour une école : pertinence seulement pour un véritable forum ou espace Q&A public à fort volume, pas pour tout site institutionnel.",
        "Recommandation (Règle de conception / Indicatif) : prévoir URL stables, attribution et données structurées cohérentes si un tel projet existe ; ne pas créer de forum pour ce seul programme."
      ],
      "recommendationStatus": "Règle de conception / Indicatif",
      "longDescription": "Le changelog officiel du 11 décembre clarifie les critères du programme UGC Fresh Data. Une page de profil dédiée au créateur devient facultative, mais son attribution persistante reste requise. Les discussions de questions-réponses entre pairs entrent dans le périmètre, avec des exemples QAPage comportant des compteurs de votes et de réponses.\n\nLa page de détail décrit un pipeline spécialisé pour du contenu participatif tendance. Il est distinct du crawling organique général et demande des contenus publics accessibles sans connexion, des URL dédiées, une attribution, une modération et des données structurées validées. Cette page antérieure sert uniquement à préciser le périmètre de la clarification.\n\nPour une école, le signal concerne un éventuel espace communautaire public à forte activité. Il ne justifie ni de transformer les pages de programme en Q&A artificiel, ni d’ouvrir un contenu privé aux robots. À la conception d’un projet réellement participatif, vérifier la stabilité des identifiants, les droits de publication et la cohérence des compteurs avec l’interface. Le premier critère d’arbitrage reste l’utilité du service pour ses utilisateurs ; l’acceptation au programme demeure une décision de Google.",
      "sourceIds": [
        4,
        5
      ]
    },
    {
      "id": 4,
      "domainName": "CMS et socle technique",
      "code": "CMS / SOCLE",
      "category": "ARCHI",
      "titre": "Formulaires : vérifier les droits ; CMS : qualifier la stable",
      "badge": "CRITIQUE",
      "previousBadge": null,
      "editorialStatus": "SUIVI",
      "subjectsCount": 2,
      "description": "Drupal publie le 9 décembre un correctif du contrôle d’accès aux soumissions. WordPress confirme une sortie stable le 8 décembre. Les actions dépendent d’un inventaire privé.",
      "details": [
        "Faits — sécurité : un avis du 9 décembre corrige l’accès à des champs administratifs de soumissions via une API, avec modification possible lorsque l’écriture est activée.",
        "Faits — maintenance : sortie stable WordPress publiée le 8 décembre ; aucune fonctionnalité n’est détaillée faute de corps lisible dans la collecte.",
        "Impact pour une école : confidentialité et intégrité des formulaires si la configuration visée existe ; aucun outil ni incident local n’est présumé.",
        "Recommandation (Immédiat / Règle de conception) : vérifier l’inventaire et appliquer le correctif si concerné ; qualifier toute mise à jour en préproduction avec sauvegarde et retour arrière."
      ],
      "recommendationStatus": "Immédiat / Règle de conception",
      "longDescription": "L’avis Drupal du 9 décembre décrit un défaut de contrôle d’accès dans une extension de formulaires. Il exige une configuration avec API activée et un utilisateur pouvant consulter sa propre soumission. Des champs administratifs normalement masqués peuvent alors être exposés ; l’écriture par API permet aussi leur modification sans les permissions correspondantes. Les correctifs sont disponibles et l’avis ne décrit pas d’exploitation active.\n\nPour une école, la première action est de vérifier en privé si ce périmètre existe. Si oui, tester le correctif, revoir les permissions et contrôler les accès aux soumissions. Le badge CRITIQUE est une priorité éditoriale conditionnelle sous trente jours, distincte de la sévérité attribuée par l’éditeur. Les références techniques nécessaires à l’exploitation restent accessibles par la source officielle, sans publier une configuration locale.\n\nWordPress publie aussi une sortie stable le 8 décembre, après la candidate suivie en S50. Le titre et la date sont lisibles ; l’archive officielle confirme le contexte, mais le corps de l’annonce est absent de l’extraction. Aucune nouveauté fonctionnelle n’est reprise. Si le CMS est concerné, inventorier les dépendances, tester en préproduction et planifier une mise à jour réversible. Les autres socles ne sont pas présumés.",
      "sourceIds": [
        6,
        7,
        8
      ]
    },
    {
      "id": 5,
      "domainName": "Data first-party, consentement, navigateurs",
      "code": "CDP / DATA",
      "category": "CDP",
      "titre": "GPC : traiter la préférence navigateur avant les tags",
      "badge": "CRITIQUE",
      "previousBadge": null,
      "editorialStatus": "ACTUALITÉ",
      "subjectsCount": 1,
      "description": "Huit États américains et CalPrivacy annoncent les 9–10 décembre une enquête coordonnée sur les signaux de désinscription. Pour une école en France, le contrôle proposé est préventif.",
      "details": [
        "Faits : les autorités américaines contactent des entreprises dont les sites semblent ne pas traiter GPC et d’autres signaux de désinscription.",
        "Mécanisme : GPC signale une demande d’arrêt de la vente ou du partage de données ; les communiqués ne nomment pas les sites visés.",
        "Impact pour une école : vérifier la lecture de la préférence navigateur avant tout tag de partage ou de ciblage ; aucune obligation française nouvelle n’est déduite.",
        "Recommandation (Immédiat / Contractuel) : tester avec données factices et documenter la séquence signal → CMP → tags, ainsi que le périmètre géographique des contrats."
      ],
      "recommendationStatus": "Immédiat / Contractuel",
      "longDescription": "Les communiqués des 9 et 10 décembre annoncent une enquête coordonnée de huit États américains et CalPrivacy sur le traitement de Global Privacy Control et d’autres signaux universels de désinscription. GPC est un réglage ou une extension de navigateur qui transmet une demande d’arrêt de la vente ou du partage de données personnelles. Les autorités indiquent contacter des entreprises dont les sites semblent ne pas traiter ces demandes. Aucune liste de sites, volumétrie ni échéance de réponse n’est publiée.\n\nLe fait nouveau est cette campagne de contrôle, pas la création du signal. Les sources sont des communiqués institutionnels américains, sans texte législatif authentique dans le dossier retenu. Cette édition ne formule donc aucune qualification juridique d’une école française ni nouvelle obligation européenne.\n\nL’action proposée relève de la conception préventive : vérifier quand le signal est reçu, quelle décision prend la plateforme de gestion du consentement et quels tags sont alors autorisés. Utiliser des données factices et conserver le résultat par scénario. Demander aux fournisseurs le traitement documenté de la préférence et sa propagation. Le badge exprime un contrôle sous trente jours, pas une sanction ou une exposition locale avérée.",
      "sourceIds": [
        9,
        10
      ]
    },
    {
      "id": 7,
      "domainName": "UX conversationnelle et web agentique",
      "code": "UX",
      "category": "UX",
      "titre": "Skills contextuelles : rendre l’automatisation visible et stoppable",
      "badge": "CRITIQUE",
      "previousBadge": null,
      "editorialStatus": "ACTUALITÉ",
      "subjectsCount": 1,
      "description": "Google annonce le 10 décembre l’application automatique de skills dans Gemini pour Chrome. L’utilisateur conserve des contrôles par skill et des confirmations sensibles.",
      "details": [
        "Faits : déploiement sur Chrome desktop dans les régions et langues compatibles ; application selon la page et la tâche, fichiers de référence et clarification à la création.",
        "Contrôles annoncés : désactivation par skill, lancement manuel et confirmation avant certaines actions, comme envoyer un email ou ajouter un événement.",
        "Impact pour une école : vérifier les ambiguïtés de contexte et les validations sur trois parcours ; accessibilité et reprise humaine ne sont pas démontrées dans les sources.",
        "Recommandation (Immédiat / Règle de conception) : tester état actif, arrêt, confirmation et données sensibles avant d’autoriser une assistance contextuelle sur des tâches engageantes."
      ],
      "recommendationStatus": "Immédiat / Règle de conception",
      "longDescription": "Google annonce le 10 décembre que Gemini dans Chrome peut appliquer automatiquement une skill sauvegardée lorsqu’elle correspond à la page consultée et à la tâche. Le déploiement concerne Chrome desktop dans les régions et langues compatibles. L’utilisateur peut désactiver l’automatisation par skill ou lancer celle-ci manuellement. Google cite une confirmation avant l’envoi d’un email ou l’ajout d’un événement ; des fichiers de référence et des questions de clarification complètent la création. TechCrunch confirme le même mécanisme, sans test de performance indépendant.\n\nL’utilisateur peut désormais recevoir une aide sans l’invoquer au moment précis de l’action. Pour une école, les informations de programme, critères de candidature et étapes de validation doivent donc rendre le contexte explicite. Le test utile porte sur trois parcours prioritaires, avec des données factices : orientation ou contact, candidature ou rendez-vous, information personnalisée. Vérifier la skill active, l’arrêt, la confirmation et les erreurs de contexte.\n\nLes pages lues ne documentent ni une reprise humaine complète ni une accessibilité spécifique. Ces éléments sont des exigences de test, pas des capacités acquises. La disponibilité pour les comptes concernés doit être confirmée avant essai ; aucun parcours sensible ne sera confié à l’outil sur la seule annonce.",
      "sourceIds": [
        11,
        12
      ]
    },
    {
      "id": 8,
      "domainName": "IA en production et gouvernance",
      "code": "IA",
      "category": "IA",
      "titre": "Modèles tiers : vérifier accès, contrat et frontière de données",
      "badge": "CRITIQUE",
      "previousBadge": null,
      "editorialStatus": "ACTUALITÉ",
      "subjectsCount": 1,
      "description": "Microsoft documente au 9 décembre Anthropic comme sous-traitant et une option de traitement UE pour des clients éligibles. Les groupes autorisés et le routage restent à contrôler.",
      "details": [
        "Faits : intégration d’Anthropic comme sous-traitant Microsoft ; traitement dans l’EU Data Boundary pour les modèles et clients couverts.",
        "Contrôles : accès par utilisateurs/groupes et choix de modèles hébergés dans l’UE ; le flex routing peut faire sortir l’inférence de la frontière.",
        "Impact pour une école : revue administrative conditionnelle si les services concernés existent ; Microsoft indique une activation par défaut pour la plupart des clients commerciaux.",
        "Recommandation (Contractuel / Immédiat) : consigner fournisseur, accès, localisation, routage et DPA applicable avant tout envoi de données personnelles non nécessaires."
      ],
      "recommendationStatus": "Contractuel / Immédiat",
      "longDescription": "Au 9 décembre, Microsoft Learn documente Anthropic comme sous-traitant de Microsoft pour les services concernés. Des clients éligibles à l’EU Data Boundary peuvent utiliser les modèles Claude couverts avec traitement dans cette frontière. Les administrateurs peuvent limiter l’accès au fournisseur par utilisateurs ou groupes et sélectionner les modèles hébergés dans l’UE. Microsoft précise que le flex routing peut néanmoins faire sortir l’inférence de la frontière ; il doit être désactivé lorsque le besoin impose un traitement entièrement dans celle-ci.\n\nLe point opérationnel est la combinaison d’un fournisseur tiers, de droits d’accès et de paramètres de localisation. Microsoft indique que Claude est activé par défaut pour la plupart des clients commerciaux. Si une école dispose de ce périmètre, demander une revue administrative sous trente jours : groupes autorisés, modèles accessibles, localisation, routage et conditions de conservation. Vérifier avec le référent protection des données le contrat et le cas d’usage, plutôt que considérer le seul libellé UE comme une décision complète.\n\nCes affirmations décrivent les engagements et réglages Microsoft ; elles ne constituent pas un audit indépendant de sécurité ou une analyse juridique exhaustive. Aucun usage local n’est présumé. Les pistes AI Act restent hors sélection, faute de nouveau texte ou fait d’application dans la fenêtre.",
      "sourceIds": [
        13
      ]
    },
    {
      "id": 9,
      "domainName": "Innovation marketing et plateformes publicitaires",
      "code": "INNOVATION MKT",
      "category": "INNOV MKT",
      "titre": "Achat média agentique : écrire les garde-fous avant le pilote",
      "badge": "IMPORTANT",
      "previousBadge": null,
      "editorialStatus": "RATTRAPAGE",
      "subjectsCount": 1,
      "description": "Digiday rapporte le 9 décembre une trajectoire Butler/Till pour 2027 : environ 10 % des achats via agents en janvier, puis 20 % en décembre, sous supervision.",
      "details": [
        "Faits : objectifs 2027 rapportés dans l’article du 9 décembre ; extraction quotidienne des données et escalade des écarts à un humain.",
        "Périmètre : tests multi-environnements et feuille de route programmatique, social et search, avec MCP ; aucun KPI indépendant de ROAS publié.",
        "Impact pour une école : le protocole de délégation devient un critère d’achat ; les objectifs de l’agence ne sont pas des résultats à reproduire.",
        "Recommandation (Règle de conception / À arbitrer) : formaliser approbation, plafonds, droits, logs et arrêt avant tout pilote ; exiger un protocole de mesure indépendant."
      ],
      "recommendationStatus": "Règle de conception / À arbitrer",
      "longDescription": "L’article Digiday du 9 décembre rapporte une trajectoire Butler/Till d’environ 10 % des achats média via agents en janvier 2027, puis 20 % en décembre. Les déclarations proviennent du sommet tenu du 1er au 3 décembre ; la publication nouvelle est retenue comme signal de planification, pas comme lancement de plateforme pendant la fenêtre. Le dispositif décrit une collecte quotidienne, la détection d’écarts et leur escalade aux personnes responsables. Les tests couvrent plusieurs environnements publicitaires et la feuille de route inclut programmatique, social et search.\n\nPour une école, cette trajectoire ouvre une question de gouvernance fournisseur. Définir ce qu’un agent peut lire, modifier ou mettre en ligne, puis nommer la personne qui approuve les actions engageantes. Une fiche d’exigences doit prévoir des plafonds de budget, des droits limités, des logs exportables, une validation des audiences et des créations, ainsi qu’un arrêt immédiat. MCP, protocole de connexion entre outils et agents, facilite des interactions ; il ne fournit pas ces règles à lui seul.\n\nLes pourcentages sont des objectifs annoncés, sans KPI indépendant de coût ou de recrutement. Un pilote éventuel sera arbitré après cadrage et avec un protocole de comparaison défini. Aucune performance commerciale n’est attribuée à l’automatisation.",
      "sourceIds": [
        14
      ]
    }
  ],
  "caseStudies": [],
  "bonus": {
    "id": 10,
    "label": "BONUS #10 — ROBOTIQUE ET FUTUR",
    "code": "FUTURISTE",
    "titre": "Canadarm3 prépare la logistique robotique lunaire",
    "badge": "BONUS",
    "previousBadge": null,
    "editorialStatus": "ANNONCÉ — CONCEPTION ET TESTS À VENIR",
    "chiffre": "8 décembre",
    "statLabel": "annonce officielle de la réorientation",
    "description": "Le 8 décembre 2026, MDA Space annonce, avec l’autorisation de l’Agence spatiale canadienne, la réorientation des technologies Canadarm3 vers des bras robotiques pour la surface lunaire. Le programme prévoit conception, construction, intégration et tests par phases. Les fonctions annoncées couvrent la manutention de cargaisons, la manipulation de charges et le transfert d’énergie ou de données. Aucun système lunaire déployé ni résultat indépendant n’est présenté. Pour une école, le sujet peut nourrir un atelier sur la logistique spatiale et les interfaces robotiques, sans projet d’achat. Ce qu’on en retient : l’innovation se construit aussi dans les interfaces et l’intégration, avant les démonstrations opérationnelles.",
    "details": [
      "Réorientation autorisée par l’Agence spatiale canadienne, annoncée le 8 décembre.",
      "Conception, construction, intégration et tests par phases ; aucun déploiement lunaire acquis.",
      "Usage éditorial ou pédagogique, sans implication d’achat."
    ],
    "perspective": "Ce qu’on en retient : l’innovation se construit dans les interfaces et l’intégration avant les démonstrations opérationnelles.",
    "longDescription": "Le 8 décembre 2026, MDA Space annonce, avec l’autorisation de l’Agence spatiale canadienne, la réorientation des technologies Canadarm3 vers des bras robotiques pour la surface lunaire. Le programme prévoit conception, construction, intégration et tests par phases. Les fonctions annoncées couvrent la manutention de cargaisons, la manipulation de charges et le transfert d’énergie ou de données. Aucun système lunaire déployé ni résultat indépendant n’est présenté. Pour une école, le sujet peut nourrir un atelier sur la logistique spatiale et les interfaces robotiques, sans projet d’achat. Ce qu’on en retient : l’innovation se construit aussi dans les interfaces et l’intégration, avant les démonstrations opérationnelles.",
    "sourceIds": [
      15
    ],
    "sourceId": 15
  },
  "actions": [
    {
      "id": 1,
      "type": "CONTRÔLE",
      "titre": "Vérifier en privé le périmètre du correctif de formulaires ; si concerné, tester et corriger les droits d’accès aux soumissions. Statut : Immédiat.",
      "domaine": "CMS / SOCLE",
      "responsable": "Web, exploitation, référent protection des données",
      "echeance": "18 décembre 2026 pour l’inventaire ; correction sans attendre si concerné",
      "recommendationStatus": "Immédiat"
    },
    {
      "id": 2,
      "type": "CONTRÔLE",
      "titre": "Créer une vue impressions, clics et CTR AI/non-AI sans additionner les rapports, avec fenêtre et dénominateur ; auditer 5–10 pages puis retester des corrections ciblées. Statut : Immédiat / Règle de conception.",
      "domaine": "ZERO-CLICK / GEO",
      "responsable": "SEO, data, responsables de programmes",
      "echeance": "11 janvier 2027, sous réserve d’accès aux rapports",
      "recommendationStatus": "Immédiat / Règle de conception"
    },
    {
      "id": 3,
      "type": "CONTRÔLE",
      "titre": "Tester GPC avec données factices avant les tags ; consigner les décisions de la CMP et demander la documentation des fournisseurs. Statut : Immédiat / Contractuel.",
      "domaine": "CDP / DATA",
      "responsable": "Web, marketing, référent protection des données",
      "echeance": "11 janvier 2027",
      "recommendationStatus": "Immédiat / Contractuel"
    },
    {
      "id": 4,
      "type": "CONTRÔLE",
      "titre": "Tester trois parcours assistés : skill active, arrêt, confirmation, données sensibles et ambiguïtés de contexte ; vérifier aussi l’accessibilité. Statut : Immédiat / Règle de conception.",
      "domaine": "UX",
      "responsable": "UX, web, admissions, référent accessibilité",
      "echeance": "11 janvier 2027, si accès disponible ; sinon consigner le blocage",
      "recommendationStatus": "Immédiat / Règle de conception"
    },
    {
      "id": 5,
      "type": "CONTRÔLE",
      "titre": "Si le périmètre existe, consigner l’accès au fournisseur tiers, les groupes, la localisation, le flex routing et le DPA avant usage de données personnelles. Statut : Contractuel / Immédiat.",
      "domaine": "IA",
      "responsable": "Administration numérique, référent IA, protection des données, juridique",
      "echeance": "11 janvier 2027, conditionnel à l’inventaire",
      "recommendationStatus": "Contractuel / Immédiat"
    },
    {
      "id": 6,
      "type": "QUALIFICATION",
      "titre": "Si WordPress est concerné, tester la stable en préproduction avec dépendances, sauvegarde et retour arrière ; décider du calendrier de maintenance. Statut : Règle de conception.",
      "domaine": "CMS / SOCLE",
      "responsable": "Web, exploitation, responsables éditoriaux",
      "echeance": "11 janvier 2027 pour la décision",
      "recommendationStatus": "Règle de conception"
    },
    {
      "id": 7,
      "type": "CADRAGE",
      "titre": "Formaliser approbation avant mise en ligne, plafonds budgétaires, droits limités, logs exportables et arrêt pour tout futur pilote d’achat média agentique. Statut : Règle de conception / À arbitrer.",
      "domaine": "INNOVATION MKT",
      "responsable": "Marketing Ads, data, achats, juridique",
      "echeance": "12 février 2027, avant tout pilote",
      "recommendationStatus": "Règle de conception / À arbitrer"
    },
    {
      "id": 8,
      "type": "VEILLE",
      "titre": "Vérifier les conditions publiées des Business Agents : catégories éducatives, pays couverts et traitement des données ; aucun déploiement avant confirmation. Statut : Contractuel.",
      "domaine": "GOOGLE AI",
      "responsable": "Marketing, projets digitaux, juridique",
      "echeance": "Premier contrôle le 11 janvier 2027, puis mensuel",
      "recommendationStatus": "Contractuel"
    }
  ],
  "signauxEmergents": [
    {
      "titre": "La visibilité IA se mesure avec son dénominateur",
      "description": "Orientation éditoriale : maintenir des séries séparées AI/non-AI et un panel de pages stable. Indicateur : impressions, clics, CTR et changements de définition documentés dans les rapports disponibles.",
      "horizon": "1–3 mois"
    },
    {
      "titre": "Les organisations distribuent leur conversation dédiée",
      "description": "Orientation éditoriale : attendre une ouverture sectorielle et locale démontrée avant de créer un agent institutionnel. Indicateur : publication officielle de pays et catégories éligibles, avec conditions de données applicables.",
      "horizon": "1–6 mois, selon ouverture locale"
    },
    {
      "titre": "La préférence navigateur devient un contrôle de flux",
      "description": "Orientation éditoriale : confronter le signal reçu à la décision de la CMP et aux requêtes effectivement émises. Indicateur : traitement avant tags et propagation documentée selon le périmètre géographique.",
      "horizon": "Dès le contrôle initial, puis 1–3 mois"
    },
    {
      "titre": "L’assistance contextuelle demande des commandes explicites",
      "description": "Orientation éditoriale : vérifier que l’utilisateur identifie et peut arrêter l’aide active. Indicateur : ambiguïtés, erreurs et validations observées sur trois parcours ; accessibilité testée séparément.",
      "horizon": "Avant usage engageant, puis 1–3 mois"
    },
    {
      "titre": "La localisation IA devient un paramètre de gouvernance",
      "description": "Orientation éditoriale : revoir les droits et le routage à chaque ajout de modèle tiers. Indicateur : groupes autorisés, traitement prévu, exceptions de routage et conditions de conservation consignés.",
      "horizon": "Revue initiale sous 30 jours, puis à chaque changement"
    },
    {
      "titre": "L’achat média agentique se juge sur ses garde-fous",
      "description": "Orientation éditoriale : demander un protocole de supervision avant un objectif d’automatisation. Indicateur : part des modifications automatiques, escalades humaines, logs et arrêt réellement testés dans un pilote éventuel.",
      "horizon": "2027, avant puis pendant tout pilote"
    }
  ],
  "tendancesPassees": [
    {
      "titre": "Une citation reste distincte d’une candidature",
      "description": "Mémoire S49–S50 : visibilité, clic et résultat aval restent des unités séparées. Les nouveaux chiffres S51 ne remplacent pas les données propres d’une école."
    },
    {
      "titre": "La stable doit encore passer la recette",
      "description": "Mémoire S49–S50 : calendrier et candidate étaient des étapes différentes. La publication stable vérifiée en S51 ouvre une qualification, pas une mise à jour automatique."
    },
    {
      "titre": "Le consentement se contrôle dès la saisie",
      "description": "Mémoire S50 : les flux réels, y compris avant envoi d’un formulaire, restent le terrain du contrôle. GPC complète cette vigilance par une préférence navigateur ; aucune répétition du cas américain précédent."
    },
    {
      "titre": "Les droits doivent suivre toutes les interfaces",
      "description": "Mémoire de gouvernance S50 : une règle visible dans l’interface ne suffit pas si une autre voie d’accès existe. Contrôler API, permissions et journaux dans le périmètre confirmé."
    },
    {
      "titre": "L’autonomie utile reste réversible",
      "description": "Mémoire S50 : l’essai d’achat individuel ne donnait aucun taux général de réussite. Arrêt, confirmation et reprise manuelle restent des exigences de conception à tester, même avec des skills contextuelles."
    },
    {
      "titre": "Droit, contrat et réglages restent distincts",
      "description": "Mémoire S49–S50 : les échéances juridiques déjà traitées ne deviennent pas une actualité par mise à jour de page. Le suivi S51 de Microsoft porte sur des paramètres et engagements éditeur ; la qualification juridique reste un travail séparé."
    },
    {
      "titre": "Les cas historiques ne deviennent pas des KPI récents",
      "description": "Currys S43 et Chili’s S42 restent des repères historiques cités par le brief. Aucun chiffre ni période n’est réutilisé ; une trajectoire d’agence pour 2027 ne remplit pas les critères d’un cas KPI indépendant."
    }
  ]
};
const domaines = editorial.domaines.map(({ sourceIds, ...domain }) => ({
  ...domain, sources: selectSources(...sourceIds),
}));
const { sourceId: statSourceId, ...stat } = editorial.statDominante;
const { sourceIds: bonusSourceIds, sourceId: bonusSourceId, ...bonus } = editorial.bonus;
const { domaines: _domains, statDominante: _stat, bonus: _bonus, ...edition } = editorial;

export const veilleS51 = {
  ...edition,
  domaines,
  statDominante: { ...stat, source: selectSources(statSourceId)[0]! },
  bonus: { ...bonus, sources: selectSources(...bonusSourceIds), source: selectSources(bonusSourceId)[0]! },
  measurement: undefined,
  domainsCount: domaines.length,
  domainsTotal: 9,
  sourcesCount: sourceRegistry.length,
  criticalCount: domaines.filter(d => d.badge === "CRITIQUE").length,
  importantCount: domaines.filter(d => d.badge === "IMPORTANT").length,
  actionsCount: editorial.actions.length,
  emergingCount: editorial.signauxEmergents.length,
  caseStudiesCount: editorial.caseStudies.length,
  dashboardDetails: {
    domaines: domaines.map(d => d.domainName),
    sources: sourceRegistry.map(s => s.nom),
    critiques: domaines.filter(d => d.badge === "CRITIQUE").map(d => `${d.domainName} — ${d.titre}`),
    importants: domaines.filter(d => d.badge === "IMPORTANT").map(d => `${d.domainName} — ${d.titre}`),
    actions: editorial.actions.map(a => a.titre),
    emergents: editorial.signauxEmergents.map(s => s.titre),
  },
  sources: sourceRegistry,
};
