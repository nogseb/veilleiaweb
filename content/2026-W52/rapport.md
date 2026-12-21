# VEILLE IA & WEB — S52

ISO 2026-W52 — 21 décembre 2026. Fenêtre : 14–21 décembre 2026 inclus. Clôture de la collecte : 21 décembre 2026 à 06 h 13 Europe/Paris.

7 domaines couverts sur 9 · 11 sources citées, soit 11 URL distinctes · 8 sujets · 1 Bonus hors domaines. Les sources ne sont pas un compteur de preuves indépendantes.

## SIGNAL MAJEUR DE LA SEMAINE

### Contrôler le socle avant de déléguer à l’IA

16 déc. — Le 16 décembre, Drupal publie un avis de contrôle d’accès aux données et signale une exploitation en cours ; des correctifs sont disponibles. Pour une école, vérifier en privé le périmètre API concerné et corriger sans attendre s’il existe. Aucun nombre de sites exposés n’est publié : la date repère l’alerte, sans mesurer le risque local. [5] [6]

## TABLEAU DE BORD

| Domaine | Badge | Statut | Sujets | Décision pour une école |
|---|---|---|---:|---|
| Moteurs de réponse IA | À SURVEILLER | ACTUALITÉ | 1 | Vérifier la disponibilité avant test |
| Données structurées et accès des robots | IMPORTANT | SUIVI | 1 | Préparer la transition des préférences |
| CMS et socle technique | CRITIQUE | ACTUALITÉ | 2 | Inventorier et corriger si concerné |
| Mesure et attribution | CRITIQUE | ACTUALITÉ | 1 | Contrôler la provenance sans réaffectation |
| UX conversationnelle et web agentique | IMPORTANT | ACTUALITÉ | 1 | Tester partage visible et parcours de repli |
| IA en production et gouvernance | À SURVEILLER | ACTUALITÉ | 1 | Cadrer sans essai sur systèmes réels |
| Innovation marketing et plateformes publicitaires | À SURVEILLER | ACTUALITÉ | 1 | Suivre la documentation, pas activer |

Le zero-click/GEO et la data/consentement sont masqués : les requêtes et motifs figurent au journal. Aucun cas KPI indépendant qualifié ; la rubrique de cas est masquée.

## SYNTHÈSE EXÉCUTIVE

Le web de recrutement doit d’abord rester disponible et protéger ses données : les nouveaux correctifs du socle imposent un inventaire privé et une action conditionnelle immédiate. Bing prépare une transition qui sépare l’entraînement des modèles de l’utilisation de contenus pour construire des réponses, avec des échéances publiées pour 2027. Côté data, le test de tracking publié le 14 décembre montre que le canal Direct peut recevoir des clics d’assistants IA ; ses observations d’octobre et novembre ne donnent aucun coefficient de correction. L’expérience unifiée de ChatGPT et son interface vocale multimodale rapprochent réponse et action, mais leurs disponibilités restent segmentées. En IA de production, Google annonce une défense cyber à accès restreint ; les performances éditeur ne justifient pas un essai sur des systèmes réels. L’innovation marketing passe par un lancement de commerce conversationnel en Inde et un projet de signal publicitaire issu des conversations, sans disponibilité européenne établie. Pour une école, la décision utile est de corriger les périmètres concernés, fiabiliser la mesure et préparer des tests réversibles, sans nouveau pilote média ni transfert de données sensibles. [1] [2] [3] [4] [5] [6] [7] [8] [9] [10]

## CARTES D’ANALYSE

### 1. Moteurs de réponse IA

Badge : À SURVEILLER — ACTUALITÉ — 1 sujet(s).

#### ChatGPT unifie la conversation, sans accès institutionnel annoncé

Faits : l’entrée officielle du 14 décembre réunit Chat et Work ; le raisonnement supérieur peut ouvrir la création de fichiers et l’action web dans une même conversation. [1]

Disponibilité déclarée : lancement progressif ; pays et offres grand public précisés, anglais dans les cinq premiers pays. Business, Enterprise et Edu sont exclus à l’annonce ; la France n’est pas annoncée. [1]

Impact pour une école : une réponse peut se prolonger en action, mais un accès grand public ne vaut pas disponibilité pour une équipe ou ses publics.

