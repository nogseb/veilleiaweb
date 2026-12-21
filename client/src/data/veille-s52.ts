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
  "collectionWindow": "14 au 21 décembre 2026 inclus — collecte reçue le 21 à 06 h 13, édition consolidée le 21 à 19 h 30 Europe/Paris",
  "shareDescription": "S52 consolidée : corriger une faille de socle exploitée, sortir des versions PHP en fin de support et préparer la core update de janvier pour une école.",
  "signalMajeur": {
    "label": "SIGNAL MAJEUR DE LA SEMAINE",
    "title": "Une faille de socle exploitée : vérifier et corriger avant la reprise"
  },
  "statDominante": {
    "chiffre": "3 jours",
    "titre": "Délai fixé aux agences fédérales américaines pour corriger la faille JSON:API exploitée",
    "description": "Drupal signale le 16 décembre une faille du module JSON:API exploitée sans authentification ; l’agence américaine de cybersécurité l’inscrit le 17 à son catalogue des vulnérabilités exploitées, avec une échéance au 20. Ce délai ne s’impose pas à une école, mais il mesure l’urgence. Seuls les sites où JSON:API est installé sont concernés ; aucun nombre de sites compromis n’est publié.",
    "sourceId": 16
  },
  "syntheseExecutive": "La semaine impose d’abord un contrôle du socle : une faille Drupal exploitée expose des données par l’API JSON:API sans authentification, PHP publie des correctifs de sécurité et la branche 8.2 n’est plus maintenue après le 31 décembre. Côté visibilité, Google termine le 18 décembre une core update lancée le 2 mais annoncée le 16, et préannonce pour janvier une mise à jour centrée sur l’évaluation des contenus, dont la fraîcheur. Une analyse publiée le 16 montre que les réponses AI Overviews ont presque cessé de lier les palmarès autopromotionnels sur un panel logiciel américain, au profit des pages produit officielles. La mesure progresse sans se compléter : le rapport Generative AI arrive dans Google Analytics, tandis qu’un test montre que la plupart des clics d’assistants IA arrivent en Direct. ChatGPT réunit Chat et Work pour Plus, Pro et Business, Enterprise en bêta. Les annonces dans les réponses IA s’étendent au Brésil et au Mexique, pas en France. Pour une école : corriger si concerné, sortir de PHP 8.2, annoter les tableaux de bord et vérifier la fraîcheur des pages de programmes avant janvier.",
  "domaines": [
    {
      "id": 1,
      "domainName": "Moteurs de réponse IA",
      "code": "GOOGLE AI",
      "category": "GOOGLE",
      "titre": "Core update close, janvier préannoncé ; ChatGPT réunit Chat et Work",
      "badge": "IMPORTANT",
      "previousBadge": null,
      "editorialStatus": "ACTUALITÉ",
      "subjectsCount": 2,
      "description": "Google confirme le 18 décembre la fin de la core update de décembre, lancée le 2 mais annoncée le 16, et préannonce une nouvelle core update pour janvier. OpenAI réunit Chat et Work le 14 décembre pour Plus, Pro et Business.",
      "details": [
        "Faits — Google : core update de décembre lancée le 2, annoncée le 16, terminée le 18 décembre après 16 jours ; une mise à jour anti-spam s’est déroulée les 8 et 9 décembre dans le même intervalle.",
        "Faits — janvier : Google préannonce une core update prévue en janvier 2027, sans jour précis, centrée sur l’évaluation des contenus, y compris leur fraîcheur.",
        "Faits — ChatGPT : le 14 décembre, les onglets Chat et Work disparaissent ; déploiement progressif sur Plus, Pro et Business, Enterprise en bêta avec rôles choisis par les administrateurs, Edu non mentionné.",
        "Impact pour une école : les variations organiques du 2 au 18 décembre ne s’interprètent pas sans ces dates ; la fraîcheur annoncée concerne d’abord les pages de programmes, de calendriers et de frais.",
        "Recommandation (Indicatif / À arbitrer) : annoter les dates dans les tableaux de bord, comparer des pages stables avant et après, auditer la fraîcheur réelle des pages à millésime ; vérifier les rôles avant d’ouvrir un espace ChatGPT professionnel.",
        "Sources et intérêts : Search Engine Roundtable relaie le tableau d’état de Google, sans données de trafic ; l’auteur exerce aussi une activité de conseil SEO. OpenAI, éditeur du produit, porte un intérêt commercial direct."
      ],
      "recommendationStatus": "Indicatif / À arbitrer",
      "longDescription": "Google indique dans son tableau d’état que la core update de décembre a commencé le 2 décembre, mais ne l’a annoncée que le 16. Le déploiement est terminé le 18 décembre à 5 h 09, heure de l’Est américain, soit 16 jours. Une mise à jour anti-spam a couru les 8 et 9 décembre dans le même intervalle, et une forte volatilité est rapportée à partir du 11. Le 16 décembre, Google préannonce aussi une core update pour janvier 2027 : elle doit améliorer l’évaluation des contenus, y compris leur fraîcheur. Aucun jour précis ni critère opérationnel n’est publié.\n\nL’entrée OpenAI du 14 décembre supprime les onglets Chat et Work. Avec un raisonnement moyen ou supérieur, tout modèle peut créer ou modifier des fichiers dans le cloud et utiliser le navigateur intégré ; ChatGPT et Codex partagent désormais une allocation d’usage. Le déploiement vise Plus, Pro et Business sur mobile, web et ordinateur ; Enterprise démarre en bêta, avec des rôles choisis par les administrateurs. Edu n’est pas mentionné. Consolidation : la première version de cette édition attribuait à cette entrée des pays, une langue et l’exclusion des offres professionnelles ; la page relue ne contient pas ces restrictions.\n\nPour une école, la première conséquence est analytique : ne pas attribuer à un contenu ou à une campagne une variation qui coïncide avec deux mises à jour. La seconde est éditoriale : avant janvier, vérifier dates de rentrée, frais, calendriers de concours et chiffres sur les pages qui reçoivent le trafic organique. La fraîcheur annoncée n’est pas une règle détaillée : une date modifiée sans contenu mis à jour n’apporte rien. Côté ChatGPT, l’accès Business et Enterprise rend la question institutionnelle concrète : qui accède au navigateur intégré et à la création de fichiers, et avec quelles données.",
      "sourceIds": [
        12,
        13,
        1
      ]
    },
    {
      "id": 2,
      "domainName": "Zero-click et GEO",
      "code": "ZERO-CLICK / GEO",
      "category": "SEO",
      "titre": "AI Overviews : les palmarès autopromotionnels perdent leurs liens",
      "badge": "IMPORTANT",
      "previousBadge": null,
      "editorialStatus": "ACTUALITÉ",
      "subjectsCount": 1,
      "description": "Sur 64 recherches logicielles américaines, la part des listes « best of » autopromotionnelles liées dans AI Overviews passe de 37 % en juin à 2 % en décembre. Un responsable de Google évoque des améliorations, sans détail.",
      "details": [
        "Faits : analyse de Lily Ray relayée le 16 décembre, données DataForSEO ; mêmes 64 requêtes en juin et en décembre, 717 puis 794 pages liées.",
        "Résultats : listes autopromotionnelles de 37 % à 2 % ; pages produit ou d’accueil des éditeurs de 12 % à 45 % ; YouTube de 7 % à 17 % ; sites d’avis de 4 % à 9 %.",
        "Réponse de Google : le VP Engineering de Search évoque de nombreux changements au cours de l’année, sans préciser lesquels ; le lien de causalité reste une interprétation des relais.",
        "Impact pour une école : un classement « meilleures écoles » publié par l’école elle-même risque de perdre sa valeur de citation ; les pages officielles de programmes, factuelles et vérifiables, deviennent la cible probable des liens.",
        "Recommandation (Indicatif / À arbitrer) : inventorier les contenus comparatifs autopromotionnels, renforcer les pages de programmes par des faits sourcés, puis vérifier sur un panel de requêtes en français avant toute réécriture.",
        "Sources et intérêts : Search Engine Journal et Search Engine Roundtable relaient l’analyse d’une consultante SEO ; échantillon logiciel B2B américain, non transposable sans test."
      ],
      "recommendationStatus": "Indicatif / À arbitrer",
      "longDescription": "Le 16 décembre, Search Engine Journal et Search Engine Roundtable relaient une analyse de Lily Ray fondée sur des données DataForSEO. Elle compare les mêmes 64 recherches américaines de type « best software » ayant affiché une réponse AI Overview en juin et en décembre 2026. Les listes « best of » qui placent le produit de leur propre éditeur parmi les choix représentaient 37 % des pages liées en juin, contre 2 % en décembre. Les pages produit ou d’accueil des éditeurs passent de 12 % à 45 %, YouTube de 7 % à 17 % et les sites d’avis de 4 % à 9 %.\n\nRajan Patel, VP Engineering de Search chez Google, répond à la publication qu’il y a eu de nombreux changements au cours de l’année pour améliorer ce point. Il ne précise pas lesquels. Les limites sont nettes : 64 requêtes, toutes logicielles B2B et américaines ; les liens posés sur un nom de produit sont comptés comme liens vers une page produit, ce qui pèse sur la part de 45 %. La tendance reste à vérifier pour d’autres secteurs et pays. Le domaine, masqué dans la première version faute d’étude lisible, est rétabli par la consolidation.\n\nPour une école, la transposition est une hypothèse de travail, pas un constat : les classements maison et comparatifs autopromotionnels risquent la même dévaluation, tandis que les pages officielles de programmes, riches en faits vérifiables, gagnent en valeur. Avant toute réécriture, relever sur un panel de requêtes en français les liens affichés par les réponses IA, à dates fixes, et comparer pages officielles, palmarès tiers et contenus autopromotionnels.",
      "sourceIds": [
        15,
        14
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
        "Faits : déploiement rapporté le 15 décembre pour les sites détectés avec NoArchive ou NoCache ; le réglage temporaire couvre le grounding durant le recrawl. Annonce Microsoft relayée depuis LinkedIn.",
        "Calendrier publié : nouvelles préférences appliquées à partir du 1er février 2027 quand une page porte anciennes et nouvelles directives ; anciens contrôles à conserver au moins jusqu’au 1er mars. Le temporaire expire au réglage permanent découvert ou au 30 septembre 2027.",
        "Choix proposé : Allow, DisallowExtended ou Disallow ; une seule modification possible pendant 24 heures, puis verrouillage, avec un droit Administrator ou Read-Write.",
        "Impact pour une école : si un hôte est éligible, séparer les préférences d’entraînement et de construction de réponses, puis contrôler les directives réellement servies.",
        "Recommandation (Règle de conception / À arbitrer) : vérifier l’éligibilité et le verrouillage du choix temporaire, préparer les contrôles permanents et conserver les anciennes directives pendant la transition.",
        "Source et intérêt : Search Engine Roundtable ; l’auteur exerce aussi une activité de conseil SEO. La publication Microsoft citée n’a pas été lue séparément."
      ],
      "recommendationStatus": "Règle de conception / À arbitrer",
      "longDescription": "Search Engine Roundtable rapporte le 15 décembre le début du déploiement dans Bing Webmaster Tools de préférences IA temporaires, annoncées par Microsoft sur LinkedIn. Le dispositif vise les éditeurs éligibles dont le site était détecté avec NoArchive ou NoCache à cette date. Le grounding désigne ici l’utilisation des contenus pour construire une réponse IA. Le choix temporaire le couvre pendant que Bing recrawle le site ; l’entraînement doit être réglé séparément.\n\nL’entraînement se contrôle dans robots.txt ou dans les balises de page. Le grounding se contrôle dans les balises meta ou les en-têtes HTTP. Bing commence le 1er février 2027 à appliquer les nouvelles préférences lorsqu’une page porte à la fois les anciennes et les nouvelles directives. Les anciens contrôles doivent rester au moins jusqu’au 1er mars. Le temporaire prend fin à la découverte du réglage permanent ou au 30 septembre 2027. Dans l’outil, le choix entre Allow, DisallowExtended et Disallow n’admet qu’une modification en 24 heures, puis se verrouille.\n\nPour une école, l’action est conditionnelle à l’éligibilité d’un hôte : consigner le choix, publier les contrôles permanents aux bons emplacements et tester la réponse servie aux robots. L’éligibilité aux résultats traditionnels reste distincte. La source est journalistique ; la revérification de consolidation confirme les dates publiées.",
      "sourceIds": [
        2
      ]
    },
    {
      "id": 4,
      "domainName": "CMS et socle technique",
      "code": "CMS / SOCLE",
      "category": "ARCHI",
      "titre": "Socle : faille API exploitée, correctifs PHP et fin de PHP 8.2",
      "badge": "CRITIQUE",
      "previousBadge": null,
      "editorialStatus": "ACTUALITÉ",
      "subjectsCount": 2,
      "description": "Drupal signale le 16 décembre une faille JSON:API exploitée sans authentification ; la CISA l’inscrit le 17 à son catalogue des failles exploitées. PHP publie des correctifs le 17 ; la branche 8.2 n’est plus maintenue après le 31 décembre.",
      "details": [
        "Faits — Drupal : avis du 16 décembre, score 17/25, divulgation de données restreintes par le module JSON:API, sans authentification ; exploitation signalée par Drupal. Seuls les sites où JSON:API est installé sont concernés.",
        "Faits — suites : inscription au catalogue de la CISA le 17 décembre, échéance fédérale au 20 ; correctif publié par exception pour Drupal 10, en fin de vie depuis le 11 décembre ; reprise CERT-FR le 17.",
        "Faits — PHP : préavis de gravité « critique » le 16, correctifs de sécurité le 17 pour les branches 8.2 à 8.6 ; selon PHP, les failles critiques exigent une configuration non standard. PHP 8.2 ne reçoit plus de correctif après le 31 décembre 2026.",
        "Rattrapage : Drupal 12 et la branche 11.5 sont sortis le 11 décembre ; Drupal 12 exige PHP 8.5 et une mise à niveau depuis 11.5. Le support de sécurité de la branche 11.4 s’arrête le 21 avril 2027, celui de 11.5 et 12.0 le 18 août 2027.",
        "Impact pour une école : confidentialité si JSON:API est installé ; continuité si un serveur reste en PHP 8.2 ; branche cible à fixer pour tout projet de migration en cours.",
        "Recommandation (Immédiat / À arbitrer) : vérifier JSON:API, corriger ou désinstaller s’il est inutile, examiner les journaux depuis le 16 ; appliquer les correctifs PHP pertinents ; arbitrer la sortie de PHP 8.2 et la branche Drupal cible.",
        "Sources et intérêts : Drupal et PHP, projets open source ; CERT-FR, autorité publique ; Corgea, éditeur de sécurité commercial ; Cloud Security Alliance, association ; The Drop Times, média communautaire."
      ],
      "recommendationStatus": "Immédiat / À arbitrer",
      "longDescription": "Drupal publie le 16 décembre un avis critique, score 17/25, sur le module JSON:API du cœur : un contrôle d’accès insuffisant permet de lire des données restreintes, sans compte. L’éditeur signale une exploitation en cours. Seuls les sites où JSON:API est installé sont concernés. Le 17, l’agence américaine de cybersécurité inscrit la faille à son catalogue des vulnérabilités exploitées, avec une échéance au 20 pour les agences fédérales ; CERT-FR la reprend le même jour. Un correctif est publié par exception pour Drupal 10, en fin de vie depuis le 11 décembre. En repli, la désinstallation de JSON:API est possible si aucun front découplé n’en dépend.\n\nPHP annonce le 16 un lot de correctifs de gravité maximale « critique » et les publie le 17 pour les branches 8.2 à 8.6 ; les failles critiques exigent une configuration non standard ou peu courante. La branche 8.2 n’est plus maintenue après le 31 décembre 2026. En rattrapage, Drupal 12 et la branche 11.5 sont sortis le 11 décembre : Drupal 12 exige PHP 8.5 et part de 11.5. Le support de sécurité de 11.4 s’arrête le 21 avril 2027, celui de 11.5 et 12.0 le 18 août 2027.\n\nPour une école, faire vérifier en privé chaque instance : JSON:API est-il installé, exposé, utilisé ? Si oui, corriger sans attendre, examiner les journaux depuis le 16 et considérer le contenu restreint comme potentiellement exposé. Sur les serveurs, appliquer les correctifs PHP pertinents et planifier la sortie de 8.2. Pour un projet de migration, fixer la branche cible au regard de ces fins de support. Le badge CRITIQUE exprime l’urgence éditoriale ; il n’attribue aucune configuration ni incident à une école.",
      "sourceIds": [
        5,
        16,
        6,
        17,
        19,
        3,
        4,
        18
      ]
    },
    {
      "id": 6,
      "domainName": "Mesure et attribution",
      "code": "MESURE",
      "category": "MESURE",
      "titre": "Clics IA : un rapport dans Analytics, une provenance encore partielle",
      "badge": "IMPORTANT",
      "previousBadge": null,
      "editorialStatus": "SUIVI",
      "subjectsCount": 2,
      "description": "Le rapport « Generative AI » issu de Search Console apparaît dans Google Analytics à partir des 14 et 15 décembre. Un test publié le 14 classe en Direct 18 combinaisons sur 24 de clics venus d’assistants IA.",
      "details": [
        "Faits — rapport : annoncé le 10 décembre, observé chez des utilisateurs à partir des 14 et 15 ; impressions, clics et CTR des pages dans AI Overviews et AI Mode, par page, pays et appareil, depuis le 18 mai 2026.",
        "Conditions : liaison du flux web à Search Console, rôle Éditeur et propriété vérifiée, collection Search Console à publier ; ces métriques restent séparées des sessions et des événements clés.",
        "Faits — test : publication du 14 décembre ; six systèmes et quatre chemins d’accès ; 6 combinaisons sur 24 classées AI Assistant, 18 en Direct ; référent dans 2 cas, balise UTM dans 4.",
        "Impact pour une école : le rapport mesure l’exposition et le clic dans Google ; le canal AI Assistant ne compte qu’une partie des visites venues d’assistants ; aucun des deux ne relie le clic à une candidature.",
        "Recommandation (Immédiat / Règle de conception) : publier la collection et relier les propriétés, suivre exposition IA et visites séparément, auditer le Direct des pages profondes avec les logs ; aucun coefficient de réaffectation.",
        "Sources et intérêts : Search Engine Roundtable et PPC Land, médias spécialisés ; Search Engine Journal publie le protocole d’Andre Alpar, qui dirige Alpar Ventures. Test limité : un testeur, prompts en allemand, octobre–novembre."
      ],
      "recommendationStatus": "Immédiat / Règle de conception",
      "longDescription": "Google Analytics intègre le rapport « Generative AI » de Search Console, annoncé le 10 décembre et observé chez des utilisateurs à partir des 14 et 15. Il affiche impressions, clics et taux de clics des pages dans AI Overviews et AI Mode, par page, pays et appareil, avec des données depuis le 18 mai 2026 et un délai d’environ 48 heures. Il exige la liaison du flux web à Search Console et la publication de la collection Search Console, non publiée par défaut. Ces métriques restent séparées des sessions et des événements clés : le rapport ne dit pas ce que fait le visiteur après le clic. C’est un suivi du rapport Search Console traité en S50.\n\nLe test d’Andre Alpar, publié le 14 décembre, montre l’autre face : sur 24 combinaisons de six assistants et quatre chemins d’accès, 6 sont classées AI Assistant et 18 en Direct. Un référent arrive dans 2 cas, une balise UTM dans 4 ; le signal serveur Sec-Fetch-Site cross-site apparaît dans 13 cas, sans identifier l’assistant. Les limites sont fortes : un testeur, un pays, des prompts en allemand, octobre et novembre 2026. L’auteur précise que 18 sur 24 n’est pas un facteur de correction. La consolidation ramène le badge de CRITIQUE à IMPORTANT : il s’agit de qualité de mesure, pas d’une exposition urgente.\n\nPour une école, les deux sujets se complètent sans se fusionner : le rapport Analytics donne l’exposition IA dans Google, les logs et le Direct des pages profondes donnent une partie des visites issues d’autres assistants. Garder les séries distinctes, documenter les règles de lecture et ne réaffecter aucun historique.",
      "sourceIds": [
        20,
        21,
        7
      ]
    },
    {
      "id": 7,
      "domainName": "UX conversationnelle et web agentique",
      "code": "UX",
      "category": "UX",
      "titre": "Voix, caméra et écran : rendre le partage visible",
      "badge": "À SURVEILLER",
      "previousBadge": null,
      "editorialStatus": "ACTUALITÉ",
      "subjectsCount": 1,
      "description": "OpenAI annonce le 18 décembre la vidéo et le partage d’écran dans ChatGPT Voice sur mobile pour Plus et Pro. L’audio et la vidéo n’ont pas le même périmètre.",
      "details": [
        "Faits : entrée officielle du 18 décembre ; partage caméra ou écran pendant une conversation dans les applications iOS et Android pour Plus et Pro ; quinze nouvelles voix, y compris pour Free et Go.",
        "Disponibilité déclarée : audio seul pour Free et Go sur web, ordinateur et mobile ; vidéo et écran réservés aux offres et surfaces annoncées ; Enterprise et Edu non mentionnés.",
        "Impact pour une école : un document ou un formulaire peut servir de contexte visuel ; prévoir une voie textuelle ou audio et un arrêt clairement identifiable.",
        "Recommandation (Règle de conception / Indicatif) : tester état de capture, arrêt, contrôle avant partage et continuité avec données factices ; mesurer l’accessibilité séparément.",
        "Source et intérêt : OpenAI, éditeur du produit, intérêt commercial direct ; aucune mesure indépendante d’accessibilité ou d’usage. Badge ramené à À SURVEILLER faute d’accès institutionnel annoncé pour la vidéo."
      ],
      "recommendationStatus": "Règle de conception / Indicatif",
      "longDescription": "L’entrée OpenAI du 18 décembre annonce une conversation vocale enrichie par caméra et partage d’écran. Plus et Pro peuvent transmettre ce contexte dans les applications iOS et Android ; quinze nouvelles voix arrivent aussi, y compris pour Free et Go. Le fait retenu est l’annonce du déploiement multimodal, distinct de la réunion Chat/Work du 14 décembre. Les deux entrées partagent une seule URL de référence.\n\nL’audio seul est indiqué pour Free et Go sur web, ordinateur et mobile. La vidéo et l’écran concernent les offres et surfaces précisées ; Enterprise et Edu ne sont pas mentionnés. Ce découpage change le parcours de repli : un service ne peut demander une capture comme seule voie d’assistance à tous ses publics. OpenAI est l’éditeur du produit ; aucun test indépendant d’adoption, d’erreur ou d’accessibilité n’accompagne l’annonce.\n\nPour une école, l’intérêt serait une aide sur un écran ou un document public. Un prototype doit rendre le partage actif visible, permettre l’arrêt et prévenir l’envoi d’informations personnelles non nécessaires. Le parcours textuel ou audio doit permettre de poursuivre la tâche sans caméra. Tester ces exigences avec des données factices et une revue accessibilité. La consolidation ramène le badge à À SURVEILLER : la fonction ne vise pas encore les offres institutionnelles.",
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
        "Faits : annonce du 16 décembre ; modèle construit sur Gemini 4 pour la découverte et la correction de vulnérabilités, les tests d’intrusion, la rétro-ingénierie et le red teaming de systèmes d’IA.",
        "Accès annoncé : partenaires approuvés via un nouveau niveau Fairwind Beacon, à vérification renforcée ; accès par API prévu pour d’autres partenaires, avec un tarif annoncé.",
        "Résultats déclarés par Google : sur le code de Chromium, cinq fois plus de vulnérabilités vérifiées que des modèles concurrents, dont 140 inconnues ; aucune validation indépendante lue.",
        "Impact pour une école : le sujet porte sur la gouvernance d’un futur agent défensif, pas sur une recommandation d’achat ou un accès acquis.",
        "Recommandation (Indicatif / À arbitrer) : attendre l’éligibilité et des évaluations indépendantes ; tout éventuel pilote doit isoler les cibles autorisées, la validation humaine, les journaux et l’arrêt.",
        "Source et intérêt : Google promeut son propre modèle et ses partenaires ; intérêt commercial direct, performances non vérifiées de manière indépendante."
      ],
      "recommendationStatus": "Indicatif / À arbitrer",
      "longDescription": "Google annonce le 16 décembre Gemini Titanium, un modèle de cybersécurité construit sur Gemini 4. Le périmètre couvre la découverte et la correction de vulnérabilités, l’exploitation en test autorisé, les tests d’intrusion, la rétro-ingénierie de logiciels malveillants, l’appui aux opérations de sécurité et le red teaming de systèmes d’IA. L’accès est réservé à des partenaires approuvés via un nouveau niveau Fairwind Beacon, à vérification renforcée ; un accès par API est prévu pour d’autres partenaires, agences et opérateurs d’infrastructures critiques.\n\nGoogle déclare que son équipe Chrome a trouvé avec ce modèle cinq fois plus de vulnérabilités vérifiées que des modèles concurrents, dont 140 inconnues. Ces chiffres sont des déclarations de l’éditeur, non vérifiées de manière indépendante. Le même jour, l’avis Drupal sur JSON:API crédite notamment un scanner automatisé d’Anthropic pour la découverte de la faille : la découverte de vulnérabilités assistée par IA apparaît désormais dans les avis publics. Ce fait est mentionné sans évaluation ; Claude, qui a rédigé cette consolidation, est développé par Anthropic.\n\nPour une école, l’action est un cadrage conditionnel : qui autorise les systèmes testés, quelles données sont accessibles et qui valide le correctif avant application ? Un futur essai exige un environnement isolé, des droits limités, des traces exportables et une procédure d’arrêt. Aucune expérimentation sur des systèmes réels n’est recommandée à partir de cette seule publication. L’analyse reste indicative, distincte de la qualification juridique et contractuelle.",
      "sourceIds": [
        8,
        16
      ]
    },
    {
      "id": 9,
      "domainName": "Innovation marketing et plateformes publicitaires",
      "code": "INNOVATION MKT",
      "category": "INNOV MKT",
      "titre": "Annonces dans les réponses IA et agent d’achat : la France attend",
      "badge": "À SURVEILLER",
      "previousBadge": null,
      "editorialStatus": "ACTUALITÉ",
      "subjectsCount": 2,
      "description": "Google étend le 16 décembre les annonces dans AI Mode et AI Overviews au Brésil et au Mexique ; la France n’est pas citée. Meta lance Muse en Inde le 15 avec 17 services connectés.",
      "details": [
        "Faits — Google : annonce du 16 décembre par le vice-président Global Ads ; extension au Brésil et au Mexique après dix pays en octobre, dont le Canada, l’Inde et l’Australie ; Royaume-Uni prévu au quatrième trimestre, non confirmé.",
        "Faits — Meta : communiqué du 15 décembre ; Muse en Inde sur iOS, Android annoncé sans date, 17 services connectés (repas, voyage, billetterie, santé) ; approbation demandée avant tout achat ou réservation.",
        "Estimations tierces : Sensor Tower estime 35,2 millions de téléchargements, dont près de 64 % issus de sources payantes, et des utilisateurs quotidiens stables autour de 6,9 millions ; chiffres non audités.",
        "Cas d’école : Grand Prix Effie France 2026, dévoilé le 7 décembre, pour « Le mal-aimé » d’Intermarché ; pénétration en hausse de 1,1 point sur les fêtes 2025 (Kantar Worldpanel) et considération en hausse de 7 points à deux mois (YouGov), selon le dossier primé.",
        "Impact pour une école : l’achat média dans les réponses IA reste hors de France ; l’agent transactionnel montre une direction, pas un canal disponible. Le cas Effie rappelle qu’une campagne se juge sur des indicateurs d’affaires mesurés par un tiers.",
        "Recommandation (Indicatif) : préparer les critères d’un test d’annonces dans les réponses IA sans budget avant disponibilité française ; adosser les KPI de campagne à des indicateurs d’affaires mesurés par un tiers.",
        "Sources et intérêts : Search Engine Roundtable et PPC Land, médias spécialisés ; TechCrunch ; CB News, presse professionnelle. Google et Meta portent un intérêt commercial direct ; les chiffres Effie sont déclarés par le dossier primé."
      ],
      "recommendationStatus": "Indicatif",
      "longDescription": "Le 16 décembre, Dan Taylor, vice-président Global Ads de Google, annonce l’arrivée des annonces dans AI Mode et AI Overviews au Brésil et au Mexique. En octobre, Google avait ouvert AI Mode aux annonces dans dix pays, dont le Canada, l’Inde et l’Australie ; le Royaume-Uni était prévu au quatrième trimestre, sans confirmation ici. La France n’est pas mentionnée. Le 15 décembre, Meta lance Muse en Inde : agent personnel sur iOS, Android annoncé sans date, 17 services connectés pour commander, réserver ou acheter, avec approbation avant chaque transaction. Sensor Tower estime 35,2 millions de téléchargements, dont près de 64 % issus de sources payantes, et des utilisateurs quotidiens stables autour de 6,9 millions ; ces chiffres ne sont pas audités.\n\nLa consolidation retire des faits le projet publicitaire « Interests » décrit par un média belge le 20 décembre : la page n’a pas pu être revérifiée, et Meta indiquait dans ses communiqués européens que les conversations Muse restent séparées de ses systèmes publicitaires. Il est suivi comme signal à vérifier. Cas d’école hors compteur de sujets : le Grand Prix Effie France 2026, dévoilé le 7 décembre, récompense « Le mal-aimé » d’Intermarché, conte de Noël porté par Romance et Zenith. Le dossier primé publie une pénétration en hausse de 1,1 point sur les fêtes 2025, environ 300 700 foyers (Kantar Worldpanel), et une considération en hausse de 7 points à deux mois (YouGov).\n\nPour une école, aucun budget n’est à engager sur les réponses IA avant une disponibilité française : préparer seulement les critères d’un test. Le cas Effie apporte une méthode transposable, pas un résultat : relier la campagne à un indicateur d’affaires mesuré par un tiers, comme les candidatures qualifiées ou la considération, plutôt qu’aux seules vues.",
      "sourceIds": [
        23,
        22,
        9,
        24
      ]
    }
  ],
  "caseStudies": [
    {
      "id": 1,
      "titre": "Effie France 2026 : « Le mal-aimé » d’Intermarché",
      "date": "7 décembre 2026",
      "statut": "Cas d’école de moins de 30 jours",
      "kpis": [
        "Pénétration d’Intermarché : +1,1 point sur les fêtes 2025 par rapport à 2024, environ 300 700 foyers supplémentaires (Kantar Worldpanel).",
        "Considération : +7 points deux mois après le lancement (YouGov)."
      ],
      "limites": "Chiffres déclarés par le dossier primé, non audités par la veille ; distribution alimentaire, non transposable telle quelle au recrutement étudiant.",
      "sourceId": 24
    }
  ],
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
      "Publication du 15 décembre, basée sur DGIST et citant un article de la revue Small Structures.",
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
      "titre": "Vérifier sur chaque instance Drupal si JSON:API est installé ; si oui, appliquer le correctif ou désinstaller le module s’il est inutile, puis examiner les journaux depuis le 16 décembre. Statut : Immédiat.",
      "domaine": "CMS / SOCLE",
      "responsable": "Web, exploitation, référent protection des données",
      "echeance": "Dès réception ; correction sans délai si concerné",
      "recommendationStatus": "Immédiat"
    },
    {
      "id": 2,
      "type": "CORRECTION",
      "titre": "Appliquer les correctifs PHP du 17 décembre sur les serveurs concernés et planifier la sortie de PHP 8.2, non maintenu après le 31 décembre. Statut : Immédiat / Rappel.",
      "domaine": "CMS / SOCLE",
      "responsable": "Exploitation, web, responsable continuité",
      "echeance": "23 décembre 2026 pour les correctifs ; plan de sortie de PHP 8.2 arrêté avant le 31 décembre",
      "recommendationStatus": "Immédiat / Rappel"
    },
    {
      "id": 3,
      "type": "CADRAGE",
      "titre": "Fixer la branche Drupal cible et le calendrier de montée de version au regard des fins de support : 21 avril 2027 pour 11.4, 18 août 2027 pour 11.5 et 12.0 ; Drupal 12 exige PHP 8.5. Statut : À arbitrer.",
      "domaine": "CMS / SOCLE",
      "responsable": "Projets digitaux, web, exploitation, prestataires d’intégration",
      "echeance": "31 janvier 2027",
      "recommendationStatus": "À arbitrer"
    },
    {
      "id": 4,
      "type": "MESURE",
      "titre": "Publier la collection Search Console dans Analytics, ouvrir le rapport Generative AI et auditer le Direct des pages profondes avec les logs ; garder les séries distinctes, sans réaffectation. Statut : Immédiat / Règle de conception.",
      "domaine": "MESURE",
      "responsable": "Data, SEO, marketing, référent protection des données",
      "echeance": "18 janvier 2027 pour un premier relevé documenté",
      "recommendationStatus": "Immédiat / Règle de conception"
    },
    {
      "id": 5,
      "type": "CONTRÔLE",
      "titre": "Annoter les dates des core updates du 2 au 18 décembre dans les tableaux de bord et auditer la fraîcheur des pages à millésime : rentrée, frais, calendriers, chiffres. Statut : Indicatif.",
      "domaine": "GOOGLE AI",
      "responsable": "SEO, contenus, responsables de programmes",
      "echeance": "15 janvier 2027, avant la core update annoncée",
      "recommendationStatus": "Indicatif"
    },
    {
      "id": 6,
      "type": "QUALIFICATION",
      "titre": "Inventorier les contenus comparatifs autopromotionnels et renforcer les pages officielles de programmes par des faits sourcés ; relever d’abord les liens des réponses IA sur un panel de requêtes en français. Statut : Indicatif / À arbitrer.",
      "domaine": "ZERO-CLICK / GEO",
      "responsable": "SEO, contenus, marketing",
      "echeance": "31 janvier 2027",
      "recommendationStatus": "Indicatif / À arbitrer"
    },
    {
      "id": 7,
      "type": "CADRAGE",
      "titre": "Vérifier les hôtes Bing éligibles, l’état du choix temporaire et les préférences permanentes d’entraînement et de grounding. Conserver les anciens contrôles pendant la transition. Statut : Règle de conception / À arbitrer.",
      "domaine": "SCHEMA / ACCÈS",
      "responsable": "SEO, web, référent protection des données",
      "echeance": "18 janvier 2027 pour l’inventaire ; contrôles prêts avant le 1er février 2027",
      "recommendationStatus": "Règle de conception / À arbitrer"
    },
    {
      "id": 8,
      "type": "GOUVERNANCE",
      "titre": "Si un espace ChatGPT Business ou Enterprise existe, vérifier les rôles ayant accès au navigateur intégré et à la création de fichiers, ainsi que les règles sur les données ; tester voix et caméra avec des données factices. Statut : Règle de conception / À arbitrer.",
      "domaine": "GOOGLE AI / UX",
      "responsable": "Référent IA, systèmes d’information, protection des données, UX",
      "echeance": "18 janvier 2027",
      "recommendationStatus": "Règle de conception / À arbitrer"
    }
  ],
  "signauxEmergents": [
    {
      "titre": "La fraîcheur devient un critère annoncé",
      "description": "Orientation indicative : Google annonce pour janvier une core update centrée sur l’évaluation des contenus, dont la fraîcheur. Indicateur : variations des pages à millésime après le déploiement, comparées à des pages stables.",
      "horizon": "Janvier–février 2027"
    },
    {
      "titre": "La page officielle passe devant le palmarès maison",
      "description": "Orientation indicative : sur un panel logiciel américain, les réponses AI Overviews délaissent les listes autopromotionnelles. Indicateur : part des pages officielles d’une école parmi les liens d’un panel de réponses IA en français, relevée à dates fixes.",
      "horizon": "1–3 mois"
    },
    {
      "titre": "La mesure IA se lit à deux endroits",
      "description": "Orientation indicative : l’exposition IA arrive dans Analytics, les visites d’autres assistants restent en partie en Direct. Indicateur : écarts documentés entre clics IA du rapport et visites attribuées, sans fusion des séries.",
      "horizon": "Premier relevé sous 30 jours"
    },
    {
      "titre": "Les préférences IA deviennent une transition de configuration",
      "description": "Orientation indicative : suivre séparément entraînement et grounding. Indicateur : hôtes éligibles, choix temporaire verrouillé et contrôles permanents découverts au crawl.",
      "horizon": "Janvier–mars 2027 ; contrôle final avant septembre si nécessaire"
    },
    {
      "titre": "La découverte de failles par IA accélère les correctifs",
      "description": "Orientation indicative : un modèle défensif s’ouvre à des partenaires et un avis public crédite un scanner automatisé. Indicateur : délai entre avis et correctif sur le périmètre, nombre d’avis du socle traités par trimestre.",
      "horizon": "3–6 mois"
    },
    {
      "titre": "Le signal conversationnel peut rejoindre la publicité",
      "description": "À vérifier : un média belge décrit le 20 décembre un réglage « Interests » transmettant des intérêts issus de Muse aux publicités Facebook et Instagram, au plus tôt le 31 mars 2027 ; non revérifié, et contraire aux communiqués européens de Meta. Indicateur : documentation officielle de Meta.",
      "horizon": "Avant le 31 mars 2027"
    }
  ],
  "tendancesPassees": [
    {
      "titre": "La visibilité ne remplace pas le résultat aval",
      "description": "Mémoire S48–S51 : citations, impressions, clics et candidatures sont des unités distinctes. S52 ajoute l’exposition IA dans Analytics, sans relier le clic à la candidature."
    },
    {
      "titre": "Les fins de support se pilotent avant l’échéance",
      "description": "Mémoire S49–S51 : fins de support, candidates et sorties stables avaient été suivies. S52 rappelle la fin de PHP 8.2 au 31 décembre et date les fins de support Drupal, sans les compter comme sujets nouveaux."
    },
    {
      "titre": "La collecte réelle prime sur l’écran de consentement",
      "description": "Mémoire S48–S51 : les flux avant envoi et les préférences navigateur avaient été examinés. Le masquage data S52 n’annule pas ces contrôles de conception."
    },
    {
      "titre": "Les droits doivent couvrir chaque voie d’accès",
      "description": "Mémoire S50–S51 : interface, API et permissions doivent rester cohérentes. La faille JSON:API de S52 touche précisément une voie d’accès par API."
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
      "titre": "Un cas se juge sur des indicateurs d’affaires",
      "description": "Mémoire S42–S43 : Currys et Chili’s restent des cas antérieurs. S52 retient l’Effie 2026 pour ses indicateurs de pénétration et de considération, déclarés par le dossier primé."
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
