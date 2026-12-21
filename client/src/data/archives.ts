import { veilleS52 } from "./veille-s52";
import { veilleS51 } from "./veille-s51";
import { veilleS50 } from "./veille-s50";
import { veilleS49 } from "./veille-s49";
import { veilleS48 } from "./veille-s48";
import { veilleS47 } from "./veille-s47";
import { veilleS46 } from "./veille-s46";
import { veilleS45 } from "./veille-s45";
import { veilleS44 as s44Data } from "./veille-s44";
import { veilleS43 as s43Data } from "./veille-s43";
import { veilleS42 as s42Data } from "./veille-s42";
import { veilleS41 as s41Data } from "./veille-s41";
import { veilleS40 as s40Data } from "./veille-s40";
import { veilleS39 as s39Data } from "./veille-s39";
import { veilleS38 as s38Data } from "./veille-s38";
import { veilleS37 as s37Data } from "./veille-s37";
import { veilleS36 as s36Data } from "./veille-s36";
import { veilleS35 as s35Data } from "./veille-s35";
import { veilleS34 as s34Data } from "./veille-s34";
import { veilleS33 as s33Data } from "./veille-s33";
import { veilleS32 as s32Data } from "./veille-s32";
import { veilleS31 as s31Data } from "./veille-s31";
import { veilleData as s30Data } from "./veille-s30";
import { veilleData as s29Data } from "./veille-s29";
import { veilleData as s28Data } from "./veille-s28";
import { veilleData as s27Data } from "./veille-s27";
import { veilleData as s26Data } from "./veille-s26";
import { veilleData as s25Data } from "./veille-s25";
import { veilleData as s24Data } from "./veille-s24";
import { veilleData as s23Data } from "./veille-s23";
import { veilleData as s22Data } from "./veille-s22";
import { s16, s15, s14, s13, s12, s11, s10 } from "./archives-history";
import { compareEditions, isValidEditionIdentity } from "../../../shared/editionIdentity";
type ArchiveDomain = {
  id: number;
  code: string;
  domainName?: string;
  titre: string;
  badge: string;
  previousBadge: string | null;
  description: string;
  category: string;
  editorialStatus?: string;
  sources: Array<{ nom: string; url: string; date?: string }>;
  details: string[];
  longDescription?: string;
};

type ArchiveBonus = {
  label: string;
  titre: string;
  chiffre: string;
  statLabel: string;
  description: string;
  details: string[];
  perspective: string;
  longDescription: string;
  source: { nom: string; url: string; date: string };
};

export interface ArchiveEdition {
  week: number;
  year: number;
  date: string;
  shareDescription?: string;
  signalMajeur: string;
  domainsCount: number;
  domainsTotal?: number;
  sourcesCount: number;
  criticalCount: number;
  importantCount: number;
  actionsCount: number;
  emergingCount: number;
  syntheseExecutive: string;
  statDominante: { chiffre: string; titre: string; description: string; source?: { nom: string; url: string; date?: string } };
  sources?: Array<{ nom: string; url: string; date?: string }>;
  domaines: ArchiveDomain[];
  measurement?: ArchiveDomain;
  caseStudiesCount?: number;
  actions: Array<{ id: number; titre: string; domaine: string; responsable: string; echeance?: string }>;
  signauxEmergents: Array<{ titre: string; description: string; horizon: string }>;
  tendancesPassees: Array<{ titre: string; description: string }>;
  dashboardDetails: {
    domaines: string[];
    sources: string[];
    critiques: string[];
    importants: string[];
    actions: string[];
    emergents: string[];
  };
  bonus?: ArchiveBonus;
}

function recentEdition(veilleData: typeof veilleS52 | typeof veilleS51 | typeof veilleS50 | typeof veilleS49 | typeof veilleS48 | typeof veilleS47 | typeof veilleS46 | typeof veilleS45): ArchiveEdition {
  return {
    week: veilleData.week,
    year: veilleData.year,
    date: veilleData.publicationDate,
    shareDescription: veilleData.shareDescription,
    signalMajeur: veilleData.signalMajeur.title,
    domainsCount: veilleData.domainsCount,
    domainsTotal: veilleData.domainsTotal,
    sourcesCount: veilleData.sourcesCount,
    criticalCount: veilleData.criticalCount,
    importantCount: veilleData.importantCount,
    actionsCount: veilleData.actionsCount,
    emergingCount: veilleData.emergingCount,
    syntheseExecutive: veilleData.syntheseExecutive,
    statDominante: veilleData.statDominante,
    domaines: veilleData.domaines,
    measurement: veilleData.measurement,
    caseStudiesCount: veilleData.caseStudiesCount,
    actions: veilleData.actions,
    signauxEmergents: veilleData.signauxEmergents,
    tendancesPassees: veilleData.tendancesPassees,
    dashboardDetails: veilleData.dashboardDetails,
    bonus: veilleData.bonus,
    sources: "sources" in veilleData ? veilleData.sources : undefined,
  };
}

const s52 = recentEdition(veilleS52);
const s51 = recentEdition(veilleS51);
const s50 = recentEdition(veilleS50);
const s49 = recentEdition(veilleS49);
const s48 = recentEdition(veilleS48);
const s47 = recentEdition(veilleS47);
const s46 = recentEdition(veilleS46);
const s45 = recentEdition(veilleS45);

// Semaine 44 — archive complète, mesure transversale et Bonus conservés
const s44: ArchiveEdition = {
  week: s44Data.week,
  year: s44Data.year,
  date: s44Data.publicationDate,
  shareDescription: s44Data.shareDescription,
  signalMajeur: s44Data.signalMajeur.title,
  domainsCount: s44Data.domainsCount,
  sourcesCount: s44Data.sourcesCount,
  criticalCount: s44Data.criticalCount,
  importantCount: s44Data.importantCount,
  actionsCount: s44Data.actionsCount,
  emergingCount: s44Data.emergingCount,
  syntheseExecutive: s44Data.syntheseExecutive,
  statDominante: s44Data.statDominante,
  domaines: s44Data.domaines,
  measurement: s44Data.measurement,
  caseStudiesCount: s44Data.caseStudiesCount,
  actions: s44Data.actions,
  signauxEmergents: s44Data.signauxEmergents,
  tendancesPassees: s44Data.tendancesPassees,
  dashboardDetails: s44Data.dashboardDetails,
  bonus: s44Data.bonus,
};

// Semaine 43 — archive corrigée (données complètes depuis veille-s43.ts)
const s43: ArchiveEdition = {
  week: s43Data.week,
  year: s43Data.year,
  date: s43Data.publicationDate,
  signalMajeur: s43Data.signalMajeur.title,
  domainsCount: s43Data.domainsCount,
  sourcesCount: s43Data.sourcesCount,
  criticalCount: s43Data.criticalCount,
  importantCount: s43Data.importantCount,
  actionsCount: s43Data.actionsCount,
  emergingCount: s43Data.emergingCount,
  syntheseExecutive: s43Data.syntheseExecutive,
  statDominante: s43Data.statDominante,
  domaines: s43Data.domaines,
  measurement: s43Data.measurement,
  caseStudiesCount: s43Data.caseStudiesCount,
  actions: s43Data.actions,
  signauxEmergents: s43Data.signauxEmergents,
  tendancesPassees: s43Data.tendancesPassees,
  dashboardDetails: s43Data.dashboardDetails,
  bonus: s43Data.bonus,
};

// Semaine 42 — archive (données complètes depuis veille-s42.ts)
const s42: ArchiveEdition = {
  week: s42Data.week,
  year: s42Data.year,
  date: s42Data.publicationDate,
  signalMajeur: s42Data.signalMajeur.title,
  domainsCount: s42Data.domainsCount,
  sourcesCount: s42Data.sourcesCount,
  criticalCount: s42Data.criticalCount,
  importantCount: s42Data.importantCount,
  actionsCount: s42Data.actionsCount,
  emergingCount: s42Data.emergingCount,
  syntheseExecutive: s42Data.syntheseExecutive,
  statDominante: s42Data.statDominante,
  domaines: s42Data.domaines,
  actions: s42Data.actions,
  signauxEmergents: s42Data.signauxEmergents,
  tendancesPassees: s42Data.tendancesPassees,
  dashboardDetails: s42Data.dashboardDetails,
  bonus: s42Data.bonus,
};

// Semaine 41 — archive (données complètes depuis veille-s41.ts)
const s41: ArchiveEdition = {
  week: s41Data.week,
  year: s41Data.year,
  date: s41Data.publicationDate,
  signalMajeur: s41Data.signalMajeur.title,
  domainsCount: s41Data.domainsCount,
  sourcesCount: s41Data.sourcesCount,
  criticalCount: s41Data.criticalCount,
  importantCount: s41Data.importantCount,
  actionsCount: s41Data.actionsCount,
  emergingCount: s41Data.emergingCount,
  syntheseExecutive: s41Data.syntheseExecutive,
  statDominante: s41Data.statDominante,
  domaines: s41Data.domaines,
  actions: s41Data.actions,
  signauxEmergents: s41Data.signauxEmergents,
  tendancesPassees: s41Data.tendancesPassees,
  dashboardDetails: s41Data.dashboardDetails,
  bonus: s41Data.bonus,
};