Recommandation (Indicatif / Règle de conception) : vérifier pays, offre et langue avant un test avec données factices ; tester confirmation, journal des actions et arrêt avant toute connexion sensible.

Source et intérêt : OpenAI, éditeur du produit, intérêt commercial direct ; annonce sans mesure indépendante de disponibilité.

Analyse indicative : L’entrée OpenAI du 14 décembre annonce la réunion de Chat et Work dans une conversation. Pour une tâche complexe, ChatGPT peut passer à un niveau de raisonnement supérieur. À partir du niveau moyen, le navigateur intégré et la création ou modification de fichiers dans le cloud peuvent prolonger la réponse par une action. Le fait nouveau est cette expérience unifiée et son déploiement annoncé, pas une mesure de réussite sur le web.

OpenAI indique un déploiement progressif dans la journée. L’accès déclaré concerne Free, Plus et Pro aux États-Unis, au Royaume-Uni, au Canada, en Australie et en Nouvelle-Zélande. Go, Plus et Pro sont indiqués en Inde. Le lancement est en anglais dans les cinq premiers pays ; Business, Enterprise et Edu sont exclus à l’annonce. La source ne publie ni taux de comptes servis ni disponibilité française. OpenAI est l’éditeur et porte un intérêt commercial direct.

Pour une école, préparer les critères d’un test plutôt que connecter un service métier : pays, offre, langue et droits doivent être confirmés. Sur un compte de test sans donnée sensible, vérifier les sources consultées, les actions proposées, les confirmations et le retour à une conduite humaine. La disponibilité effective reste un contrôle préalable. Le volet caméra et écran, annoncé séparément le 18 décembre, appartient à la carte UX et ne constitue pas un second sujet dans ce domaine. [1]

Sources — ChatGPT release notes — entrées des 14 et 18 décembre 2026 — OpenAI Help Center — 14 décembre 2026 [1].

### 3. Données structurées et accès des robots

Badge : IMPORTANT — SUIVI — 1 sujet(s).

#### Bing sépare entraînement et grounding pendant la transition

Faits : déploiement rapporté le 15 décembre pour les sites détectés avec NoArchive ou NoCache ; le réglage temporaire couvre le grounding durant le recrawl. [2]

Calendrier publié : nouvelles préférences honorées au crawl à partir du 1er février 2027 ; anciens contrôles à conserver au moins jusqu’au 1er mars. Le temporaire expire au réglage permanent découvert ou au 30 septembre 2027. [2]

Impact pour une école : si un hôte est éligible, séparer les préférences d’entraînement et de construction de réponses, puis contrôler les directives réellement servies.

Recommandation (Règle de conception / À arbitrer) : vérifier l’éligibilité et le verrouillage du choix temporaire, préparer les contrôles permanents et conserver les anciennes directives pendant la transition.

Source et intérêt : Search Engine Roundtable ; l’auteur exerce aussi une activité de conseil SEO. Le déploiement est rapporté par cette publication, sans source Microsoft directement lue.

Analyse indicative : Search Engine Roundtable rapporte le 15 décembre le début du déploiement dans Bing Webmaster Tools de préférences IA temporaires. Le dispositif vise les éditeurs éligibles dont le site était détecté avec NoArchive ou NoCache à cette date. Le grounding désigne ici l’utilisation des contenus pour construire une réponse IA. Le choix temporaire le couvre pendant que Bing recrawle le site ; l’entraînement doit être réglé séparément. Le fait nouveau est le déploiement rapporté dans la fenêtre.

L’entraînement se contrôle dans robots.txt ou dans les balises de page. Le grounding se contrôle dans les balises meta ou les en-têtes HTTP. Les nouvelles préférences doivent être honorées lors du crawl à partir du 1er février 2027. Les anciens contrôles doivent rester jusqu’au moins le 1er mars. Le temporaire prend fin à la découverte du réglage permanent ou au 30 septembre 2027, selon la première échéance. L’article décrit un choix modifiable pendant 24 heures, puis verrouillé ; il faut vérifier l’état réel du compte avant de décider.

