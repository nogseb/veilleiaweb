import type { ArchiveEdition } from "@/data/archives";

export function displayTitle(value: string) {
  if (value !== value.toLocaleUpperCase("fr")) return value;
  const lower = value.toLocaleLowerCase("fr");
  return (lower.charAt(0).toLocaleUpperCase("fr") + lower.slice(1))
    .replace(/\b(ia|seo|geo|cms|ctr|ux|php|crm|cnil|cve|api|cdp|rgpd|nist|ai)\b/gi, word => word.toUpperCase())
    .replace(/\bxpeng\b/gi, "XPeng").replace(/\bgoogle\b/gi, "Google").replace(/\badobe\b/gi, "Adobe").replace(/\bshellbench\b/gi, "ShellBench").replace(/\bdive deeper\b/gi, "Dive Deeper").replace(/\bai act\b/gi, "AI Act");
}

export function presentationFor(edition: ArchiveEdition) {
  if (edition.year === 2026 && edition.week === 52) return {
    essential: ["Corriger les droits d’accès si concerné", "Préparer les fins de support avant le 31 décembre", "Recaler les repères SEO avant janvier"],
    implication: "Correctifs d’abord, puis tableaux de bord annotés et pages à millésime vérifiées avant la core update de janvier.",
    reserve: "Édition consolidée : huit domaines documentés ; data/consentement masqué faute de nouveauté qualifiée. Aucun usage local présumé ; jalons proposés.",
    signalNote: "Délai imposé aux agences fédérales américaines, pas à une école. Exposition conditionnée à JSON:API ; aucun incident local présumé.",
    domainSummaries: undefined,
    bonusNote: "Récit de laboratoire publié le 15 décembre. Essais de fibres, pas produit opérationnel ; article académique non lu.",
  };
  if (edition.year === 2026 && edition.week === 51) return {
    essential: ["Mesurer les clics IA sans double comptage", "Vérifier les droits des formulaires", "Encadrer les agents et leurs données"],
    implication: "Des contrôles ciblés avant de nouvelles délégations.",
    reserve: "Huit domaines documentés ; mesure et attribution masqué faute de nouveauté qualifiée. Aucun usage local présumé ; jalons proposés.",
    signalNote: "CTR de liens IA sur 52 sites, pas une prévision de recrutement. Le rapport général inclut déjà l’IA ; ne pas additionner les deux rapports.",
    domainSummaries: undefined,
    bonusNote: "Programme de robotique lunaire annoncé le 8 décembre. Conception et tests à venir, aucun déploiement acquis.",
  };
  if (edition.year === 2026 && edition.week === 50) return {
    essential: ["Tester les formulaires dès la saisie", "Séparer visibilité et candidatures", "Garder la maîtrise des agents"],
    implication: "Consentement et preuves avant d’automatiser.",
    reserve: "Aucun incident local présumé. Les contrôles et jalons d’action sont proposés, selon les usages concernés.",
    signalNote: "Huit établissements américains observés, pas une fréquence générale. Tester les flux avant l’envoi, sans présumer d’un incident dans une école.",
    domainSummaries: undefined,
    bonusNote: "Contrat d’intégration de 18 mois annoncé. Une équipe robotique, pas un déploiement final prouvé.",
  };
  if (edition.year === 2026 && edition.week === 49) return {
    essential: ["Mesurer les clics locaux", "Préparer le socle", "Recetter les agents"],
    implication: "Mesure, inventaire et preuves avant toute décision.",
    reserve: "Aucun achat ni déploiement présumé. Les jalons d’action restent proposés.",
    signalNote: "Effet net estimé sur le CTR d’un panel français. Ni coefficient de trafic local, ni prévision de candidatures. Méthode et limites ci-dessous.",
    domainSummaries: {
      1: { title: "Dive Deeper : des liens observés", excerpt: "Observation secondaire. Pas de lancement Google ni de disponibilité confirmés." },
      2: { title: "CTR : mesurer avant de décider", excerpt: "Étude propriétaire, pas une prévision locale. Aucune garantie de citation." },
      4: { title: "Préparer les échéances du socle", excerpt: "Inventaire et recette avant décision. Aucune migration automatique." },
      7: { title: "Vérifier l’intention avant l’action", excerpt: "Contrôle en Preview ; benchmark fournisseur, pas une sécurité locale démontrée." },
      8: { title: "Répétabilité, sécurité et rôles juridiques", excerpt: "Recetter avant délégation. Rappel AI Act distinct de l’actualité ; rôles à qualifier." },
      9: { title: "Adobe : un résultat retail", excerpt: "Comparateurs de conversion divergents. Pas de transfert aux candidatures." },
    } as Record<number, { title: string; excerpt: string }>,
    bonusNote: "Production annoncée pour janvier 2027. Déploiement et cadence réelle non démontrés.",
  };
  return {
    essential: edition.domaines.slice(0, 3).map(domain => displayTitle(domain.titre)),
    implication: "Vérifier les faits, leurs limites et les suites proposées.",
    reserve: "Les implications détaillées restent dans chaque analyse. Les informations de cette édition sont historiques.",
    domainSummaries: undefined,
    signalNote: undefined,
    bonusNote: undefined,
  };
}

export function editionSources(edition: ArchiveEdition) {
  const refs = edition.sources || [...edition.domaines.flatMap(domain => domain.sources), ...(edition.measurement?.sources || []), ...(edition.bonus ? [edition.bonus.source] : [])];
  return Array.from(new Map(refs.map(source => [source.url, source])).values());
}