// Semaine 40
const s40: ArchiveEdition = {
  week: s40Data.week,
  year: s40Data.year,
  date: s40Data.publicationDate,
  signalMajeur: s40Data.signalMajeur.title,
  domainsCount: s40Data.domainsCount,
  sourcesCount: s40Data.sourcesCount,
  criticalCount: s40Data.criticalCount,
  importantCount: s40Data.importantCount,
  actionsCount: s40Data.actionsCount,
  emergingCount: s40Data.emergingCount,
  syntheseExecutive: s40Data.syntheseExecutive,
  statDominante: s40Data.statDominante,
  domaines: s40Data.domaines,
  actions: s40Data.actions,
  signauxEmergents: s40Data.signauxEmergents,
  tendancesPassees: s40Data.tendancesPassees,
  dashboardDetails: s40Data.dashboardDetails,
  bonus: s40Data.bonus,
};

// Semaine 39
const s39: ArchiveEdition = {
  week: s39Data.week,
  year: s39Data.year,
  date: s39Data.publicationDate,
  signalMajeur: s39Data.signalMajeur.title,
  domainsCount: s39Data.domainsCount,
  sourcesCount: s39Data.sourcesCount,
  criticalCount: s39Data.criticalCount,
  importantCount: s39Data.importantCount,
  actionsCount: s39Data.actionsCount,
  emergingCount: s39Data.emergingCount,
  syntheseExecutive: s39Data.syntheseExecutive,
  statDominante: s39Data.statDominante,
  domaines: s39Data.domaines,
  actions: s39Data.actions,
  signauxEmergents: s39Data.signauxEmergents,
  tendancesPassees: s39Data.tendancesPassees,
  dashboardDetails: s39Data.dashboardDetails,
  bonus: s39Data.bonus,
};

// Semaine 38
const s38: ArchiveEdition = {
  week: s38Data.week,
  year: s38Data.year,
  date: s38Data.publicationDate,
  signalMajeur: s38Data.signalMajeur.title,
  domainsCount: s38Data.domainsCount,
  sourcesCount: s38Data.sourcesCount,
  criticalCount: s38Data.criticalCount,
  importantCount: s38Data.importantCount,
  actionsCount: s38Data.actionsCount,
  emergingCount: s38Data.emergingCount,
  syntheseExecutive: s38Data.syntheseExecutive,
  statDominante: s38Data.statDominante,
  domaines: s38Data.domaines,
  actions: s38Data.actions,
  signauxEmergents: s38Data.signauxEmergents,
  tendancesPassees: s38Data.tendancesPassees,
  dashboardDetails: s38Data.dashboardDetails,
  bonus: s38Data.bonus,
};

// Semaine 37
const s37: ArchiveEdition = {
  week: s37Data.week,
  year: s37Data.year,
  date: s37Data.publicationDate,
  signalMajeur: s37Data.signalMajeur.title,
  domainsCount: s37Data.domainsCount,
  sourcesCount: s37Data.sourcesCount,
  criticalCount: s37Data.criticalCount,
  importantCount: s37Data.importantCount,
  actionsCount: s37Data.actionsCount,
  emergingCount: s37Data.emergingCount,
  syntheseExecutive: s37Data.syntheseExecutive,
  statDominante: s37Data.statDominante,
  domaines: s37Data.domaines,
  actions: s37Data.actions,
  signauxEmergents: s37Data.signauxEmergents,
  tendancesPassees: s37Data.tendancesPassees,
  dashboardDetails: s37Data.dashboardDetails,
  bonus: s37Data.bonus,
};

// Semaine 36
const s36: ArchiveEdition = {
  week: s36Data.week,
  year: s36Data.year,
  date: s36Data.publicationDate,
  signalMajeur: s36Data.signalMajeur.title,
  domainsCount: s36Data.domainsCount,
  sourcesCount: s36Data.sourcesCount,
  criticalCount: s36Data.criticalCount,
  importantCount: s36Data.importantCount,
  actionsCount: s36Data.actionsCount,
  emergingCount: s36Data.emergingCount,
  syntheseExecutive: s36Data.syntheseExecutive,
  statDominante: s36Data.statDominante,
  domaines: s36Data.domaines,
  actions: s36Data.actions,
  signauxEmergents: s36Data.signauxEmergents,
  tendancesPassees: s36Data.tendancesPassees,
  dashboardDetails: s36Data.dashboardDetails,
  bonus: s36Data.bonus,
};

// Semaine 35
const s35: ArchiveEdition = {
  week: s35Data.week,
  year: s35Data.year,
  date: s35Data.publicationDate,
  signalMajeur: s35Data.signalMajeur.title,
  domainsCount: s35Data.domainsCount,
  sourcesCount: s35Data.sourcesCount,
  criticalCount: s35Data.criticalCount,
  importantCount: s35Data.importantCount,
  actionsCount: s35Data.actionsCount,
  emergingCount: s35Data.emergingCount,
  syntheseExecutive: s35Data.syntheseExecutive,
  statDominante: s35Data.statDominante,
  domaines: s35Data.domaines,
  actions: s35Data.actions,
  signauxEmergents: s35Data.signauxEmergents,
  tendancesPassees: s35Data.tendancesPassees,
  dashboardDetails: s35Data.dashboardDetails,
  bonus: s35Data.bonus,
};

// Semaine 34
const s34: ArchiveEdition = {
  week: s34Data.week,
  year: s34Data.year,
  date: s34Data.publicationDate,
  signalMajeur: s34Data.signalMajeur.title,
  domainsCount: s34Data.domainsCount,
  sourcesCount: s34Data.sourcesCount,
  criticalCount: s34Data.criticalCount,
  importantCount: s34Data.importantCount,
  actionsCount: s34Data.actionsCount,
  emergingCount: s34Data.emergingCount,
  syntheseExecutive: s34Data.syntheseExecutive,
  statDominante: s34Data.statDominante,
  domaines: s34Data.domaines,
  actions: s34Data.actions,
  signauxEmergents: s34Data.signauxEmergents,
  tendancesPassees: s34Data.tendancesPassees,
  dashboardDetails: s34Data.dashboardDetails,
};

// Semaine 33
const s33: ArchiveEdition = {
  week: s33Data.week,
  year: s33Data.year,
  date: s33Data.publicationDate,
  signalMajeur: s33Data.signalMajeur.title,
  domainsCount: s33Data.domainsCount,
  sourcesCount: s33Data.sourcesCount,
  criticalCount: s33Data.criticalCount,
  importantCount: s33Data.importantCount,
  actionsCount: s33Data.actionsCount,
  emergingCount: s33Data.emergingCount,
  syntheseExecutive: s33Data.syntheseExecutive,
  statDominante: s33Data.statDominante,
  domaines: s33Data.domaines,
  actions: s33Data.actions,
  signauxEmergents: s33Data.signauxEmergents,
  tendancesPassees: s33Data.tendancesPassees,
  dashboardDetails: s33Data.dashboardDetails,
};

// Semaine 32
const s32: ArchiveEdition = {
  week: s32Data.week,
  year: s32Data.year,
  date: s32Data.publicationDate,
  signalMajeur: s32Data.signalMajeur.title,
  domainsCount: s32Data.domainsCount,
  sourcesCount: s32Data.sourcesCount,
  criticalCount: s32Data.criticalCount,
  importantCount: s32Data.importantCount,
  actionsCount: s32Data.actionsCount,
  emergingCount: s32Data.emergingCount,
  syntheseExecutive: s32Data.syntheseExecutive,
  statDominante: s32Data.statDominante,
  domaines: s32Data.domaines,
  actions: s32Data.actions,
  signauxEmergents: s32Data.signauxEmergents,
  tendancesPassees: s32Data.tendancesPassees,
  dashboardDetails: s32Data.dashboardDetails,
};

// Semaine 31
const s31: ArchiveEdition = {
  week: s31Data.week,
  year: s31Data.year,
  date: s31Data.publicationDate,
  signalMajeur: s31Data.signalMajeur.title,
  domainsCount: s31Data.domainsCount,
  sourcesCount: s31Data.sourcesCount,
  criticalCount: s31Data.criticalCount,
  importantCount: s31Data.importantCount,
  actionsCount: s31Data.actionsCount,
  emergingCount: s31Data.emergingCount,
  syntheseExecutive: s31Data.syntheseExecutive,
  statDominante: s31Data.statDominante,
  domaines: s31Data.domaines,
  actions: s31Data.actions,
  signauxEmergents: s31Data.signauxEmergents,
  tendancesPassees: s31Data.tendancesPassees,
  dashboardDetails: s31Data.dashboardDetails,
};

// Semaine 30
const s30: ArchiveEdition = {
  week: s30Data.week,
  year: s30Data.year,
  date: s30Data.publicationDate,
  signalMajeur: s30Data.signalMajeur.title,
  domainsCount: s30Data.domainsCount,
  sourcesCount: s30Data.sourcesCount,
  criticalCount: s30Data.criticalCount,
  importantCount: s30Data.importantCount,
  actionsCount: s30Data.actionsCount,
  emergingCount: s30Data.emergingCount,
  syntheseExecutive: s30Data.syntheseExecutive,
  statDominante: s30Data.statDominante,
  domaines: s30Data.domaines,
  actions: s30Data.actions,
  signauxEmergents: s30Data.signauxEmergents,
  tendancesPassees: s30Data.tendancesPassees,
  dashboardDetails: s30Data.dashboardDetails,
};