Pour une école, l’action est conditionnelle à l’éligibilité d’un hôte : consigner le choix, publier les contrôles permanents aux bons emplacements et tester la réponse servie aux robots. L’éligibilité aux résultats traditionnels reste distincte. La source est journalistique ; Barry Schwartz exerce aussi une activité de conseil SEO. La publication Microsoft mentionnée dans l’article n’a pas été lue séparément. [2]

Sources — Bing Webmaster Tools Rolls Out Temporary AI Preferences — Search Engine Roundtable — 15 décembre 2026 [2].

### 4. CMS et socle technique

Badge : CRITIQUE — ACTUALITÉ — 2 sujet(s).

#### Socle : deux nouveaux correctifs, une urgence conditionnelle

Faits — Drupal : avis du 16 décembre, score éditeur 17/25, contrôle d’accès aux données par une API et exploitation en cours signalée. CERT-FR reprend le risque le 17 décembre. [3] [4] [5] [6]

Faits — PHP : correctifs datés du 17 décembre dans le changelog officiel ; bulletin CERT-FR publié le 17 et mis à jour le 18. Les preuves de concept rapportées y ont une confiance non qualifiée. [3] [4] [5] [6]

Impact pour une école : confidentialité et continuité si le périmètre concerné existe ; aucun composant installé ni incident local n’est présumé.

Recommandation (Immédiat) : vérifier l’inventaire privé, appliquer les correctifs pertinents, examiner les journaux et tester le retour arrière ; une mesure temporaire exige une analyse d’impact.

Sources et intérêts : projets open source PHP et Drupal, sans intérêt commercial déclaré dans les pages ; CERT-FR, autorité publique sans intérêt commercial. L’exploitation signalée est une déclaration Drupal.

Analyse indicative : Drupal publie le 16 décembre un nouvel avis de contrôle d’accès aux données par une API du socle. L’éditeur le classe critique, avec un score de 17/25, et signale une exploitation en cours. Les correctifs sont disponibles. La présence du périmètre API visé conditionne l’exposition : l’avis exclut les sites qui ne le possèdent pas. CERT-FR publie une reprise le 17 décembre, sans dénominateur de sites touchés ni volume d’attaques. La mention d’exploitation vient de Drupal, pas d’un constat dans une école.

PHP date de nouveaux correctifs du 17 décembre dans son changelog. Le bulletin CERT-FR du même jour, mis à jour le 18, décrit plusieurs risques pour le serveur et les données. Des preuves de concept y sont rapportées avec une confiance non qualifiée ; aucune exploitation active PHP n’est affirmée ici. Le sujet retenu est cette publication nouvelle. Les calendriers de fin de support déjà suivis ne sont pas comptés comme une actualité supplémentaire.

Pour une école, faire vérifier en privé les composants réellement exécutés et leur périmètre d’exposition. Si concerné, corriger sans attendre, contrôler les journaux et les droits, puis vérifier la continuité du service. À défaut de correction immédiate, une restriction temporaire doit être testée et documentée. Prévoir sauvegarde, recette et retour arrière. Le badge CRITIQUE exprime la priorité éditoriale liée à la confidentialité et à l’urgence ; il n’attribue aucune configuration ni incident à une école. [3] [4] [5] [6]

Sources — PHP — nouveaux correctifs du 17 décembre — PHP — 17 décembre 2026 [3] ; CERT-FR — bulletin de correction du socle PHP — CERT-FR — 17 décembre 2026 [4] ; Drupal — avis du 16 décembre sur le contrôle d’accès aux données — Drupal — 16 décembre 2026 [5] ; CERT-FR — reprise de l’avis Drupal sur les données — CERT-FR — 17 décembre 2026 [6].

### 6. Mesure et attribution

Badge : CRITIQUE — ACTUALITÉ — 1 sujet(s).

#### Direct peut masquer l’origine IA : vérifier les artefacts

Faits : publication du 14 décembre ; six systèmes et quatre chemins d’accès, soit 24 combinaisons retenues. Le protocole totalise 30 clics en octobre–novembre. [7]

Résultat publié : 6 des 24 clics sont classés AI Assistant et 18 Direct ; liens de départ sans UTM, logs d’hébergement, logger serveur et propriété GA4 dédiée.

