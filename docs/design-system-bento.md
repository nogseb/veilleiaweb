# Veille IA & Web — Édition bento

Direction B validée le 30 novembre 2026 : le site adopte une grille modulaire, des surfaces arrondies et une typographie de lecture Manrope, avec Oswald pour l’affichage. Cette direction remplace l’ancienne présentation anguleuse et entièrement condensée.

## Fondations

Accent `#FF3E52`, papier `#F5F4F0`, encre `#17191C`. Thème sombre : papier `#101419`, surfaces `#1B222B`. Les composants principaux ont un rayon de 20 px, les cartes internes de 12 px. Les petits textes utilisent l’encre ou des gris contrastés, et non le rouge d’accent sur blanc.

Le titre d’ouverture partagé est « IA & WEB » en grand, suivi de « VEILLE STRATÉGIQUE » en plus petit. Les deux lignes restent dans un seul `h1`, avec une hiérarchie responsive conservée sur l’accueil et les archives.

Le rendu est centralisé dans `EditionView.tsx` et `styles/bento-design.css`. L’accueil et les URL d’édition utilisent le même composant. La couche `lib/editionPresentation.ts` peut fournir des résumés d’affichage par édition ; elle ne modifie jamais les données de fond. Sans présentation spécifique, les titres des premiers domaines constituent les entrées rapides et les descriptions existantes restent affichées.

## Ordre de lecture

1. Ouverture en duo : promesse éditoriale et signal majeur, avec son périmètre.
2. Trois repères : domaines, références, actions proposées.
3. Essentiel rapide et implications pour une école.
4. Domaines filtrables et jalons d’action ; Bonus hors domaines.
5. Synthèse complète, actions, signaux émergents, mémoire stratégique et sources.
6. Navigation vers les archives et les autres veilles.

Les calendriers officiels figurent dans les analyses ; les dates des actions sont explicitement proposées. Une catégorie non couverte n’a pas de filtre vide. Les signaux historiques ne deviennent pas des nouveautés du fait de la refonte.

## Bonus et modales

Le Bonus reste hors des domaines et de leur comptage. Son fond sombre hachuré reste distinct dans les deux thèmes. Sur mobile, il occupe la largeur complète ; le texte conserve une demi-largeur pour laisser respirer la trame.

Les domaines et le Bonus utilisent une modale commune : lecture rapide et analyse complète. Les sources sont disponibles sur les deux faces. Échap ferme la modale, Tab reste dans le dialogue et le focus revient au déclencheur. Enter/Espace activent les cartes.

Le bloc « Lecture approfondie · Synthèse exécutive » utilise le fond rouge `#FF3E52` en clair comme en sombre, avec textes, compteurs et focus en blanc `#FFFFFF`, conformément au choix utilisateur. Le contenu et le mécanisme de dépliage restent inchangés sur l’accueil et toutes les éditions archivées. Compromis de lisibilité : le contraste calculé blanc/rouge est de 3,46:1, inférieur à la variante précédente en texte sombre ; rester vigilant pour les petits textes.

## Navigation et Timeline

Le menu principal contient La veille, Archives, Timeline et Méthode. « Nos veilles » ouvre une bande sous le header, sur desktop et mobile. Elle reprend exactement les cinq liens du footer via `FamilyNavigation` ; fermeture par Échap, clic extérieur ou sortie du focus, ouverture au clavier et flèche bas vers le premier lien. Les liens externes restent sécurisés avec `noopener noreferrer`.

Timeline utilise `lib/timeline.ts` et `styles/timeline-bento.css`. La vue initiale affiche les huit dernières éditions dans l’ordre chronologique ; les vues 16 éditions et historique complet ainsi que les boutons de période donnent accès à toutes les semaines, années comprises. Le défilement est local au tableau, avec domaines et en-têtes fixes. La criticité est comparée à l’édition précédente réelle, pas au début de la vue. Une reprise de couverture reste distincte d’une aggravation démontrée ; les domaines non couverts ne sont pas classés en baisse.

## Mouvement

Cinq traits SVG arrondis se dessinent une fois en moins de deux secondes, puis restent statiques. Aucun canvas, média lourd, suivi de souris, parallaxe, timer ou animation infinie. Les survols utilisent un retour de bordure/fond et une flèche discrète. `prefers-reduced-motion: reduce` supprime les animations non essentielles.

La bande « Nos veilles » apparaît en 200 ms avec un fondu et une translation verticale de −6 px vers sa position finale. Cette animation CSS ponctuelle ne cible que la bande du header ouverte à la souris ou au toucher, jamais le footer. L’ouverture clavier et le mode réduction des mouvements restent immédiats ; la fermeture est immédiate et interrompt l’apparition en cours. Aucun changement de hauteur animé, timer, boucle ou bibliothèque supplémentaire.

## Invariants

Ne pas modifier les chiffres, sources, textes d’analyse ou réserves lors d’un ajustement graphique. Conserver les URL `/ANNEE/SEMAINE`, l’index annuel, les redirections historiques, les métadonnées de partage et les règles de consentement et de mesure. Aucun nouvel accès utilisateur n’est requis pour lire la veille.

## Validation de la refonte

219 tests unitaires passent ; TypeScript et build réussissent. Recette navigateur sur 1440, 768, 390 et 320 px, modes clair/sombre : filtres, 7 modales S49, sources, menu, retour de focus, réduction des mouvements, 39 cartes d’archives, éditions anciennes et redirection `/semaine/49`. Aucun débordement global ou erreur JavaScript relevé dans les parcours testés. Ces contrôles ne constituent pas une certification complète d’accessibilité.