// Semaine 29
const s29: ArchiveEdition = {
  week: s29Data.week,
  year: s29Data.year,
  date: s29Data.publicationDate,
  signalMajeur: s29Data.signalMajeur.title,
  domainsCount: s29Data.domainsCount,
  sourcesCount: s29Data.sourcesCount,
  criticalCount: s29Data.criticalCount,
  importantCount: s29Data.importantCount,
  actionsCount: s29Data.actionsCount,
  emergingCount: s29Data.emergingCount,
  syntheseExecutive: s29Data.syntheseExecutive,
  statDominante: s29Data.statDominante,
  domaines: s29Data.domaines,
  actions: s29Data.actions,
  signauxEmergents: s29Data.signauxEmergents,
  tendancesPassees: s29Data.tendancesPassees,
  dashboardDetails: s29Data.dashboardDetails,
};

// Semaine 28
const s28: ArchiveEdition = {
  week: s28Data.week,
  year: s28Data.year,
  date: s28Data.publicationDate,
  signalMajeur: s28Data.signalMajeur.title,
  domainsCount: s28Data.domainsCount,
  sourcesCount: s28Data.sourcesCount,
  criticalCount: s28Data.criticalCount,
  importantCount: s28Data.importantCount,
  actionsCount: s28Data.actionsCount,
  emergingCount: s28Data.emergingCount,
  syntheseExecutive: s28Data.syntheseExecutive,
  statDominante: s28Data.statDominante,
  domaines: s28Data.domaines,
  actions: s28Data.actions,
  signauxEmergents: s28Data.signauxEmergents,
  tendancesPassees: s28Data.tendancesPassees,
  dashboardDetails: s28Data.dashboardDetails,
};

// Semaine 27
const s27: ArchiveEdition = {
  week: s27Data.week,
  year: s27Data.year,
  date: s27Data.publicationDate,
  signalMajeur: s27Data.signalMajeur.title,
  domainsCount: s27Data.domainsCount,
  sourcesCount: s27Data.sourcesCount,
  criticalCount: s27Data.criticalCount,
  importantCount: s27Data.importantCount,
  actionsCount: s27Data.actionsCount,
  emergingCount: s27Data.emergingCount,
  syntheseExecutive: s27Data.syntheseExecutive,
  statDominante: s27Data.statDominante,
  domaines: s27Data.domaines,
  actions: s27Data.actions,
  signauxEmergents: s27Data.signauxEmergents,
  tendancesPassees: s27Data.tendancesPassees,
  dashboardDetails: s27Data.dashboardDetails,
};

// Semaine 26
const s26: ArchiveEdition = {
  week: s26Data.week,
  year: s26Data.year,
  date: s26Data.publicationDate,
  signalMajeur: s26Data.signalMajeur.title,
  domainsCount: s26Data.domainsCount,
  sourcesCount: s26Data.sourcesCount,
  criticalCount: s26Data.criticalCount,
  importantCount: s26Data.importantCount,
  actionsCount: s26Data.actionsCount,
  emergingCount: s26Data.emergingCount,
  syntheseExecutive: s26Data.syntheseExecutive,
  statDominante: s26Data.statDominante,
  domaines: s26Data.domaines,
  actions: s26Data.actions,
  signauxEmergents: s26Data.signauxEmergents,
  tendancesPassees: s26Data.tendancesPassees,
  dashboardDetails: s26Data.dashboardDetails,
};

// Semaine 25
const s25: ArchiveEdition = {
  week: s25Data.week,
  year: s25Data.year,
  date: s25Data.publicationDate,
  signalMajeur: s25Data.signalMajeur.title,
  domainsCount: s25Data.domainsCount,
  sourcesCount: s25Data.sourcesCount,
  criticalCount: s25Data.criticalCount,
  importantCount: s25Data.importantCount,
  actionsCount: s25Data.actionsCount,
  emergingCount: s25Data.emergingCount,
  syntheseExecutive: s25Data.syntheseExecutive,
  statDominante: s25Data.statDominante,
  domaines: s25Data.domaines,
  actions: s25Data.actions,
  signauxEmergents: s25Data.signauxEmergents,
  tendancesPassees: s25Data.tendancesPassees,
  dashboardDetails: s25Data.dashboardDetails,
};

// Semaine 24
const s24: ArchiveEdition = {
  week: s24Data.week,
  year: s24Data.year,
  date: s24Data.publicationDate,
  signalMajeur: s24Data.signalMajeur.title,
  domainsCount: s24Data.domainsCount,
  sourcesCount: s24Data.sourcesCount,
  criticalCount: s24Data.criticalCount,
  importantCount: s24Data.importantCount,
  actionsCount: s24Data.actionsCount,
  emergingCount: s24Data.emergingCount,
  syntheseExecutive: s24Data.syntheseExecutive,
  statDominante: s24Data.statDominante,
  domaines: s24Data.domaines,
  actions: s24Data.actions,
  signauxEmergents: s24Data.signauxEmergents,
  tendancesPassees: s24Data.tendancesPassees,
  dashboardDetails: s24Data.dashboardDetails,
};

// Semaine 23
const s23: ArchiveEdition = {
  week: s23Data.week,
  year: s23Data.year,
  date: s23Data.publicationDate,
  signalMajeur: s23Data.signalMajeur.title,
  domainsCount: s23Data.domainsCount,
  sourcesCount: s23Data.sourcesCount,
  criticalCount: s23Data.criticalCount,
  importantCount: s23Data.importantCount,
  actionsCount: s23Data.actionsCount,
  emergingCount: s23Data.emergingCount,
  syntheseExecutive: s23Data.syntheseExecutive,
  statDominante: s23Data.statDominante,
  domaines: s23Data.domaines,
  actions: s23Data.actions,
  signauxEmergents: s23Data.signauxEmergents,
  tendancesPassees: s23Data.tendancesPassees,
  dashboardDetails: s23Data.dashboardDetails,
};

// Semaine 22
const s22: ArchiveEdition = {
  week: s22Data.week,
  year: s22Data.year,
  date: s22Data.publicationDate,
  signalMajeur: s22Data.signalMajeur.title,
  domainsCount: s22Data.domainsCount,
  sourcesCount: s22Data.sourcesCount,
  criticalCount: s22Data.criticalCount,
  importantCount: s22Data.importantCount,
  actionsCount: s22Data.actionsCount,
  emergingCount: s22Data.emergingCount,
  syntheseExecutive: s22Data.syntheseExecutive,
  statDominante: s22Data.statDominante,
  domaines: s22Data.domaines,
  actions: s22Data.actions,
  signauxEmergents: s22Data.signauxEmergents,
  tendancesPassees: s22Data.tendancesPassees,
  dashboardDetails: s22Data.dashboardDetails,
};