Impact pour une école : la provenance IA peut manquer dans l’attribution. Le canal Direct et le signal HTTP cross-site ne permettent pas, seuls, d’identifier l’IA.

Recommandation (Immédiat / Règle de conception) : croiser pages d’atterrissage, logs et balisage contrôlé, attendre le traitement et retester ; ne pas corriger les séries avec le ratio du test.

Source et intérêt : Search Engine Journal ; Andre Alpar dirige Alpar Ventures. Le protocole de l’auteur est une observation limitée, sans résultat commercial d’une école.

Analyse indicative : Search Engine Journal publie le 14 décembre le protocole d’Andre Alpar sur l’attribution de clics d’assistants IA. Les observations datent d’octobre et novembre 2026 : 30 clics au total, avec 24 combinaisons retenues entre six systèmes et quatre chemins d’accès. Le résultat publié est de 6 clics classés AI Assistant et 18 classés Direct. Il compte des combinaisons testées, pas une proportion représentative des visites d’une école.

Les liens de départ ne comportaient pas de balise UTM. Le test croise logs d’hébergement, logger serveur et propriété GA4 dédiée, avec un traitement pouvant atteindre deux jours. Un référent arrive dans 2/24 combinaisons ; une balise de lien dans 4/24. Le signal Sec-Fetch-Site=cross-site apparaît dans 13/24, mais GA4 ne le lit pas nativement. Ce signal décrit une provenance intersites, sans identifier l’IA. La sélection reste limitée : un testeur, des comptes et prompts restreints, des combinaisons souvent observées une seule fois. Plusieurs assistants et environnements sont absents. L’auteur dirige Alpar Ventures, intérêt commercial indirect déclaré.

Pour une école, vérifier les visites Direct sur des pages profondes et les comparer aux artefacts disponibles, à dates et règles de consentement constantes. Un test contrôlé doit documenter les paramètres des liens, les accès observés et le délai de traitement. Éviter le double comptage et toute réaffectation rétroactive fondée sur ces 18 clics. La publication qualifie une alerte de qualité de mesure, pas un KPI de recrutement ni un nouveau déploiement GA4. [7]

Sources — The Tracking Gaps And Pitfalls Of GEO: GA4 Missed 18 Of 24 Clicks From AI Assistants — Search Engine Journal — 14 décembre 2026 [7].

### 7. UX conversationnelle et web agentique

Badge : IMPORTANT — ACTUALITÉ — 1 sujet(s).

#### Voix, caméra et écran : rendre le partage visible

Faits : entrée officielle du 18 décembre ; partage caméra ou écran pendant une conversation dans les applications iOS et Android pour Plus et Pro. [1]

Disponibilité déclarée : audio seul indiqué pour Free et Go sur web, ordinateur et mobile ; vidéo et écran réservés aux offres et surfaces annoncées. [1]

Impact pour une école : un document ou un formulaire peut servir de contexte visuel ; prévoir une voie textuelle ou audio et un arrêt clairement identifiable.

Recommandation (Règle de conception / Indicatif) : tester état de capture, arrêt, contrôle avant partage et continuité avec données factices ; mesurer l’accessibilité séparément.

Source et intérêt : OpenAI, éditeur du produit, intérêt commercial direct ; aucune mesure indépendante d’accessibilité ou d’usage.

Analyse indicative : L’entrée OpenAI du 18 décembre annonce une conversation vocale enrichie par caméra et partage d’écran. Plus et Pro peuvent transmettre ce contexte dans les applications iOS et Android. L’exemple éditeur consiste à montrer un menu et demander des options végétariennes. Le fait retenu est l’annonce du déploiement multimodal, distinct de la réunion Chat/Work du 14 décembre. Les deux entrées partagent une seule URL de référence.

L’audio seul est indiqué pour Free et Go sur web, ordinateur et mobile. La vidéo et l’écran concernent les offres et surfaces précisées. Ce découpage change le parcours de repli : un service ne peut demander une capture comme seule voie d’assistance à tous ses publics. OpenAI est l’éditeur du produit ; aucun test indépendant d’adoption, d’erreur ou d’accessibilité n’accompagne la collecte. La disponibilité effective des comptes doit être vérifiée avant toute expérimentation.

