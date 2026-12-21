import registry from "../../../content/2026-W52/sources.json";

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
  "week": 52,
  "year": 2026,
  "publicationDate": "21 décembre 2026",
  "collectionWindow": "14 au 21 décembre 2026 inclus — collecte reçue le 21 à 06 h 13 Europe/Paris",
  "shareDescription": "S52 : corriger le socle concerné, vérifier la provenance des clics IA et préparer des tests réversibles pour une école.",
  "signalMajeur": {
    "label": "SIGNAL MAJEUR DE LA SEMAINE",
    "title": "Contrôler le socle avant de déléguer à l’IA"
  },
  "statDominante": {
    "chiffre": "16 déc.",
    "titre": "Publication d’un avis du socle avec exploitation signalée",
    "description": "Le 16 décembre, Drupal publie un avis de contrôle d’accès aux données et signale une exploitation en cours ; des correctifs sont disponibles. Pour une école, vérifier en privé le périmètre API concerné et corriger sans attendre s’il existe. Aucun nombre de sites exposés n’est publié : la date repère l’alerte, sans mesurer le risque local.",
    "sourceId": 5
  },
  "syntheseExecutive": "Le web de recrutement doit d’abord rester disponible et protéger ses données : les nouveaux correctifs du socle imposent un inventaire privé et une action conditionnelle immédiate. Bing prépare une transition qui sépare l’entraînement des modèles de l’utilisation de contenus pour construire des réponses, avec des échéances publiées pour 2027. Côté data, le test de tracking publié le 14 décembre montre que le canal Direct peut recevoir des clics d’assistants IA ; ses observations d’octobre et novembre ne donnent aucun coefficient de correction. L’expérience unifiée de ChatGPT et son interface vocale multimodale rapprochent réponse et action, mais leurs disponibilités restent segmentées. En IA de production, Google annonce une défense cyber à accès restreint ; les performances éditeur ne justifient pas un essai sur des systèmes réels. L’innovation marketing passe par un lancement de commerce conversationnel en Inde et un projet de signal publicitaire issu des conversations, sans disponibilité européenne établie. Pour une école, la décision utile est de corriger les périmètres concernés, fiabiliser la mesure et préparer des tests réversibles, sans nouveau pilote média ni transfert de données sensibles.",
  "domaines": [
    {
      "id": 1,
      "domainName": "Moteurs de réponse IA",
      "code": "GOOGLE AI",
      "category": "GOOGLE",
      "titre": "ChatGPT unifie la conversation, sans accès institutionnel annoncé",
      "badge": "À SURVEILLER",
      "previousBadge": null,
      "editorialStatus": "ACTUALITÉ",
      "subjectsCount": 1,
      "description": "Le 14 décembre, OpenAI annonce une conversation Chat/Work unifiée et un accès progressif au navigateur intégré. Les offres institutionnelles sont exclues à l’annonce.",
      "details": [
        "Faits : l’entrée officielle du 14 décembre réunit Chat et Work ; le raisonnement supérieur peut ouvrir la création de fichiers et l’action web dans une même conversation.",
        "Disponibilité déclarée : lancement progressif ; pays et offres grand public précisés, anglais dans les cinq premiers pays. Business, Enterprise et Edu sont exclus à l’annonce ; la France n’est pas annoncée.",
        "Impact pour une école : une réponse peut se prolonger en action, mais un accès grand public ne vaut pas disponibilité pour une équipe ou ses publics.",
        "Recommandation (Indicatif / Règle de conception) : vérifier pays, offre et langue avant un test avec données factices ; tester confirmation, journal des actions et arrêt avant toute connexion sensible.",
        "Source et intérêt : OpenAI, éditeur du produit, intérêt commercial direct ; annonce sans mesure indépendante de disponibilité."
      ],
      "recommendationStatus": "Indicatif / Règle de conception",
      "longDescription": "L’entrée OpenAI du 14 décembre annonce la réunion de Chat et Work dans une conversation. Pour une tâche complexe, ChatGPT peut passer à un niveau de raisonnement supérieur. À partir du niveau moyen, le navigateur intégré et la création ou modification de fichiers dans le cloud peuvent prolonger la réponse par une action. Le fait nouveau est cette expérience unifiée et son déploiement annoncé, pas une mesure de réussite sur le web.\n\nOpenAI indique un déploiement progressif dans la journée. L’accès déclaré concerne Free, Plus et Pro aux États-Unis, au Royaume-Uni, au Canada, en Australie et en Nouvelle-Zélande. Go, Plus et Pro sont indiqués en Inde. Le lancement est en anglais dans les cinq premiers pays ; Business, Enterprise et Edu sont exclus à l’annonce. La source ne publie ni taux de comptes servis ni disponibilité française. OpenAI est l’éditeur et porte un intérêt commercial direct.\n\nPour une école, préparer les critères d’un test plutôt que connecter un service métier : pays, offre, langue et droits doivent être confirmés. Sur un compte de test sans donnée sensible, vérifier les sources consultées, les actions proposées, les confirmations et le retour à une conduite humaine. La disponibilité effective reste un contrôle préalable. Le volet caméra et écran, annoncé séparément le 18 décembre, appartient à la carte UX et ne constitue pas un second sujet dans ce domaine.",
      "sourceIds": [
        1
      ]
    },
    {
      "id": 3,
      "domainName": "Données structurées et accès des robots",
      "code": "SCHEMA / ACCÈS",
      "category": "SEO",
      "titre": "Bing sépare entraînement et grounding pendant la transition",
      "badge": "IMPORTANT",
      "previousBadge": null,
      "editorialStatus": "SUIVI",
      "subjectsCount": 1,
      "description": "Search Engine Roundtable rapporte le 15 décembre le déploiement de préférences IA temporaires pour des sites éligibles. Elles couvrent le grounding, pas l’entraînement.",
      "details": [
        "Faits : déploiement rapporté le 15 décembre pour les sites détectés avec NoArchive ou NoCache ; le réglage temporaire couvre le grounding durant le recrawl.",
        "Calendrier publié : nouvelles préférences honorées au crawl à partir du 1er février 2027 ; anciens contrôles à conserver au moins jusqu’au 1er mars. Le temporaire expire au réglage permanent découvert ou au 30 septembre 2027.",
        "Impact pour une école : si un hôte est éligible, séparer les préférences d’entraînement et de construction de réponses, puis contrôler les directives réellement servies.",
        "Recommandation (Règle de conception / À arbitrer) : vérifier l’éligibilité et le verrouillage du choix temporaire, préparer les contrôles permanents et conserver les anciennes directives pendant la transition.",
        "Source et intérêt : Search Engine Roundtable ; l’auteur exerce aussi une activité de conseil SEO. Le déploiement est rapporté par cette publication, sans source Microsoft directement lue."
      ],
      "recommendationStatus": "Règle de conception / À arbitrer",
      "longDescription": "Search Engine Roundtable rapporte le 15 décembre le début du déploiement dans Bing Webmaster Tools de préférences IA temporaires. Le dispositif vise les éditeurs éligibles dont le site était détecté avec NoArchive ou NoCache à cette date. Le grounding désigne ici l’utilisation des contenus pour construire une réponse IA. Le choix temporaire le couvre pendant que Bing recrawle le site ; l’entraînement doit être réglé séparément. Le fait nouveau est le déploiement rapporté dans la fenêtre.\n\nL’entraînement se contrôle dans robots.txt ou dans les balises de page. Le grounding se contrôle dans les balises meta ou les en-têtes HTTP. Les nouvelles préférences doivent être honorées lors du crawl à partir du 1er février 2027. Les anciens contrôles doivent rester jusqu’au moins le 1er mars. Le temporaire prend fin à la découverte du réglage permanent ou au 30 septembre 2027, selon la première échéance. L’article décrit un choix modifiable pendant 24 heures, puis verrouillé ; il faut vérifier l’état réel du compte avant de décider.\n\nPour une école, l’action est conditionnelle à l’éligibilité d’un hôte : consigner le choix, publier les contrôles permanents aux bons emplacements et tester la réponse servie aux robots. L’éligibilité aux résultats traditionnels reste distincte. La source est journalistique ; Barry Schwartz exerce aussi une activité de conseil SEO. La publication Microsoft mentionnée dans l’article n’a pas été lue séparément.",
      "sourceIds": [
        2
      ]
    },
    {
      "id": 4,
      "domainName": "CMS et socle technique",
      "code": "CMS / SOCLE",
      "category": "ARCHI",
      "titre": "Socle : deux nouveaux correctifs, une urgence conditionnelle",
      "badge": "CRITIQUE",
      "previousBadge": null,
      "editorialStatus": "ACTUALITÉ",
      "subjectsCount": 2,
      "description": "Drupal publie un avis le 16 décembre avec exploitation signalée ; PHP date de nouveaux correctifs du 17 décembre. Le périmètre d’une école doit être vérifié en privé.",
      "details": [
        "Faits — Drupal : avis du 16 décembre, score éditeur 17/25, contrôle d’accès aux données par une API et exploitation en cours signalée. CERT-FR reprend le risque le 17 décembre.",
        "Faits — PHP : correctifs datés du 17 décembre dans le changelog officiel ; bulletin CERT-FR publié le 17 et mis à jour le 18. Les preuves de concept rapportées y ont une confiance non qualifiée.",
        "Impact pour une école : confidentialité et continuité si le périmètre concerné existe ; aucun composant installé ni incident local n’est présumé.",
        "Recommandation (Immédiat) : vérifier l’inventaire privé, appliquer les correctifs pertinents, examiner les journaux et tester le retour arrière ; une mesure temporaire exige une analyse d’impact.",
        "Sources et intérêts : projets open source PHP et Drupal, sans intérêt commercial déclaré dans les pages ; CERT-FR, autorité publique sans intérêt commercial. L’exploitation signalée est une déclaration Drupal."
      ],
      "recommendationStatus": "Immédiat",
      "longDescription": "Drupal publie le 16 décembre un nouvel avis de contrôle d’accès aux données par une API du socle. L’éditeur le classe critique, avec un score de 17/25, et signale une exploitation en cours. Les correctifs sont disponibles. La présence du périmètre API visé conditionne l’exposition : l’avis exclut les sites qui ne le possèdent pas. CERT-FR publie une reprise le 17 décembre, sans dénominateur de sites touchés ni volume d’attaques. La mention d’exploitation vient de Drupal, pas d’un constat dans une école.\n\nPHP date de nouveaux correctifs du 17 décembre dans son changelog. Le bulletin CERT-FR du même jour, mis à jour le 18, décrit plusieurs risques pour le serveur et les données. Des preuves de concept y sont rapportées avec une confiance non qualifiée ; aucune exploitation active PHP n’est affirmée ici. Le sujet retenu est cette publication nouvelle. Les calendriers de fin de support déjà suivis ne sont pas comptés comme une actualité supplémentaire.\n\nPour une école, faire vérifier en privé les composants réellement exécutés et leur périmètre d’exposition. Si concerné, corriger sans attendre, contrôler les journaux et les droits, puis vérifier la continuité du service. À défaut de correction immédiate, une restriction temporaire doit être testée et documentée. Prévoir sauvegarde, recette et retour arrière. Le badge CRITIQUE exprime la priorité éditoriale liée à la confidentialité et à l’urgence ; il n’attribue aucune configuration ni incident à une école.",
      "sourceIds": [
        3,
        4,
        5,
        6
      ]
    },
    {
      "id": 6,
      "domainName": "Mesure et attribution",
      "code": "MESURE",
      "category": "MESURE",
      "titre": "Direct peut masquer l’origine IA : vérifier les artefacts",
      "badge": "CRITIQUE",
      "previousBadge": null,
      "editorialStatus": "ACTUALITÉ",
      "subjectsCount": 1,
      "description": "Le test publié par Search Engine Journal le 14 décembre classe 18 des 24 clics testés en Direct. Les observations portent sur octobre–novembre, pas sur le trafic d’une école.",
      "details": [
        "Faits : publication du 14 décembre ; six systèmes et quatre chemins d’accès, soit 24 combinaisons retenues. Le protocole totalise 30 clics en octobre–novembre.",
        "Résultat publié : 6 des 24 clics sont classés AI Assistant et 18 Direct ; liens de départ sans UTM, logs d’hébergement, logger serveur et propriété GA4 dédiée.",
        "Impact pour une école : la provenance IA peut manquer dans l’attribution. Le canal Direct et le signal HTTP cross-site ne permettent pas, seuls, d’identifier l’IA.",
        "Recommandation (Immédiat / Règle de conception) : croiser pages d’atterrissage, logs et balisage contrôlé, attendre le traitement et retester ; ne pas corriger les séries avec le ratio du test.",
        "Source et intérêt : Search Engine Journal ; Andre Alpar dirige Alpar Ventures. Le protocole de l’auteur est une observation limitée, sans résultat commercial d’une école."
      ],
      "recommendationStatus": "Immédiat / Règle de conception",
      "longDescription": "Search Engine Journal publie le 14 décembre le protocole d’Andre Alpar sur l’attribution de clics d’assistants IA. Les observations datent d’octobre et novembre 2026 : 30 clics au total, avec 24 combinaisons retenues entre six systèmes et quatre chemins d’accès. Le résultat publié est de 6 clics classés AI Assistant et 18 classés Direct. Il compte des combinaisons testées, pas une proportion représentative des visites d’une école.\n\nLes liens de départ ne comportaient pas de balise UTM. Le test croise logs d’hébergement, logger serveur et propriété GA4 dédiée, avec un traitement pouvant atteindre deux jours. Un référent arrive dans 2/24 combinaisons ; une balise de lien dans 4/24. Le signal Sec-Fetch-Site=cross-site apparaît dans 13/24, mais GA4 ne le lit pas nativement. Ce signal décrit une provenance intersites, sans identifier l’IA. La sélection reste limitée : un testeur, des comptes et prompts restreints, des combinaisons souvent observées une seule fois. Plusieurs assistants et environnements sont absents. L’auteur dirige Alpar Ventures, intérêt commercial indirect déclaré.\n\nPour une école, vérifier les visites Direct sur des pages profondes et les comparer aux artefacts disponibles, à dates et règles de consentement constantes. Un test contrôlé doit documenter les paramètres des liens, les accès observés et le délai de traitement. Éviter le double comptage et toute réaffectation rétroactive fondée sur ces 18 clics. La publication qualifie une alerte de qualité de mesure, pas un KPI de recrutement ni un nouveau déploiement GA4.",
      "sourceIds": [
        7
      ]
    },
    {
      "id": 7,
      "domainName": "UX conversationnelle et web agentique",
      "code": "UX",
      "category": "UX",
      "titre": "Voix, caméra et écran : rendre le partage visible",
      "badge": "IMPORTANT",
      "previousBadge": null,
      "editorialStatus": "ACTUALITÉ",
      "subjectsCount": 1,
      "description": "OpenAI annonce le 18 décembre la vidéo et le partage d’écran dans ChatGPT Voice sur mobile pour Plus et Pro. L’audio et la vidéo n’ont pas le même périmètre.",
      "details": [
        "Faits : entrée officielle du 18 décembre ; partage caméra ou écran pendant une conversation dans les applications iOS et Android pour Plus et Pro.",
        "Disponibilité déclarée : audio seul indiqué pour Free et Go sur web, ordinateur et mobile ; vidéo et écran réservés aux offres et surfaces annoncées.",
        "Impact pour une école : un document ou un formulaire peut servir de contexte visuel ; prévoir une voie textuelle ou audio et un arrêt clairement identifiable.",
        "Recommandation (Règle de conception / Indicatif) : tester état de capture, arrêt, contrôle avant partage et continuité avec données factices ; mesurer l’accessibilité séparément.",
        "Source et intérêt : OpenAI, éditeur du produit, intérêt commercial direct ; aucune mesure indépendante d’accessibilité ou d’usage."
      ],
      "recommendationStatus": "Règle de conception / Indicatif",
      "longDescription": "L’entrée OpenAI du 18 décembre annonce une conversation vocale enrichie par caméra et partage d’écran. Plus et Pro peuvent transmettre ce contexte dans les applications iOS et Android. L’exemple éditeur consiste à montrer un menu et demander des options végétariennes. Le fait retenu est l’annonce du déploiement multimodal, distinct de la réunion Chat/Work du 14 décembre. Les deux entrées partagent une seule URL de référence.\n\nL’audio seul est indiqué pour Free et Go sur web, ordinateur et mobile. La vidéo et l’écran concernent les offres et surfaces précisées. Ce découpage change le parcours de repli : un service ne peut demander une capture comme seule voie d’assistance à tous ses publics. OpenAI est l’éditeur du produit ; aucun test indépendant d’adoption, d’erreur ou d’accessibilité n’accompagne la collecte. La disponibilité effective des comptes doit être vérifiée avant toute expérimentation.\n\nPour une école, l’intérêt serait une aide sur un écran ou un document public. Un prototype doit rendre le partage actif visible, permettre l’arrêt et prévenir l’envoi d’informations personnelles non nécessaires. Le parcours textuel ou audio doit permettre de poursuivre la tâche sans caméra. Tester ces exigences avec des données factices et une revue accessibilité. La confirmation d’achat rapportée par la presse le 17 décembre n’est pas un second sujet : la collecte n’établit pas qu’il s’agisse d’un mécanisme nouvellement lancé dans la fenêtre.",
      "sourceIds": [
        1
      ]
    },
    {
      "id": 8,
      "domainName": "IA en production et gouvernance",
      "code": "IA",
      "category": "IA",
      "titre": "Défense cyber agentique : accès restreint avant les performances",
      "badge": "À SURVEILLER",
      "previousBadge": null,
      "editorialStatus": "ACTUALITÉ",
      "subjectsCount": 1,
      "description": "Google annonce le 16 décembre Gemini Titanium pour des workflows défensifs. L’accès est limité à des partenaires approuvés ; aucun usage ouvert pour une école n’est établi.",
      "details": [
        "Faits : annonce du 16 décembre ; découverte et validation de problèmes de sécurité, correctifs, analyse binaire et opérations défensives.",
        "Accès annoncé : partenaires approuvés avec vérification renforcée ; déploiement dans les équipes Google et ouverture progressive, pas disponibilité grand public.",
        "Impact pour une école : le sujet porte sur la gouvernance d’un futur agent défensif, pas sur une recommandation d’achat ou un accès acquis.",
        "Recommandation (Indicatif / À arbitrer) : attendre l’éligibilité et des évaluations indépendantes ; tout éventuel pilote doit isoler les cibles autorisées, la validation humaine, les journaux et l’arrêt.",
        "Source et intérêt : Google promeut son propre modèle et ses partenaires ; intérêt commercial direct, aucune validation indépendante de performance retenue."
      ],
      "recommendationStatus": "Indicatif / À arbitrer",
      "longDescription": "Google annonce le 16 décembre Gemini Titanium, un modèle spécialisé pour des workflows de cybersécurité. Le périmètre présenté couvre la découverte et validation de problèmes, les correctifs, la rétro-ingénierie, les opérations de sécurité et l’évaluation défensive d’IA. L’accès est limité à des partenaires approuvés, avec vérification renforcée et contrôles de sécurité. Google cite des organisations d’infrastructures critiques et des acteurs autorisés de recherche et de défense. Le fait qualifié est cette annonce et son cadre d’accès.\n\nGoogle indique un déploiement dans ses propres équipes et une ouverture progressive par interface de programmation et chaîne de correction. L’annonce n’établit pas une disponibilité pour une école. Les performances publiées mélangent tests internes, partenaires et benchmarks dont les dates ne sont pas toutes séparées de l’annonce. Elles ne sont pas reprises comme résultat indépendant ni comme gain de productivité. Google porte un intérêt commercial direct.\n\nPour une école, l’action est un cadrage conditionnel : qui autorise les systèmes testés, quelles données sont accessibles et qui valide le correctif avant application ? Un futur essai exige un environnement isolé, des droits limités, des traces exportables et une procédure d’arrêt. Aucune expérimentation sur des systèmes réels n’est recommandée à partir de cette seule publication. Les pages européennes de gouvernance lues sont antérieures à la fenêtre ; cette édition ne formule aucune nouvelle obligation AI Act. L’analyse proposée est indicative, distincte de la qualification juridique et contractuelle.",
      "sourceIds": [
        8
      ]
    },
    {
      "id": 9,
      "domainName": "Innovation marketing et plateformes publicitaires",
      "code": "INNOVATION MKT",
      "category": "INNOV MKT",
      "titre": "Muse : commerce en Inde, signal publicitaire encore annoncé",
      "badge": "À SURVEILLER",
      "previousBadge": null,
      "editorialStatus": "ACTUALITÉ",
      "subjectsCount": 1,
      "description": "TechCrunch rapporte le lancement indien le 15 décembre. MM.be décrit le 20 un projet de synthèse d’intérêts pour les publicités, au plus tôt le 31 mars 2027.",
      "details": [
        "Faits — déploiement : TechCrunch rapporte le 15 décembre le lancement de Muse en Inde, sur iOS puis Android, avec intégrations de services et paiements UPI.",
        "Faits — annonce rapportée : MM.be décrit le 20 décembre Interests, synthèse d’intérêts issue des conversations vers Facebook et Instagram ; activation au plus tôt le 31 mars 2027.",
        "Périmètre publié : opt-in rapporté pour les utilisateurs actuels et défaut prévu pour de nouveaux utilisateurs liés à d’autres profils ; disponibilité européenne et accès direct des annonceurs non établis.",
        "Impact pour une école : le suivi concerne le devenir commercial d’un signal conversationnel, sans ciblage disponible ni rendement démontré.",
        "Recommandation (Indicatif / Contractuel) : demander une documentation officielle sur pays, contrôle utilisateur, retrait, conservation et mesure ; ne pas engager de pilote média sur cette seule annonce.",
        "Sources et intérêts : TechCrunch, média financé notamment par publicité et affiliation ; MM.be, média spécialisé hors liste, sans contenu sponsorisé identifié dans la page. Meta porte un intérêt commercial au projet rapporté."
      ],
      "recommendationStatus": "Indicatif / Contractuel",
      "longDescription": "TechCrunch rapporte le 15 décembre le lancement de Muse en Inde, d’abord sur iOS puis sur Android, avec intégrations de livraison, voyage, divertissement, commerce et services. Le paiement UPI fait partie du parcours décrit. Ce déploiement constitue une nouvelle surface de commerce conversationnel, pas un outil publicitaire démontré pour une école en France.\n\nMM.be publie le 20 décembre une description du connecteur Interests. Selon cet article, Meta prévoit de transmettre à Facebook et Instagram une synthèse des intérêts issus des conversations pour personnaliser les publicités, au plus tôt à partir du 31 mars 2027. L’article rapporte un opt-in pour les utilisateurs actuels et une activation par défaut pour de nouveaux utilisateurs disposant d’autres profils Meta. Le périmètre européen et l’accès direct des annonceurs au signal ne sont pas annoncés. La source officielle Meta n’a pas été lue de manière fiable ; MM.be est retenu par exception hors liste, comme seule page lisible du dossier décrivant précisément ce mécanisme.\n\nPour une école, conserver un suivi documentaire avant tout achat ou test. Demander pays, contrôle utilisateur, retrait, conservation et reporting, puis faire examiner les conditions applicables. Les estimations commerciales citées dans TechCrunch ne sont pas reprises : leur méthodologie complète n’a pas été lue. Aucun KPI indépendant de campagne ne qualifie un cas de la semaine. L’analyse reste indicative ; le projet rapporté ne crée aucune conclusion juridique ni disponibilité garantie.",
      "sourceIds": [
        9,
        10
      ]
    }
  ],
  "caseStudies": [],
  "bonus": {
    "id": 10,
    "label": "BONUS #10 — ROBOTIQUE ET FUTUR",
    "code": "FUTURISTE",
    "titre": "Des fibres rendent le mouvement d’un robot souple visible",
    "badge": "BONUS",
    "previousBadge": null,
    "editorialStatus": "RECHERCHE — RÉCIT DE LABORATOIRE",
    "chiffre": "15 décembre",
    "statLabel": "publication du récit de recherche",
    "description": "ScienceDaily relaie le 15 décembre des fibres mécanoluminescentes sur un robot souple. Le capteur visualise la déformation sans batterie ; il reste au stade de laboratoire.",
    "details": [
      "Publication du 15 décembre, basée sur DGIST et citant un article académique.",
      "Essais de fibres rapportés, pas déploiement ni performance utilisateur.",
      "Usage pédagogique possible, sans projet d’achat."
    ],
    "perspective": "Ce qu’on en retient : un signal visuel sans batterie peut servir le prototypage ; précision et intégration restent à tester avant un usage réel.",
    "longDescription": "Le 15 décembre 2026, ScienceDaily relaie des travaux de DGIST sur des fibres qui s’illuminent quand un robot souple se déforme. Placées en maillage, elles rendent visibles les zones pliées ou étirées, sans batterie pour le capteur. Le récit de laboratoire rapporte plus de 200 % d’étirement et plus de 1 000 cycles de déformation dans les essais de fibres. La page cite un article académique, mais aucun produit opérationnel ni test utilisateur. Pour une école, le sujet nourrit un démonstrateur pédagogique de robotique souple, sans projet d’achat. Ce qu’on en retient : le retour visuel mérite des essais de précision et d’intégration avant un usage réel.",
    "sourceIds": [
      11
    ],
    "sourceId": 11
  },
  "actions": [
    {
      "id": 1,
      "type": "CONTRÔLE",
      "titre": "Vérifier en privé le périmètre API visé par l’avis du socle ; si concerné, corriger sans attendre et examiner les journaux. Statut : Immédiat.",
      "domaine": "CMS / SOCLE",
      "responsable": "Web, exploitation, référent protection des données",
      "echeance": "21 décembre 2026 pour lancer le contrôle ; correction sans délai si concerné",
      "recommendationStatus": "Immédiat"
    },
    {
      "id": 2,
      "type": "CORRECTION",
      "titre": "Si les serveurs sont concernés, appliquer les nouveaux correctifs du 17 décembre, tester la continuité et documenter le retour arrière. Statut : Immédiat.",
      "domaine": "CMS / SOCLE",
      "responsable": "Exploitation, web, responsable continuité",
      "echeance": "23 décembre 2026 ; ne pas attendre cette date si le risque est confirmé",
      "recommendationStatus": "Immédiat"
    },
    {
      "id": 3,
      "type": "CONTRÔLE",
      "titre": "Auditer des visites Direct sur pages profondes avec logs, liens contrôlés et délai de traitement ; garder les séries sans coefficient de réaffectation. Statut : Immédiat / Règle de conception.",
      "domaine": "MESURE",
      "responsable": "Data, SEO, marketing, référent protection des données",
      "echeance": "18 janvier 2027 pour un premier test documenté",
      "recommendationStatus": "Immédiat / Règle de conception"
    },
    {
      "id": 4,
      "type": "CADRAGE",
      "titre": "Vérifier les hôtes Bing éligibles, l’état du choix temporaire et les préférences permanentes d’entraînement et de grounding. Conserver les anciens contrôles pendant la transition. Statut : Règle de conception / À arbitrer.",
      "domaine": "SCHEMA / ACCÈS",
      "responsable": "SEO, web, référent protection des données",
      "echeance": "18 janvier 2027 pour l’inventaire ; contrôles prêts avant le 1er février 2027",
      "recommendationStatus": "Règle de conception / À arbitrer"
    },
    {
      "id": 5,
      "type": "QUALIFICATION",
      "titre": "Préparer un test de conversation et de partage multimodal avec données factices : disponibilité, confirmation, capture visible, arrêt et alternative accessible. Statut : Indicatif / Règle de conception.",
      "domaine": "GOOGLE AI / UX",
      "responsable": "UX, projets digitaux, admissions, référent accessibilité",
      "echeance": "18 janvier 2027 pour décider ; exécution seulement si accès confirmé",
      "recommendationStatus": "Indicatif / Règle de conception"
    },
    {
      "id": 6,
      "type": "CADRAGE",
      "titre": "Rédiger les exigences d’un éventuel agent de défense : cibles autorisées, environnement isolé, validation humaine des correctifs, journaux et arrêt. Statut : Indicatif / À arbitrer.",
      "domaine": "IA",
      "responsable": "Référent sécurité, web, référent IA, juridique",
      "echeance": "18 février 2027, avant toute décision de pilote",
      "recommendationStatus": "Indicatif / À arbitrer"
    },
    {
      "id": 7,
      "type": "VEILLE",
      "titre": "Obtenir la documentation officielle du signal publicitaire conversationnel : pays, contrôle utilisateur, retrait, conservation et mesure ; aucune activation sans périmètre confirmé. Statut : Indicatif / Contractuel.",
      "domaine": "INNOVATION MKT",
      "responsable": "Marketing, data, achats, juridique, protection des données",
      "echeance": "18 février 2027 pour le premier contrôle ; nouvelle revue avant le 31 mars 2027",
      "recommendationStatus": "Indicatif / Contractuel"
    }
  ],
  "signauxEmergents": [
    {
      "titre": "La mesure IA reste une chaîne de provenance",
      "description": "Orientation indicative : confronter attribution et traces techniques sans reclasser automatiquement Direct. Indicateur : écarts documentés entre visites testées, logs et canal final, avec fenêtre et consentement constants.",
      "horizon": "Premier test sous 30 jours, puis 1–3 mois"
    },
    {
      "titre": "Les préférences IA deviennent une transition de configuration",
      "description": "Orientation indicative : suivre séparément entraînement et grounding. Indicateur : hôtes éligibles, choix temporaire verrouillé et contrôles permanents découverts au crawl.",
      "horizon": "Janvier–mars 2027 ; contrôle final avant septembre si nécessaire"
    },
    {
      "titre": "Le contexte visuel doit avoir un état et un arrêt",
      "description": "Orientation indicative : concevoir une alternative à la capture. Indicateur : disponibilité vérifiée par offre et appareil, partage actif identifiable, arrêt et continuité testés sans vidéo.",
      "horizon": "Avant prototype, puis 1–3 mois"
    },
    {
      "titre": "L’agent défensif se juge d’abord sur ses autorisations",
      "description": "Orientation indicative : attendre l’accès confirmé et une validation extérieure. Indicateur : critères d’éligibilité, cibles autorisées, journaux exportables, validation humaine et résultats indépendants publiés.",
      "horizon": "3–6 mois, conditionnel à l’ouverture"
    },
    {
      "titre": "Le signal conversationnel peut quitter l’assistant",
      "description": "Orientation indicative : surveiller le projet Interests sans achat anticipé. Indicateur : documentation officielle des pays, du retrait, de la conservation et de l’usage effectif dans les publicités.",
      "horizon": "Avant le 31 mars 2027 annoncé au plus tôt, puis au déploiement"
    }
  ],
  "tendancesPassees": [
    {
      "titre": "La visibilité ne remplace pas le résultat aval",
      "description": "Mémoire S48–S51 : citations, impressions, clics et candidatures sont des unités distinctes. Le test S52 ajoute un contrôle de provenance, sans fournir un multiplicateur de trafic."
    },
    {
      "titre": "Le calendrier n’est pas un correctif nouveau",
      "description": "Mémoire S49–S51 : fin de support, candidate et sortie stable avaient déjà été suivies. S52 conserve les correctifs nouveaux, sans remettre les anciens jalons au compteur."
    },
    {
      "titre": "La collecte réelle prime sur l’écran de consentement",
      "description": "Mémoire S48–S51 : les flux avant envoi et les préférences navigateur avaient été examinés. Le masquage data S52 n’annule pas ces contrôles de conception."
    },
    {
      "titre": "Les droits doivent couvrir chaque voie d’accès",
      "description": "Mémoire S50–S51 : interface, API et permissions doivent rester cohérentes. Un nouvel avis exige un contrôle privé du périmètre, pas une attribution publique d’incident."
    },
    {
      "titre": "La délégation exige un retour à l’humain",
      "description": "Mémoire S48–S51 : navigation et assistance contextuelle ne validaient ni autonomie générale ni accessibilité. Les nouveautés S52 gardent l’arrêt et la confirmation parmi les exigences à tester."
    },
    {
      "titre": "Le droit et l’annonce gardent leurs dates propres",
      "description": "Mémoire S49–S51 : une mise à jour de page ne recrée pas une échéance légale. S52 ne formule aucune obligation nouvelle à partir de commentaires ou d’annonces de fournisseurs."
    },
    {
      "titre": "Un cas historique reste historique",
      "description": "Mémoire S42–S43 : Currys S43 et Chili’s S42 restent des cas antérieurs. Aucun chiffre n’est réemployé ; un objectif, une estimation de plateforme ou un test de tracking ne remplit pas la rubrique de cas KPI récent."
    }
  ]
};
const domaines = editorial.domaines.map(({ sourceIds, ...domain }) => ({
  ...domain, sources: selectSources(...sourceIds),
}));
const { sourceId: statSourceId, ...stat } = editorial.statDominante;
const { sourceIds: bonusSourceIds, sourceId: bonusSourceId, ...bonus } = editorial.bonus;
const { domaines: _domains, statDominante: _stat, bonus: _bonus, ...edition } = editorial;

export const veilleS52 = {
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