// Semaine 21
const s21: ArchiveEdition = {
  week: 21,
  year: 2026,
  date: "19 mai 2026",
  signalMajeur: "L'ère du GEO (Generative Engine Optimization) devient structurelle — Gartner confirme -25% de volume de recherche traditionnelle, les AI Overviews couvrent 47% des requêtes.",
  domainsCount: 9,
  sourcesCount: 20,
  criticalCount: 3,
  importantCount: 5,
  actionsCount: 6,
  emergingCount: 4,
  syntheseExecutive: "La transition vers une recherche conversationnelle et générative (GEO) s'accélère massivement, avec 47% des requêtes Google désormais couvertes par les AI Overviews, entraînant une baisse de 38% du CTR organique classique. Côté architecture et gouvernance, l'intégration des agents IA en entreprise se structure avec de nouvelles plateformes (Google Gemini Enterprise, Microsoft Agent 365) mais encadrée par des exigences de conformité strictes (EU AI Act, deadline août 2026). Pour les équipes digitales, l'urgence est double : adapter les contenus pour exister dans les réponses générées par l'IA, et sécuriser l'utilisation des outils IA en interne.",
  statDominante: { chiffre: "47%", titre: "DES REQUÊTES COUVERTES PAR LES AI OVERVIEWS", description: "Les AI Overviews de Google couvrent désormais près de la moitié des requêtes SEO trackées, en hausse depuis 31% au Q1 2026. Le CTR organique chute de 38% en moyenne sur ces requêtes." },
  domaines: [
    { id: 1, code: "GOOGLE AI", titre: "NOUVELLE VAGUE D'UTILISATEURS TRANSFORME LA RECHERCHE", badge: "CRITIQUE", previousBadge: "CRITIQUE", description: "Google confirme que les requêtes deviennent plus longues et complexes. Les utilisateurs découvrent la capacité du moteur à traiter des prompts.", category: "GOOGLE", sources: [{ nom: "Search Engine Journal", url: "https://www.searchenginejournal.com/google-says-a-new-wave-of-ai-users-is-transforming-search/573873/" }, { nom: "blog.google", url: "https://blog.google/innovation-and-ai/technology/ai/google-ai-updates-april-2026/" }], details: ["Nikola Todorovic qualifie le changement de révolutionnaire", "Les requêtes moyennes s'allongent significativement", "Google Cloud Next '26 : Gemini Enterprise Agent Platform, TPU 8e génération", "75% des clients Google Cloud utilisent déjà l'IA"] },
    { id: 2, code: "ZERO-CLICK", titre: "EFFONDREMENT DU CTR ORGANIQUE CLASSIQUE", badge: "CRITIQUE", previousBadge: "CRITIQUE", description: "Les AI Overviews couvrent 47% des requêtes (vs 31% au Q1). CTR organique passe de 0.61 à 0.38 par recherche (-38%).", category: "SEO", sources: [{ nom: "Digital Applied", url: "https://www.digitalapplied.com/blog/ai-search-traffic-tipping-point-40-percent-math-2026" }], details: ["AI Overviews : couverture passée de 31% à 47%", "CTR organique moyen chute de 0.61 à 0.38", "Gartner projette -25% de volume de recherche traditionnelle", "ChatGPT traite plus de 2.5 milliards de prompts"] },
    { id: 3, code: "SCHEMA.ORG", titre: "LE MARKUP DEVIENT SIGNAL CLÉ POUR LES LLM", badge: "IMPORTANT", previousBadge: "À SURVEILLER", description: "Les données structurées évoluent pour devenir le langage de base compris par les modèles d'IA générative.", category: "SEO", sources: [{ nom: "Search Engine Roundtable", url: "https://www.seroundtable.com" }, { nom: "iovista", url: "https://www.iovista.com" }], details: ["Google Search Console teste un AI Contribution Report", "Nouveau user agent Google-Agent", "Limite Googlebot 2 Mo", "Le schema markup devient un signal de support pour le GEO"] },
    { id: 4, code: "DXP / HEADLESS", titre: "L'IA FORCE LA REFONTE DES STACKS MARTECH", badge: "IMPORTANT", previousBadge: "IMPORTANT", description: "La croissance plate du secteur masque un pivot profond : l'IA au centre de la création de valeur.", category: "ARCHI", sources: [{ nom: "MarTech.org", url: "https://martech.org" }], details: ["MarTech 2026 : l'IA provoque un reset majeur", "Migration vers des plateformes d'expérience unifiées", "Les CXP promettent un ROI de 300%", "Sitecore 25 ans : évolution vers DXP composable + IA"] },
    { id: 5, code: "CDP & DATA", titre: "L'URGENCE DE LA RÉSOLUTION D'IDENTITÉ FIRST-PARTY", badge: "IMPORTANT", previousBadge: "IMPORTANT", description: "L'approche de la fin des cookies tiers impose clean rooms et résolution d'identité durable côté serveur.", category: "CDP", sources: [{ nom: "Oracle Blog", url: "https://blogs.oracle.com" }], details: ["Oracle : CDP et Data Warehouse sont complémentaires", "Personnalisation privacy-first nécessite un stack côté serveur", "L'identity resolution reste le chantier le plus sous-estimé"] },
    { id: 6, code: "UX / IA", titre: "LE DESIGN SYSTÈME REMPLACE LE DESIGN D'ÉCRAN", badge: "IMPORTANT", previousBadge: "IMPORTANT", description: "L'UI générative modifie le rôle des designers : concevoir des systèmes d'orchestration.", category: "UX", sources: [{ nom: "BrandLab", url: "https://brandlab.com.au" }], details: ["Generative UI : design systems deviennent des couches d'orchestration", "arXiv : revisiter les 10 heuristiques de Nielsen pour les agents IA", "MAUX : framework multi-agents pour automatiser le design UX"] },
    { id: 7, code: "RAG / LLM", titre: "GOUVERNANCE DES AGENTS IA ET EU AI ACT", badge: "CRITIQUE", previousBadge: "IMPORTANT", description: "Microsoft (Agent 365) et Google (Gemini Enterprise) lancent des outils de gouvernance. EU AI Act : amendes jusqu'à 35M€.", category: "IA", sources: [{ nom: "Computerworld", url: "https://www.computerworld.com" }], details: ["Microsoft Agent 365 (GA 1er mai)", "Google AI control center pour Workspace", "EU AI Act : obligations high-risk potentiellement reportées", "Amendes : jusqu'à 35M€ ou 7% du CA mondial"] },
    { id: 8, code: "INNOVATION MKT", titre: "L'ÈRE DU MARKETING CONVERSATIONNEL CONTINU", badge: "À SURVEILLER", previousBadge: "À SURVEILLER", description: "Fin du marketing blast. Conversations personnalisées continues. Retail Media atteint 197 Md$ en 2026.", category: "INNOV MKT", sources: [{ nom: "Forbes", url: "https://www.forbes.com" }], details: ["KitKat Break Mode : packaging cage de Faraday", "Retail Media : 197 Md$ en 2026", "Fin du marketing blast : conversations continues pilotées par l'IA"] },
    { id: 9, code: "RETAIL MEDIA", titre: "EXPLOSION DES INVESTISSEMENTS PUBLICITAIRES RETAIL", badge: "IMPORTANT", previousBadge: null, description: "Le Retail Media devient le 3e canal publicitaire mondial avec 197 Md$ en 2026.", category: "INNOV MKT", sources: [{ nom: "Advertising Week", url: "https://advertisingweek.com" }], details: ["Retail Media : 197 Md$ en 2026, soit 16% des dépenses publicitaires mondiales", "Amazon Ads, Walmart Connect et Instacart dominent le marché US"] },
  ],
  actions: [
    { id: 1, titre: "Auditer la visibilité GEO de TBS Education", domaine: "SEO / GEO", responsable: "ÉQUIPE SEO + ANALYTICS" },
    { id: 2, titre: "Alléger le code source sous 2 Mo", domaine: "TECHNIQUE", responsable: "ÉQUIPE TECHNIQUE" },
    { id: 3, titre: "Déployer Schema.org exhaustif", domaine: "SEO / TECHNIQUE", responsable: "ÉQUIPE SEO + DEV" },
    { id: 4, titre: "Cartographier les usages IA internes", domaine: "GOUVERNANCE", responsable: "DSI + JURIDIQUE" },
    { id: 5, titre: "Préparer la résolution d'identité first-party", domaine: "DATA / MARKETING", responsable: "DATA + MARKETING" },
    { id: 6, titre: "Adapter la stratégie de contenu", domaine: "CONTENU / SEO", responsable: "ÉQUIPE ÉDITORIALE + SEO" },
  ],
  signauxEmergents: [
    { titre: "UI Générative et adaptative", description: "Interfaces web qui se recomposent en temps réel selon le profil", horizon: "6-12 MOIS" },
    { titre: "Agents IA autonomes en entreprise", description: "Déploiement d'agents capables d'exécuter des tâches complexes", horizon: "12-18 MOIS" },
    { titre: "Clean Rooms Data", description: "Partage sécurisé de données first-party entre partenaires", horizon: "6-12 MOIS" },
    { titre: "Marketing conversationnel omnicanal", description: "Remplacement des campagnes email classiques par des flux de discussion continus", horizon: "6-12 MOIS" },
  ],
  tendancesPassees: [
    { titre: "Déploiement massif des architectures RAG", description: "RAG = architecture LLM la plus déployée en entreprise" },
    { titre: "Accessibilité numérique (EU AI Act + WCAG)", description: "Pression réglementaire croissante" },
    { titre: "Transition CMS monolithiques vers DXP composables", description: "Adoption accélérée des architectures MACH" },
    { titre: "IA dans la création publicitaire", description: "Google Vids, génération créative automatisée" },
  ],
  dashboardDetails: {
    domaines: ["Google AI", "Zero-Click / GEO", "Schema.org", "DXP / Headless", "CDP & Data", "UX / IA", "RAG / LLM", "Innovation Marketing", "Retail Media & Pub"],
    sources: ["Search Engine Journal", "blog.google", "Digital Applied", "Search Engine Land", "National Law Review", "Search Engine Roundtable", "iovista", "MarTech.org", "ISG / Yahoo Finance", "Oracle Blog", "Croct", "BrandLab", "arXiv", "UX Matters", "Computerworld", "DLA Piper", "KNIME", "Forbes", "Advertising Week", "MarTech Pulse"],
    critiques: ["Google AI : Nouvelle vague d'utilisateurs transforme la recherche", "Zero-Click : Effondrement du CTR organique classique", "RAG / LLM : Gouvernance des agents IA et EU AI Act"],
    importants: ["Schema.org : Le markup devient signal clé pour les LLM", "DXP / Headless : L'IA force la refonte des stacks MarTech", "CDP & Data : L'urgence de la résolution d'identité first-party", "UX / IA : Le design système remplace le design d'écran", "Retail Media : Explosion des investissements publicitaires"],
    actions: ["Auditer la visibilité GEO", "Alléger le code source sous 2 Mo", "Déployer Schema.org exhaustif", "Cartographier les usages IA internes", "Préparer la résolution d'identité first-party", "Adapter la stratégie de contenu"],
    emergents: ["UI Générative et adaptative", "Agents IA autonomes en entreprise", "Clean Rooms Data", "Marketing conversationnel omnicanal"],
  },
};