Pour une école, l’intérêt serait une aide sur un écran ou un document public. Un prototype doit rendre le partage actif visible, permettre l’arrêt et prévenir l’envoi d’informations personnelles non nécessaires. Le parcours textuel ou audio doit permettre de poursuivre la tâche sans caméra. Tester ces exigences avec des données factices et une revue accessibilité. La confirmation d’achat rapportée par la presse le 17 décembre n’est pas un second sujet : la collecte n’établit pas qu’il s’agisse d’un mécanisme nouvellement lancé dans la fenêtre. [1]

Sources — ChatGPT release notes — entrées des 14 et 18 décembre 2026 — OpenAI Help Center — 14 décembre 2026 [1].

### 8. IA en production et gouvernance

Badge : À SURVEILLER — ACTUALITÉ — 1 sujet(s).

#### Défense cyber agentique : accès restreint avant les performances

Faits : annonce du 16 décembre ; découverte et validation de problèmes de sécurité, correctifs, analyse binaire et opérations défensives. [8]

Accès annoncé : partenaires approuvés avec vérification renforcée ; déploiement dans les équipes Google et ouverture progressive, pas disponibilité grand public.

Impact pour une école : le sujet porte sur la gouvernance d’un futur agent défensif, pas sur une recommandation d’achat ou un accès acquis.

Recommandation (Indicatif / À arbitrer) : attendre l’éligibilité et des évaluations indépendantes ; tout éventuel pilote doit isoler les cibles autorisées, la validation humaine, les journaux et l’arrêt.

Source et intérêt : Google promeut son propre modèle et ses partenaires ; intérêt commercial direct, aucune validation indépendante de performance retenue.

Analyse indicative : Google annonce le 16 décembre Gemini Titanium, un modèle spécialisé pour des workflows de cybersécurité. Le périmètre présenté couvre la découverte et validation de problèmes, les correctifs, la rétro-ingénierie, les opérations de sécurité et l’évaluation défensive d’IA. L’accès est limité à des partenaires approuvés, avec vérification renforcée et contrôles de sécurité. Google cite des organisations d’infrastructures critiques et des acteurs autorisés de recherche et de défense. Le fait qualifié est cette annonce et son cadre d’accès.

Google indique un déploiement dans ses propres équipes et une ouverture progressive par interface de programmation et chaîne de correction. L’annonce n’établit pas une disponibilité pour une école. Les performances publiées mélangent tests internes, partenaires et benchmarks dont les dates ne sont pas toutes séparées de l’annonce. Elles ne sont pas reprises comme résultat indépendant ni comme gain de productivité. Google porte un intérêt commercial direct.

Pour une école, l’action est un cadrage conditionnel : qui autorise les systèmes testés, quelles données sont accessibles et qui valide le correctif avant application ? Un futur essai exige un environnement isolé, des droits limités, des traces exportables et une procédure d’arrêt. Aucune expérimentation sur des systèmes réels n’est recommandée à partir de cette seule publication. Les pages européennes de gouvernance lues sont antérieures à la fenêtre ; cette édition ne formule aucune nouvelle obligation AI Act. L’analyse proposée est indicative, distincte de la qualification juridique et contractuelle. [8]

Sources — Google — annonce d’une défense cyber à accès restreint — Google Blog / Google DeepMind — 16 décembre 2026 [8].

### 9. Innovation marketing et plateformes publicitaires

Badge : À SURVEILLER — ACTUALITÉ — 1 sujet(s).

#### Muse : commerce en Inde, signal publicitaire encore annoncé

Faits — déploiement : TechCrunch rapporte le 15 décembre le lancement de Muse en Inde, sur iOS puis Android, avec intégrations de services et paiements UPI. [9] [10]

Faits — annonce rapportée : MM.be décrit le 20 décembre Interests, synthèse d’intérêts issue des conversations vers Facebook et Instagram ; activation au plus tôt le 31 mars 2027. [9] [10]

Périmètre publié : opt-in rapporté pour les utilisateurs actuels et défaut prévu pour de nouveaux utilisateurs liés à d’autres profils ; disponibilité européenne et accès direct des annonceurs non établis. [9] [10]

Impact pour une école : le suivi concerne le devenir commercial d’un signal conversationnel, sans ciblage disponible ni rendement démontré.