// Semaine 19
const s19: ArchiveEdition = {
  week: 19,
  year: 2026,
  date: "5 mai 2026",
  signalMajeur: "L'ère du GEO (Generative Engine Optimization) devient structurelle — Gartner confirme -25% de volume de recherche traditionnelle, les AI Overviews couvrent 47% des requêtes.",
  domainsCount: 9,
  sourcesCount: 20,
  criticalCount: 3,
  importantCount: 5,
  actionsCount: 6,
  emergingCount: 4,
  syntheseExecutive: "La transition vers une recherche conversationnelle et générative (GEO) s'accélère massivement, avec 47% des requêtes Google désormais couvertes par les AI Overviews, entraînant une baisse de 38% du CTR organique classique. Côté architecture et gouvernance, l'intégration des agents IA en entreprise se structure avec de nouvelles plateformes (Google Gemini Enterprise, Microsoft Agent 365) mais encadrée par des exigences de conformité strictes (EU AI Act, deadline août 2026). Pour les équipes digitales, l'urgence est double : adapter les contenus pour exister dans les réponses générées par l'IA, et sécuriser l'utilisation des outils IA en interne.",
  statDominante: { chiffre: "47%", titre: "DES REQUÊTES COUVERTES PAR LES AI OVERVIEWS", description: "Les AI Overviews de Google couvrent désormais près de la moitié des requêtes SEO trackées, en hausse depuis 31% au Q1 2026. Le CTR organique chute de 38% en moyenne sur ces requêtes." },
  domaines: [
    { id: 1, code: "GOOGLE AI", titre: "NOUVELLE VAGUE D'UTILISATEURS TRANSFORME LA RECHERCHE", badge: "CRITIQUE", previousBadge: "CRITIQUE", description: "Google confirme que les requêtes deviennent plus longues et complexes. Les utilisateurs découvrent la capacité du moteur à traiter des prompts.", category: "GOOGLE", sources: [{ nom: "Search Engine Journal", url: "https://www.searchenginejournal.com/google-says-a-new-wave-of-ai-users-is-transforming-search/573873/" }, { nom: "blog.google", url: "https://blog.google/innovation-and-ai/technology/ai/google-ai-updates-april-2026/" }], details: ["Nikola Todorovic qualifie le changement de révolutionnaire", "Les requêtes moyennes s'allongent significativement", "Google Cloud Next '26 : Gemini Enterprise Agent Platform, TPU 8e génération", "75% des clients Google Cloud utilisent déjà l'IA"] },
    { id: 2, code: "ZERO-CLICK", titre: "EFFONDREMENT DU CTR ORGANIQUE CLASSIQUE", badge: "CRITIQUE", previousBadge: "CRITIQUE", description: "Les AI Overviews couvrent 47% des requêtes (vs 31% au Q1). CTR organique passe de 0.61 à 0.38 par recherche (-38%).", category: "SEO", sources: [{ nom: "Digital Applied", url: "https://www.digitalapplied.com/blog/ai-search-traffic-tipping-point-40-percent-math-2026" }], details: ["AI Overviews : couverture passée de 31% à 47%", "CTR organique moyen chute de 0.61 à 0.38", "Gartner projette -25% de volume de recherche traditionnelle", "ChatGPT traite plus de 2.5 milliards de prompts"] },
    { id: 3, code: "SCHEMA.ORG", titre: "LE MARKUP DEVIENT SIGNAL CLÉ POUR LES LLM", badge: "IMPORTANT", previousBadge: "À SURVEILLER", description: "Les données structurées évoluent pour devenir le langage de base compris par les modèles d'IA générative.", category: "SEO", sources: [{ nom: "Search Engine Roundtable", url: "https://www.seroundtable.com" }, { nom: "iovista", url: "https://www.iovista.com" }], details: ["Google Search Console teste un AI Contribution Report", "Nouveau user agent Google-Agent", "Limite Googlebot 2 Mo", "Le schema markup devient un signal de support pour le GEO"] },
    { id: 4, code: "DXP / HEADLESS", titre: "L'IA FORCE LA REFONTE DES STACKS MARTECH", badge: "IMPORTANT", previousBadge: "IMPORTANT", description: "La croissance plate du secteur masque un pivot profond : l'IA au centre de la création de valeur.", category: "ARCHI", sources: [{ nom: "MarTech.org", url: "https://martech.org" }], details: ["MarTech 2026 : l'IA provoque un reset majeur", "Migration vers des plateformes d'expérience unifiées", "Les CXP promettent un ROI de 300%", "Sitecore 25 ans : évolution vers DXP composable + IA"] },
    { id: 5, code: "CDP & DATA", titre: "L'URGENCE DE LA RÉSOLUTION D'IDENTITÉ FIRST-PARTY", badge: "IMPORTANT", previousBadge: "IMPORTANT", description: "L'approche de la fin des cookies tiers impose clean rooms et résolution d'identité durable côté serveur.", category: "CDP", sources: [{ nom: "Oracle Blog", url: "https://blogs.oracle.com" }], details: ["Oracle : CDP et Data Warehouse sont complémentaires", "Personnalisation privacy-first nécessite un stack côté serveur", "L'identity resolution reste le chantier le plus sous-estimé"] },
    { id: 6, code: "UX / IA", titre: "LE DESIGN SYSTÈME REMPLACE LE DESIGN D'ÉCRAN", badge: "IMPORTANT", previousBadge: "IMPORTANT", description: "L'UI générative modifie le rôle des designers : concevoir des systèmes d'orchestration.", category: "UX", sources: [{ nom: "BrandLab", url: "https://brandlab.com.au" }], details: ["Generative UI : design systems deviennent des couches d'orchestration", "arXiv : revisiter les 10 heuristiques de Nielsen pour les agents IA", "MAUX : framework multi-agents pour automatiser le design UX"] },
    { id: 7, code: "RAG / LLM", titre: "GOUVERNANCE DES AGENTS IA ET EU AI ACT", badge: "CRITIQUE", previousBadge: "IMPORTANT", description: "Microsoft (Agent 365) et Google (Gemini Enterprise) lancent des outils de gouvernance. EU AI Act : amendes jusqu'à 35M€.", category: "IA", sources: [{ nom: "Computerworld", url: "https://www.computerworld.com" }], details: ["Microsoft Agent 365 (GA 1er mai)", "Google AI control center pour Workspace", "EU AI Act : obligations high-risk potentiellement reportées", "Amendes : jusqu'à 35M€ ou 7% du CA mondial"] },
    { id: 8, code: "INNOVATION MKT", titre: "L'ÈRE DU MARKETING CONVERSATIONNEL CONTINU", badge: "À SURVEILLER", previousBadge: "À SURVEILLER", description: "Fin du marketing blast. Conversations personnalisées continues. Retail Media atteint 197 Md$ en 2026.", category: "INNOV MKT", sources: [{ nom: "Forbes", url: "https://www.forbes.com" }], details: ["KitKat Break Mode : packaging cage de Faraday", "Retail Media : 197 Md$ en 2026", "Fin du marketing blast : conversations continues pilotées par l'IA"] },
    { id: 9, code: "RETAIL MEDIA", titre: "EXPLOSION DES INVESTISSEMENTS PUBLICITAIRES RETAIL", badge: "IMPORTANT", previousBadge: null, description: "Le Retail Media devient le 3e canal publicitaire mondial avec 197 Md$ en 2026.", category: "INNOV MKT", sources: [{ nom: "Advertising Week", url: "https://advertisingweek.com" }], details: ["Retail Media : 197 Md$ en 2026, soit 16% des dépenses publicitaires mondiales", "Amazon Ads, Walmart Connect et Instacart dominent le marché US"] },
  ],
  actions: [
    { id: 1, titre: "Auditer la visibilité GEO de TBS Education", domaine: "SEO / GEO", responsable: "ÉQUIPE SEO + ANALYTICS" },
    { id: 2, titre: "Alléger le code source sous 2 Mo", domaine: "TECHNIQUE", responsable: "ÉQUIPE TECHNIQUE" },
    { id: 3, titre: "Déployer Schema.org exhaustif", domaine: "SEO / TECHNIQUE", responsable: "ÉQUIPE SEO + DEV" },
    { id: 4, titre: "Cartographier les usages IA internes", domaine: "GOUVERNANCE", responsable: "DSI + JURIDIQUE" },
    { id: 5, titre: "Préparer la résolution d'identité first-party", domaine: "DATA / MARKETING", responsable: "DATA + MARKETING" },
    { id: 6, titre: "Adapter la stratégie de contenu", domaine: "CONTENU / SEO", responsable: "ÉQUIPE ÉDITORIALE + SEO" },
  ],
  signauxEmergents: [
    { titre: "UI Générative et adaptative", description: "Interfaces web qui se recomposent en temps réel selon le profil", horizon: "6-12 MOIS" },
    { titre: "Agents IA autonomes en entreprise", description: "Déploiement d'agents capables d'exécuter des tâches complexes", horizon: "12-18 MOIS" },
    { titre: "Clean Rooms Data", description: "Partage sécurisé de données first-party entre partenaires", horizon: "6-12 MOIS" },
    { titre: "Marketing conversationnel omnicanal", description: "Remplacement des campagnes email classiques par des flux de discussion continus", horizon: "6-12 MOIS" },
  ],
  tendancesPassees: [
    { titre: "Déploiement massif des architectures RAG", description: "RAG = architecture LLM la plus déployée en entreprise" },
    { titre: "Accessibilité numérique (EU AI Act + WCAG)", description: "Pression réglementaire croissante" },
    { titre: "Transition CMS monolithiques vers DXP composables", description: "Adoption accélérée des architectures MACH" },
    { titre: "IA dans la création publicitaire", description: "Google Vids, génération créative automatisée" },
  ],
  dashboardDetails: {
    domaines: ["Google AI", "Zero-Click / GEO", "Schema.org", "DXP / Headless", "CDP & Data", "UX / IA", "RAG / LLM", "Innovation Marketing", "Retail Media & Pub"],
    sources: ["Search Engine Journal", "blog.google", "Digital Applied", "Search Engine Land", "National Law Review", "Search Engine Roundtable", "iovista", "MarTech.org", "ISG / Yahoo Finance", "Oracle Blog", "Croct", "BrandLab", "arXiv", "UX Matters", "Computerworld", "DLA Piper", "KNIME", "Forbes", "Advertising Week", "MarTech Pulse"],
    critiques: ["Google AI : Nouvelle vague d'utilisateurs transforme la recherche", "Zero-Click : Effondrement du CTR organique classique", "RAG / LLM : Gouvernance des agents IA et EU AI Act"],
    importants: ["Schema.org : Le markup devient signal clé pour les LLM", "DXP / Headless : L'IA force la refonte des stacks MarTech", "CDP & Data : L'urgence de la résolution d'identité first-party", "UX / IA : Le design système remplace le design d'écran", "Retail Media : Explosion des investissements publicitaires"],
    actions: ["Auditer la visibilité GEO", "Alléger le code source sous 2 Mo", "Déployer Schema.org exhaustif", "Cartographier les usages IA internes", "Préparer la résolution d'identité first-party", "Adapter la stratégie de contenu"],
    emergents: ["UI Générative et adaptative", "Agents IA autonomes en entreprise", "Clean Rooms Data", "Marketing conversationnel omnicanal"],
  },
};