Recommandation (Indicatif / Contractuel) : demander une documentation officielle sur pays, contrôle utilisateur, retrait, conservation et mesure ; ne pas engager de pilote média sur cette seule annonce.

Sources et intérêts : TechCrunch, média financé notamment par publicité et affiliation ; MM.be, média spécialisé hors liste, sans contenu sponsorisé identifié dans la page. Meta porte un intérêt commercial au projet rapporté.

Analyse indicative : TechCrunch rapporte le 15 décembre le lancement de Muse en Inde, d’abord sur iOS puis sur Android, avec intégrations de livraison, voyage, divertissement, commerce et services. Le paiement UPI fait partie du parcours décrit. Ce déploiement constitue une nouvelle surface de commerce conversationnel, pas un outil publicitaire démontré pour une école en France.

MM.be publie le 20 décembre une description du connecteur Interests. Selon cet article, Meta prévoit de transmettre à Facebook et Instagram une synthèse des intérêts issus des conversations pour personnaliser les publicités, au plus tôt à partir du 31 mars 2027. L’article rapporte un opt-in pour les utilisateurs actuels et une activation par défaut pour de nouveaux utilisateurs disposant d’autres profils Meta. Le périmètre européen et l’accès direct des annonceurs au signal ne sont pas annoncés. La source officielle Meta n’a pas été lue de manière fiable ; MM.be est retenu par exception hors liste, comme seule page lisible du dossier décrivant précisément ce mécanisme.

Pour une école, conserver un suivi documentaire avant tout achat ou test. Demander pays, contrôle utilisateur, retrait, conservation et reporting, puis faire examiner les conditions applicables. Les estimations commerciales citées dans TechCrunch ne sont pas reprises : leur méthodologie complète n’a pas été lue. Aucun KPI indépendant de campagne ne qualifie un cas de la semaine. L’analyse reste indicative ; le projet rapporté ne crée aucune conclusion juridique ni disponibilité garantie. [9] [10]

Sources — TechCrunch — lancement de Muse en Inde — TechCrunch — 15 décembre 2026 [9] ; Meta va exploiter les données de Muse à des fins publicitaires — MM.be — 20 décembre 2026 [10].

## BONUS #10 — ROBOTIQUE ET FUTUR

### Des fibres rendent le mouvement d’un robot souple visible

Le 15 décembre 2026, ScienceDaily relaie des travaux de DGIST sur des fibres qui s’illuminent quand un robot souple se déforme. Placées en maillage, elles rendent visibles les zones pliées ou étirées, sans batterie pour le capteur. Le récit de laboratoire rapporte plus de 200 % d’étirement et plus de 1 000 cycles de déformation dans les essais de fibres. La page cite un article académique, mais aucun produit opérationnel ni test utilisateur. Pour une école, le sujet nourrit un démonstrateur pédagogique de robotique souple, sans projet d’achat. Ce qu’on en retient : le retour visuel mérite des essais de précision et d’intégration avant un usage réel. [11]

Statut : récit de laboratoire publié le 15 décembre ; date des travaux non établie. ScienceDaily reprend DGIST, qui valorise sa recherche ; la référence académique fournie n’a pas été lue dans la collecte. Source — Scientists give robots glowing skin that lights up with every move — ScienceDaily (source indiquée : DGIST) — 15 décembre 2026 [11].

## ACTIONS PRIORITAIRES

| ID | Action et statut | Équipes responsables | Échéance proposée |
|---:|---|---|---|
| 1 | Vérifier en privé le périmètre API visé par l’avis du socle ; si concerné, corriger sans attendre et examiner les journaux. Statut : Immédiat. | Web, exploitation, référent protection des données | 21 décembre 2026 pour lancer le contrôle ; correction sans délai si concerné |
| 2 | Si les serveurs sont concernés, appliquer les nouveaux correctifs du 17 décembre, tester la continuité et documenter le retour arrière. Statut : Immédiat. | Exploitation, web, responsable continuité | 23 décembre 2026 ; ne pas attendre cette date si le risque est confirmé |
| 3 | Auditer des visites Direct sur pages profondes avec logs, liens contrôlés et délai de traitement ; garder les séries sans coefficient de réaffectation. Statut : Immédiat / Règle de conception. | Data, SEO, marketing, référent protection des données | 18 janvier 2027 pour un premier test documenté |
| 4 | Vérifier les hôtes Bing éligibles, l’état du choix temporaire et les préférences permanentes d’entraînement et de grounding. Conserver les anciens contrôles pendant la transition. Statut : Règle de conception / À arbitrer. | SEO, web, référent protection des données | 18 janvier 2027 pour l’inventaire ; contrôles prêts avant le 1er février 2027 |
| 5 | Préparer un test de conversation et de partage multimodal avec données factices : disponibilité, confirmation, capture visible, arrêt et alternative accessible. Statut : Indicatif / Règle de conception. | UX, projets digitaux, admissions, référent accessibilité | 18 janvier 2027 pour décider ; exécution seulement si accès confirmé |
| 6 | Rédiger les exigences d’un éventuel agent de défense : cibles autorisées, environnement isolé, validation humaine des correctifs, journaux et arrêt. Statut : Indicatif / À arbitrer. | Référent sécurité, web, référent IA, juridique | 18 février 2027, avant toute décision de pilote |
| 7 | Obtenir la documentation officielle du signal publicitaire conversationnel : pays, contrôle utilisateur, retrait, conservation et mesure ; aucune activation sans périmètre confirmé. Statut : Indicatif / Contractuel. | Marketing, data, achats, juridique, protection des données | 18 février 2027 pour le premier contrôle ; nouvelle revue avant le 31 mars 2027 |

Les échéances d’action sont des propositions éditoriales pour une école, pas des échéances juridiques. L’inventaire local et les droits applicables restent privés.

## SIGNAUX ÉMERGENTS

### La mesure IA reste une chaîne de provenance

Orientation indicative : confronter attribution et traces techniques sans reclasser automatiquement Direct. Indicateur : écarts documentés entre visites testées, logs et canal final, avec fenêtre et consentement constants. Horizon : Premier test sous 30 jours, puis 1–3 mois.

### Les préférences IA deviennent une transition de configuration

Orientation indicative : suivre séparément entraînement et grounding. Indicateur : hôtes éligibles, choix temporaire verrouillé et contrôles permanents découverts au crawl. Horizon : Janvier–mars 2027 ; contrôle final avant septembre si nécessaire.

### Le contexte visuel doit avoir un état et un arrêt

Orientation indicative : concevoir une alternative à la capture. Indicateur : disponibilité vérifiée par offre et appareil, partage actif identifiable, arrêt et continuité testés sans vidéo. Horizon : Avant prototype, puis 1–3 mois.

### L’agent défensif se juge d’abord sur ses autorisations

Orientation indicative : attendre l’accès confirmé et une validation extérieure. Indicateur : critères d’éligibilité, cibles autorisées, journaux exportables, validation humaine et résultats indépendants publiés. Horizon : 3–6 mois, conditionnel à l’ouverture.

### Le signal conversationnel peut quitter l’assistant

Orientation indicative : surveiller le projet Interests sans achat anticipé. Indicateur : documentation officielle des pays, du retrait, de la conservation et de l’usage effectif dans les publicités. Horizon : Avant le 31 mars 2027 annoncé au plus tôt, puis au déploiement.

## MÉMOIRE STRATÉGIQUE

### La visibilité ne remplace pas le résultat aval

Mémoire S48–S51 : citations, impressions, clics et candidatures sont des unités distinctes. Le test S52 ajoute un contrôle de provenance, sans fournir un multiplicateur de trafic.

### Le calendrier n’est pas un correctif nouveau

Mémoire S49–S51 : fin de support, candidate et sortie stable avaient déjà été suivies. S52 conserve les correctifs nouveaux, sans remettre les anciens jalons au compteur.

### La collecte réelle prime sur l’écran de consentement

Mémoire S48–S51 : les flux avant envoi et les préférences navigateur avaient été examinés. Le masquage data S52 n’annule pas ces contrôles de conception.

### Les droits doivent couvrir chaque voie d’accès

Mémoire S50–S51 : interface, API et permissions doivent rester cohérentes. Un nouvel avis exige un contrôle privé du périmètre, pas une attribution publique d’incident.