// Semaine 18
const s18: ArchiveEdition = {
  week: 18,
  year: 2026,
  date: "28 avril 2026",
  signalMajeur: "Microsoft Agent 365 en GA — gouvernance des agents IA en entreprise",
  domainsCount: 8,
  sourcesCount: 17,
  criticalCount: 2,
  importantCount: 4,
  actionsCount: 5,
  emergingCount: 3,
  syntheseExecutive: "Microsoft lance Agent 365 en disponibilité générale, marquant l'entrée de la gouvernance des agents IA dans le mainstream IT. Google répond avec un AI Control Center pour Workspace. Côté SEO, les AI Overviews atteignent 42% de couverture. Le marché MarTech montre des signes de consolidation avec plusieurs acquisitions majeures.",
  statDominante: { chiffre: "42%", titre: "DES REQUÊTES AVEC AI OVERVIEWS", description: "La couverture des AI Overviews continue sa progression, passant de 38% à 42% en une semaine." },
  domaines: [
    { id: 1, code: "RAG / LLM", titre: "MICROSOFT AGENT 365 EN DISPONIBILITÉ GÉNÉRALE", badge: "CRITIQUE", previousBadge: "IMPORTANT", description: "Microsoft lance Agent 365 pour découvrir, gouverner et sécuriser les agents IA cross-platform.", category: "IA", sources: [{ nom: "Computerworld", url: "https://www.computerworld.com" }], details: ["Agent 365 GA depuis le 1er mai 2026", "Gouvernance cross-platform des agents IA", "Intégration native Copilot + Azure AI", "Dashboard centralisé de monitoring"] },
    { id: 2, code: "GOOGLE AI", titre: "GOOGLE AI CONTROL CENTER POUR WORKSPACE", badge: "IMPORTANT", previousBadge: "IMPORTANT", description: "Google déploie un centre de contrôle IA centralisé pour Workspace.", category: "GOOGLE", sources: [{ nom: "blog.google", url: "https://blog.google" }], details: ["Vue centralisée de l'usage IA dans Workspace", "Contrôles granulaires par utilisateur et groupe", "Rapports d'utilisation et de conformité"] },
    { id: 3, code: "ZERO-CLICK", titre: "AI OVERVIEWS ATTEIGNENT 42% DE COUVERTURE", badge: "CRITIQUE", previousBadge: "CRITIQUE", description: "La couverture des AI Overviews progresse de 4 points en une semaine.", category: "SEO", sources: [{ nom: "Search Engine Journal", url: "https://www.searchenginejournal.com" }], details: ["Couverture passée de 38% à 42% en une semaine", "Accélération sur les requêtes informationnelles", "CTR organique en baisse continue"] },
    { id: 4, code: "DXP / HEADLESS", titre: "CONSOLIDATION DU MARCHÉ MARTECH", badge: "IMPORTANT", previousBadge: "IMPORTANT", description: "Plusieurs acquisitions majeures signalent une consolidation du marché MarTech.", category: "ARCHI", sources: [{ nom: "MarTech.org", url: "https://martech.org" }], details: ["3 acquisitions majeures en avril 2026", "Tendance vers les plateformes CXP unifiées", "Budget MarTech moyen en hausse de 12%"] },
    { id: 5, code: "CDP & DATA", titre: "CLEAN ROOMS : ADOPTION EN ACCÉLÉRATION", badge: "IMPORTANT", previousBadge: "À SURVEILLER", description: "Les data clean rooms passent du stade expérimental à l'adoption mainstream.", category: "CDP", sources: [{ nom: "eMarketer", url: "https://www.emarketer.com" }], details: ["Adoption multipliée par 3 en 6 mois", "Google et Meta lancent leurs propres clean rooms", "Budget dédié en hausse de 45%"] },
    { id: 6, code: "UX / IA", titre: "DESIGN TOKENS : NOUVEAU STANDARD W3C", badge: "À SURVEILLER", previousBadge: "À SURVEILLER", description: "Le W3C publie la spécification finale des Design Tokens.", category: "UX", sources: [{ nom: "W3C", url: "https://www.w3.org" }], details: ["Spécification finale publiée le 25 avril", "Adoption immédiate par Figma et Adobe", "Format JSON standardisé"] },
    { id: 7, code: "SCHEMA.ORG", titre: "SCHEMA.ORG 27.0 : NOUVEAUX TYPES POUR L'IA", badge: "IMPORTANT", previousBadge: "IMPORTANT", description: "Schema.org 27.0 introduit de nouveaux types pour décrire les systèmes IA.", category: "SEO", sources: [{ nom: "schema.org", url: "https://schema.org" }], details: ["Nouveaux types AIApplication et AIModel", "Propriétés pour décrire les biais et limites", "Google annonce le support dans Search Console"] },
    { id: 8, code: "INNOVATION MKT", titre: "SOCIAL VIDEO DÉPASSE CTV EN DÉPENSES", badge: "À SURVEILLER", previousBadge: null, description: "Pour la première fois, les dépenses en social video dépassent celles de la CTV.", category: "INNOV MKT", sources: [{ nom: "eMarketer", url: "https://www.emarketer.com" }], details: ["Social video : 48 Md$ vs CTV : 45 Md$ en 2026", "TikTok et YouTube Shorts captent 60% de la croissance", "ROI mesuré supérieur de 23% vs display classique"] },
  ],
  actions: [
    { id: 1, titre: "Évaluer Microsoft Agent 365 pour la gouvernance IA", domaine: "GOUVERNANCE", responsable: "DSI + JURIDIQUE" },
    { id: 2, titre: "Auditer la couverture AI Overviews sur les requêtes stratégiques", domaine: "SEO / GEO", responsable: "ÉQUIPE SEO" },
    { id: 3, titre: "Initier un POC data clean room", domaine: "DATA / MARKETING", responsable: "DATA + MARKETING" },
    { id: 4, titre: "Mettre à jour Schema.org vers la version 27.0", domaine: "SEO / TECHNIQUE", responsable: "ÉQUIPE SEO + DEV" },
    { id: 5, titre: "Benchmarker les formats social video", domaine: "MARKETING", responsable: "ÉQUIPE MARKETING" },
  ],
  signauxEmergents: [
    { titre: "Gouvernance IA cross-platform", description: "Émergence d'outils centralisés pour gérer les agents IA", horizon: "3-6 MOIS" },
    { titre: "Design Tokens standardisés", description: "Le standard W3C va accélérer l'adoption des design systems multi-plateforme", horizon: "6-12 MOIS" },
    { titre: "Social video programmatique", description: "L'achat programmatique de social video se structure", horizon: "6-12 MOIS" },
  ],
  tendancesPassees: [
    { titre: "Déploiement massif des architectures RAG", description: "RAG = architecture LLM la plus déployée en entreprise" },
    { titre: "Accessibilité numérique (EU AI Act + WCAG)", description: "Pression réglementaire croissante" },
    { titre: "Transition CMS monolithiques vers DXP composables", description: "Adoption accélérée des architectures MACH" },
    { titre: "IA dans la création publicitaire", description: "Google Vids, génération créative automatisée" },
  ],
  dashboardDetails: {
    domaines: ["RAG / LLM", "Google AI", "Zero-Click / GEO", "DXP / Headless", "CDP & Data", "UX / IA", "Schema.org", "Innovation Marketing"],
    sources: ["Computerworld", "blog.google", "Search Engine Journal", "MarTech.org", "eMarketer", "W3C", "schema.org", "Search Engine Land", "Forbes", "DLA Piper", "KNIME", "Oracle Blog", "Croct", "BrandLab", "arXiv", "UX Matters", "Digital Applied"],
    critiques: ["RAG / LLM : Microsoft Agent 365 en GA", "Zero-Click : AI Overviews atteignent 42%"],
    importants: ["Google AI : AI Control Center pour Workspace", "DXP : Consolidation du marché MarTech", "CDP & Data : Clean Rooms en accélération", "Schema.org 27.0 : Nouveaux types IA"],
    actions: ["Évaluer Microsoft Agent 365", "Auditer couverture AI Overviews", "POC data clean room", "Mettre à jour Schema.org 27.0", "Benchmarker social video"],
    emergents: ["Gouvernance IA cross-platform", "Design Tokens standardisés", "Social video programmatique"],
  },
};