### La délégation exige un retour à l’humain

Mémoire S48–S51 : navigation et assistance contextuelle ne validaient ni autonomie générale ni accessibilité. Les nouveautés S52 gardent l’arrêt et la confirmation parmi les exigences à tester.

### Le droit et l’annonce gardent leurs dates propres

Mémoire S49–S51 : une mise à jour de page ne recrée pas une échéance légale. S52 ne formule aucune obligation nouvelle à partir de commentaires ou d’annonces de fournisseurs.

### Un cas historique reste historique

Mémoire S42–S43 : Currys S43 et Chili’s S42 restent des cas antérieurs. Aucun chiffre n’est réemployé ; un objectif, une estimation de plateforme ou un test de tracking ne remplit pas la rubrique de cas KPI récent.

## JOURNAL DE COLLECTE ET LIMITES

Les vingt fichiers de collecte, le brief et les deux modèles S51 ont été lus. La rédaction n’a exécuté aucune recherche générale. Chaque domaine masqué repose sur trois requêtes initiales notées et les lectures déclarées, détaillées dans journal.md.

Les quatre portails requis ont été contrôlés par l’unité CMS : php.net, drupal.org/security, WordPress.org/news et CERT-FR. Les indexes et pages anciennes ne gonflent pas les sources du rapport.

Déduplication : la page OpenAI conserve un seul ID pour deux entrées distinctes ; le test de tracking reste en mesure, Bing en accès des robots et le projet publicitaire en innovation. Les calendriers anciens et l’approbation d’achat sans nouveau lancement daté ont été écartés.

Les performances Google et estimations commerciales non auditées ont été supprimées. MM.be reste une exception secondaire attribuée ; ScienceDaily reste un récit de laboratoire. Aucun texte juridique authentique nouveau n’est retenu, donc aucune nouvelle assertion légale. Les recommandations sont indicatives.

Résultats échoués transmis : []. Une extraction PPC Land vide est consignée comme limite de lecture, pas comme fait. Aucun cas KPI indépendant récent ne remplit les critères. Les anciennes références de cas restent seulement en mémoire.

Collecte reçue le 21 décembre à 06 h 13 Europe/Paris. Rapport finalisé après arbitrage des réserves ; la sauvegarde GitHub et la publication font l’objet de contrôles séparés au journal.

## RÉFÉRENCES NUMÉRIQUES

[1]: https://help.openai.com/en/articles/6825453-chatgpt-release-notes "ChatGPT release notes — entrées des 14 et 18 décembre 2026"

[2]: https://www.seroundtable.com/bing-webmaster-tools-temporary-ai-preferences-42774.html "Bing Webmaster Tools Rolls Out Temporary AI Preferences"

[3]: https://www.php.net/ChangeLog-8.php "PHP — nouveaux correctifs du 17 décembre"

[4]: https://www.cert.ssi.gouv.fr/avis/CERTFR-2026-AVI-1743/ "CERT-FR — bulletin de correction du socle PHP"

[5]: https://classic.drupal.org/sa-core-2026-020 "Drupal — avis du 16 décembre sur le contrôle d’accès aux données"

[6]: https://www.cert.ssi.gouv.fr/avis/CERTFR-2026-AVI-1741/ "CERT-FR — reprise de l’avis Drupal sur les données"

[7]: https://www.searchenginejournal.com/the-tracking-gaps-and-pitfalls-of-geo-ga4-missed-18-of-24-clicks-from-ai-assistants/599199/ "The Tracking Gaps And Pitfalls Of GEO: GA4 Missed 18 Of 24 Clicks From AI Assistants"

[8]: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/ "Google — annonce d’une défense cyber à accès restreint"

[9]: https://techcrunch.com/2026/12/15/meta-brings-muse-to-india-after-forcing-instinct-off-whatsapp/ "TechCrunch — lancement de Muse en Inde"

[10]: https://www.mm.be/news-fr-95494-meta-va-exploiter-les-donnees-de-muse-agrave-des-fins-publicitaires "Meta va exploiter les données de Muse à des fins publicitaires"

[11]: https://www.sciencedaily.com/releases/2026/12/261211205618.htm "Scientists give robots glowing skin that lights up with every move"