// Semaine 17
const s17: ArchiveEdition = {
  week: 17,
  year: 2026,
  date: "21 avril 2026",
  signalMajeur: "Google supprime les SERPs classiques sur desktop — recherche 100% conversationnelle",
  domainsCount: 7,
  sourcesCount: 15,
  criticalCount: 4,
  importantCount: 2,
  actionsCount: 7,
  emergingCount: 3,
  syntheseExecutive: "Google confirme la suppression de la page de résultats traditionnelle sur desktop le 22 avril 2026. Les AI Overviews couvrent 38% des recherches. Le CTR organique chute jusqu'à -61%.",
  statDominante: { chiffre: "60%", titre: "DES RECHERCHES GOOGLE SE TERMINENT SANS CLIC", description: "Les AI Overviews couvrent désormais 38% des requêtes. Le trafic organique traditionnel s'érode structurellement." },
  domaines: [
    { id: 1, code: "GOOGLE AI", titre: "SUPPRESSION DES SERPS CLASSIQUES SUR DESKTOP", badge: "CRITIQUE", previousBadge: "CRITIQUE", description: "Google confirme la transition vers une recherche 100% conversationnelle sur desktop.", category: "GOOGLE", sources: [{ nom: "Search Engine Land", url: "https://searchengineland.com" }], details: ["Transition effective le 22 avril 2026", "Interface conversationnelle par défaut", "Liens organiques relégués en bas de page"] },
    { id: 2, code: "ZERO-CLICK", titre: "CTR ORGANIQUE EN CHUTE LIBRE (-61%)", badge: "CRITIQUE", previousBadge: "CRITIQUE", description: "Le CTR organique chute de 61% sur les requêtes couvertes par les AI Overviews.", category: "SEO", sources: [{ nom: "Digital Applied", url: "https://www.digitalapplied.com" }], details: ["CTR organique : -61% sur les requêtes avec AI Overview", "Position 1 organique perd 45% de ses clics", "Seules les requêtes transactionnelles résistent"] },
    { id: 3, code: "RAG / LLM", titre: "CHATGPT DÉPASSE 2.5 MILLIARDS DE PROMPTS QUOTIDIENS", badge: "CRITIQUE", previousBadge: "IMPORTANT", description: "ChatGPT franchit le cap des 2.5 milliards de prompts quotidiens.", category: "IA", sources: [{ nom: "OpenAI Blog", url: "https://openai.com/blog" }], details: ["2.5 milliards de prompts/jour", "40% sont des requêtes informationnelles", "Croissance de 38% en 3 mois"] },
    { id: 4, code: "SCHEMA.ORG", titre: "GOOGLE LIMITE GOOGLEBOT À 2 MO PAR PAGE", badge: "CRITIQUE", previousBadge: "IMPORTANT", description: "Google annonce une limite stricte de 2 Mo pour le crawl Googlebot.", category: "SEO", sources: [{ nom: "Search Engine Roundtable", url: "https://www.seroundtable.com" }], details: ["Limite de 2 Mo effective immédiatement", "Données structurées ignorées si HTML > 2 Mo", "Impact majeur sur les sites e-commerce et SPA"] },
    { id: 5, code: "DXP / HEADLESS", titre: "SITECORE FÊTE 25 ANS ET PIVOTE VERS L'IA", badge: "IMPORTANT", previousBadge: "IMPORTANT", description: "Sitecore annonce un pivot stratégique vers l'IA avec une nouvelle suite composable.", category: "ARCHI", sources: [{ nom: "MarTech.org", url: "https://martech.org" }], details: ["Nouvelle suite Sitecore XM Cloud + IA", "Partenariat avec Microsoft Azure OpenAI", "Objectif : 50% des clients migrés d'ici fin 2026"] },
    { id: 6, code: "CDP & DATA", titre: "ORACLE : CDP ET DATA WAREHOUSE COMPLÉMENTAIRES", badge: "IMPORTANT", previousBadge: "IMPORTANT", description: "Oracle publie un framework clarifiant la complémentarité entre CDP et Data Warehouse.", category: "CDP", sources: [{ nom: "Oracle Blog", url: "https://blogs.oracle.com" }], details: ["CDP pour l'activation temps réel", "Data Warehouse pour l'analyse historique", "Les deux sont nécessaires et complémentaires"] },
    { id: 7, code: "UX / IA", titre: "HEURISTIQUES DE NIELSEN REVISITÉES POUR L'IA", badge: "À SURVEILLER", previousBadge: "À SURVEILLER", description: "Un article arXiv propose une révision des 10 heuristiques de Nielsen pour l'IA.", category: "UX", sources: [{ nom: "arXiv", url: "https://arxiv.org" }], details: ["10 heuristiques adaptées aux agents IA", "Nouvelles dimensions : transparence, contrôle, explicabilité"] },
  ],
  actions: [
    { id: 1, titre: "Auditer le poids HTML de toutes les pages clés (< 2 Mo)", domaine: "TECHNIQUE", responsable: "ÉQUIPE TECHNIQUE" },
    { id: 2, titre: "Mesurer l'impact de la suppression des SERPs classiques", domaine: "SEO / ANALYTICS", responsable: "ÉQUIPE SEO + ANALYTICS" },
    { id: 3, titre: "Développer une stratégie de contenu pour les réponses conversationnelles", domaine: "CONTENU / SEO", responsable: "ÉQUIPE ÉDITORIALE + SEO" },
    { id: 4, titre: "Évaluer la visibilité TBS Education dans ChatGPT", domaine: "SEO / GEO", responsable: "ÉQUIPE SEO" },
    { id: 5, titre: "Prioriser la migration vers une architecture headless", domaine: "TECHNIQUE / ARCHI", responsable: "DSI + ÉQUIPE TECHNIQUE" },
    { id: 6, titre: "Mettre en place un monitoring du CTR organique", domaine: "ANALYTICS", responsable: "ÉQUIPE ANALYTICS" },
    { id: 7, titre: "Réviser les heuristiques UX internes pour l'IA", domaine: "UX", responsable: "ÉQUIPE UX" },
  ],
  signauxEmergents: [
    { titre: "Recherche 100% conversationnelle", description: "Google supprime les SERPs classiques sur desktop", horizon: "IMMÉDIAT" },
    { titre: "Agents IA transactionnels", description: "LLM capables d'exécuter des achats et réservations", horizon: "6-12 MOIS" },
    { titre: "Attribution multi-touch IA", description: "Modèles d'attribution pilotés par l'IA pour le marketing", horizon: "6-12 MOIS" },
  ],
  tendancesPassees: [
    { titre: "Déploiement massif des architectures RAG", description: "RAG = architecture LLM la plus déployée en entreprise" },
    { titre: "Accessibilité numérique (EU AI Act + WCAG)", description: "Pression réglementaire croissante" },
    { titre: "Transition CMS monolithiques vers DXP composables", description: "Adoption accélérée des architectures MACH" },
    { titre: "IA dans la création publicitaire", description: "Google Vids, génération créative automatisée" },
  ],
  dashboardDetails: {
    domaines: ["Google AI", "Zero-Click / GEO", "RAG / LLM", "Schema.org", "DXP / Headless", "CDP & Data", "UX / IA"],
    sources: ["Search Engine Land", "Digital Applied", "OpenAI Blog", "Search Engine Roundtable", "MarTech.org", "Oracle Blog", "arXiv", "Forbes", "Computerworld", "DLA Piper", "KNIME", "BrandLab", "UX Matters", "National Law Review", "Croct"],
    critiques: ["Google AI : Suppression des SERPs classiques", "Zero-Click : CTR organique -61%", "RAG / LLM : ChatGPT 2.5 Md prompts/jour", "Schema.org : Limite Googlebot 2 Mo"],
    importants: ["DXP : Sitecore pivote vers l'IA", "CDP & Data : Oracle framework CDP/DW"],
    actions: ["Auditer poids HTML < 2 Mo", "Mesurer impact suppression SERPs", "Stratégie contenu conversationnel", "Visibilité dans ChatGPT", "Migration headless", "Monitoring CTR organique", "Heuristiques UX IA"],
    emergents: ["Recherche 100% conversationnelle", "Agents IA transactionnels", "Attribution multi-touch IA"],
  },
};

const SCHOOL_IDENTITY_PATTERN = /\b(?:Toulouse Business School|TBS(?:\s+Education)?)\b/gi;
const CVE_PATTERN = /\bCVE-\d{4}-\d{4,7}\b/gi;
const EXPLICIT_VERSION_PATTERN = /\b(?:versions?|v)\.?\s*\d+(?:\.\d+){0,3}\b/gi;
const DOTTED_VERSION_PATTERN = /\b\d+(?:\.\d+){2,3}\b/g;
const PRODUCT_VERSION_PATTERN = /\b((?:PHP|Drupal|WordPress|Safari(?:\/WebKit)?|WebKit|Schema\.org|JSON-LD|RoboDojo|ChatGPT|Claude(?:\s+(?:Sonnet|Opus|Haiku))?|Gemini(?:\s+\w+)?|GPT(?:-[\w.-]+)?|Llama|Mistral|Copilot|Sitecore|Agent)\s+)(?:v(?:ersion)?\s*)?\d+(?:\.\d+){0,3}\b/gi;

function publicArchiveText(value: string): string {
  return value
    .replace(SCHOOL_IDENTITY_PATTERN, "une école")
    .replace(CVE_PATTERN, "référence de vulnérabilité publique")
    .replace(PRODUCT_VERSION_PATTERN, "$1version masquée")
    .replace(EXPLICIT_VERSION_PATTERN, "version masquée")
    .replace(DOTTED_VERSION_PATTERN, "version masquée");
}

function publicSourceName(value: string): string {
  return publicArchiveText(value);
}

/** S52 : détail technique conservé dans le rapport, formulation publique générique. */
function publicS52Text(value: string): string {
  return publicArchiveText(value)
    .replace(/\bPHP\s+version masquée\b/gi, "PHP en fin de support")
    .replace(/\b(Drupal|Gemini)\s+version masquée\b/gi, "$1")
    .replace(/\bmontée de version\b/gi, "mise à niveau du socle")
    .replace(/\bversions?\s+masquées?\b/gi, "branche concernée")
    .replace(/\bversions?\b/gi, "édition")
    .replace(/\b\d{1,2}\.\d{1,2}(?:\.\d+){0,2}\b/g, "branche concernée")
    .replace(/\bbranche branche concernée\b/gi, "branche concernée")
    .replace(/\bfailles\b/gi, "vulnérabilités")
    .replace(/\bfaille\b/gi, "vulnérabilité")
    .replace(/\bprestataires?(?:\s+d[’']intégration)?\b/gi, "équipe technique");
}

/**
 * Crée la représentation publique d’une édition sans modifier les données
 * historiques brutes. Les URL, dates, compteurs et chiffres restent intacts.
 */
export function publicEdition(edition: ArchiveEdition): ArchiveEdition {
  const isS52 = edition.year === 2026 && edition.week === 52;
  const sanitize = (value: unknown, key?: string, sourceEntry = false): unknown => {
    if (typeof value === "string") {
      if (key === "url" || key === "date") return value;
      if (isS52) return publicS52Text(value);
      if (sourceEntry && key === "nom") return publicSourceName(value);
      return publicArchiveText(value);
    }
    if (Array.isArray(value)) return value.map((item) => sanitize(item, key, key === "sources"));
    if (value && typeof value === "object") {
      return Object.fromEntries(
        Object.entries(value).map(([childKey, childValue]) => [childKey, sanitize(childValue, childKey, sourceEntry || childKey === "source")]),
      );
    }
    return value;
  };

  const result = sanitize(edition) as ArchiveEdition;
  if (!isS52) return result;

  // Une formulation éditoriale, plutôt qu’une succession de numéros masqués.
  const domaines = result.domaines.map(domain => domain.id !== 4 ? domain : {
    ...domain,
    titre: "Socle : vérifier les accès, appliquer les correctifs et préparer les fins de support",
    description: "Drupal signale le 16 décembre un défaut d’accès aux données ; la CISA le reprend le 17. PHP publie des correctifs le 17 ; une fin de support approche au 31 décembre.",
    details: [
      "Faits — Drupal : avis du 16 décembre, score 17/25, divulgation de données restreintes sans authentification par JSON:API ; exploitation signalée. Seuls les sites où ce module est installé sont concernés.",
      "Faits — suites : inscription au catalogue CISA le 17 décembre, échéance fédérale américaine au 20 ; un correctif exceptionnel vise un socle en fin de support depuis le 11. Reprise CERT-FR le 17.",
      "Faits — PHP : préavis du 16 et correctifs du 17 décembre. Les cas critiques nécessitent une configuration non standard ; une fin de support est fixée au 31 décembre 2026.",
      "Rattrapage : sorties Drupal du 11 décembre et échéances de support des 21 avril et 18 août 2027. Les correspondances techniques sont à instruire en privé, sans déduire une cible de migration de cette seule carte.",
      "Impact pour une école : vérifier en privé les modules, droits et dépendances ; préparer la continuité du socle et le calendrier de maintenance sans présumer d’un incident local.",
      "Recommandation (Immédiat / À arbitrer) : corriger si concerné, examiner les journaux et fixer le calendrier de maintenance après inventaire. Les jalons sont proposés, pas contractuellement engagés.",
      ...domain.details.filter(text => text.startsWith("Sources et intérêts")),
    ],
    longDescription: "Drupal publie le 16 décembre un avis critique, score 17/25, sur le contrôle d’accès aux données par JSON:API : des informations restreintes peuvent être lues sans compte. L’éditeur signale une exploitation en cours. Seuls les sites où ce module est installé sont concernés. La CISA reprend le défaut le 17, avec une échéance au 20 pour les agences fédérales américaines ; ce délai ne s’impose pas à une école. CERT-FR reprend l’avis le 17. Un correctif exceptionnel concerne un socle en fin de support depuis le 11 décembre.\n\nPHP annonce des correctifs le 16 et les publie le 17 ; les cas critiques exigent une configuration non standard ou peu courante. Une fin de support approche au 31 décembre 2026. En rattrapage, les sorties Drupal du 11 décembre modifient les dépendances et le calendrier de maintenance ; les échéances de support des 21 avril et 18 août 2027 sont à rattacher en privé au socle inventorié.\n\nPour une école, faire vérifier les modules installés, les droits, les journaux et les dépendances avant de décider. Corriger sans attendre si concerné ; ne désinstaller un module qu’après contrôle de ses usages. Planifier les fins de support et la maintenance du futur socle sur une base privée documentée. Le badge CRITIQUE traduit une urgence éditoriale, sans attribuer de configuration ni d’incident à une école.",
  });
  const actions = result.actions.map(action => action.id === 2 ? {
    ...action,
    titre: "Appliquer les correctifs PHP du 17 décembre si concerné et préparer les fins de support après inventaire privé. Statut : Immédiat / Rappel.",
    echeance: "23 décembre 2026 pour les correctifs ; plan de maintenance arrêté avant le 31 décembre",
  } : action.id === 3 ? {
    ...action,
    titre: "Fixer le socle cible et le calendrier de maintenance au regard des dépendances et fins de support. Rattacher en privé les échéances des 21 avril et 18 août 2027 au périmètre inventorié. Statut : À arbitrer.",
  } : action);
  return {
    ...result, domaines, actions,
    dashboardDetails: {
      ...result.dashboardDetails,
      critiques: domaines.filter(domain => domain.badge === "CRITIQUE").map(domain => `${domain.domainName} — ${domain.titre}`),
      actions: actions.map(action => action.titre),
    },
  };
}

// Export de toutes les éditions (ordre chronologique inversé)
const rawArchives: ArchiveEdition[] = [s52, s51, s50, s49, s48, s47, s46, s45, s44, s43, s42, s41, s40, s39, s38, s37, s36, s35, s34, s33, s32, s31, s30, s29, s28, s27, s26, s25, s24, s23, s22, s21, s19, s18, s17, s16, s15, s14, s13, s12, s11, s10];
export const archives: ArchiveEdition[] = rawArchives.map(publicEdition).sort((a, b) => compareEditions(b, a));
// Export de l'édition courante
export const currentEdition: ArchiveEdition = archives[0] ?? publicEdition(s52);

// Alias pour compatibilité
export const allArchives = archives;

export function getEdition(year: number, week: number, editions: readonly ArchiveEdition[] = archives): ArchiveEdition | undefined {
  if (!isValidEditionIdentity(year, week)) return undefined;
  return editions.find((edition) => edition.year === year && edition.week === week);
}

/** @deprecated Les anciens appels et liens sans année sont figés sur le millésime 2026. */
export function getEditionByWeek(week: number): ArchiveEdition | undefined {
  return getEdition(2026, week);
}
