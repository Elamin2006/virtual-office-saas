import type { TranslationKey } from "@/i18n/translations";

export interface AboutStat {
  id: "organizations" | "students" | "hours" | "uptime";
  valueKey: TranslationKey;
  labelKey: TranslationKey;
}

export const ABOUT_STATS: readonly AboutStat[] = [
  {
    id: "organizations",
    valueKey: "marketingAbout.hero.stats.organizations.value",
    labelKey: "marketingAbout.hero.stats.organizations.label",
  },
  {
    id: "students",
    valueKey: "marketingAbout.hero.stats.students.value",
    labelKey: "marketingAbout.hero.stats.students.label",
  },
  {
    id: "hours",
    valueKey: "marketingAbout.hero.stats.hours.value",
    labelKey: "marketingAbout.hero.stats.hours.label",
  },
  {
    id: "uptime",
    valueKey: "marketingAbout.hero.stats.uptime.value",
    labelKey: "marketingAbout.hero.stats.uptime.label",
  },
];

export type AboutBeliefId = "honest" | "privacy" | "simplicity";

export interface AboutBeliefMetric {
  id: string;
  labelKey: TranslationKey;
  barClassName: string;
}

export interface AboutBeliefPoint {
  id: string;
  textKey: TranslationKey;
}

export type AboutBeliefPreview =
  | { kind: "metrics"; metrics: readonly AboutBeliefMetric[] }
  | { kind: "points"; points: readonly AboutBeliefPoint[] };

export interface AboutBelief {
  id: AboutBeliefId;
  titleKey: TranslationKey;
  subtitleKey: TranslationKey;
  eyebrowKey: TranslationKey;
  headlineKey: TranslationKey;
  panelTitleKey: TranslationKey;
  panelDescriptionKey: TranslationKey;
  preview: AboutBeliefPreview;
}

export const ABOUT_BELIEFS: readonly AboutBelief[] = [
  {
    id: "honest",
    titleKey: "marketingAbout.beliefs.items.honest.title",
    subtitleKey: "marketingAbout.beliefs.items.honest.subtitle",
    eyebrowKey: "marketingAbout.beliefs.items.honest.eyebrow",
    headlineKey: "marketingAbout.beliefs.items.honest.headline",
    panelTitleKey: "marketingAbout.beliefs.items.honest.panelTitle",
    panelDescriptionKey:
      "marketingAbout.beliefs.items.honest.panelDescription",
    preview: {
      kind: "metrics",
      metrics: [
        {
          id: "connected",
          labelKey: "marketingAbout.beliefs.items.honest.metrics.connected",
          barClassName: "w-full",
        },
        {
          id: "idle",
          labelKey: "marketingAbout.beliefs.items.honest.metrics.idle",
          barClassName: "w-1/4",
        },
        {
          id: "media",
          labelKey: "marketingAbout.beliefs.items.honest.metrics.media",
          barClassName: "w-1/2",
        },
      ],
    },
  },
  {
    id: "privacy",
    titleKey: "marketingAbout.beliefs.items.privacy.title",
    subtitleKey: "marketingAbout.beliefs.items.privacy.subtitle",
    eyebrowKey: "marketingAbout.beliefs.items.privacy.eyebrow",
    headlineKey: "marketingAbout.beliefs.items.privacy.headline",
    panelTitleKey: "marketingAbout.beliefs.items.privacy.panelTitle",
    panelDescriptionKey:
      "marketingAbout.beliefs.items.privacy.panelDescription",
    preview: {
      kind: "points",
      points: [
        {
          id: "scoped",
          textKey: "marketingAbout.beliefs.items.privacy.points.scoped",
        },
        {
          id: "credentials",
          textKey:
            "marketingAbout.beliefs.items.privacy.points.credentials",
        },
        {
          id: "audited",
          textKey: "marketingAbout.beliefs.items.privacy.points.audited",
        },
      ],
    },
  },
  {
    id: "simplicity",
    titleKey: "marketingAbout.beliefs.items.simplicity.title",
    subtitleKey: "marketingAbout.beliefs.items.simplicity.subtitle",
    eyebrowKey: "marketingAbout.beliefs.items.simplicity.eyebrow",
    headlineKey: "marketingAbout.beliefs.items.simplicity.headline",
    panelTitleKey: "marketingAbout.beliefs.items.simplicity.panelTitle",
    panelDescriptionKey:
      "marketingAbout.beliefs.items.simplicity.panelDescription",
    preview: {
      kind: "points",
      points: [
        {
          id: "join",
          textKey: "marketingAbout.beliefs.items.simplicity.points.join",
        },
        {
          id: "schedule",
          textKey:
            "marketingAbout.beliefs.items.simplicity.points.schedule",
        },
        {
          id: "reports",
          textKey: "marketingAbout.beliefs.items.simplicity.points.reports",
        },
      ],
    },
  },
];

export type AboutTeamMemberId = "yasmin" | "mohamed" | "heba" | "khaled";

export type AboutTeamPresenceTone = "available" | "focus" | "call";

export interface AboutTeamMember {
  id: AboutTeamMemberId;
  initials: string;
  nameKey: TranslationKey;
  roleKey: TranslationKey;
  descriptionKey: TranslationKey;
  statusKey: TranslationKey;
  presenceTone: AboutTeamPresenceTone;
}

export const ABOUT_TEAM_MEMBERS: readonly AboutTeamMember[] = [
  {
    id: "yasmin",
    initials: "YF",
    nameKey: "marketingAbout.team.members.yasmin.name",
    roleKey: "marketingAbout.team.members.yasmin.role",
    descriptionKey: "marketingAbout.team.members.yasmin.description",
    statusKey: "marketingAbout.team.members.yasmin.status",
    presenceTone: "available",
  },
  {
    id: "mohamed",
    initials: "MR",
    nameKey: "marketingAbout.team.members.mohamed.name",
    roleKey: "marketingAbout.team.members.mohamed.role",
    descriptionKey: "marketingAbout.team.members.mohamed.description",
    statusKey: "marketingAbout.team.members.mohamed.status",
    presenceTone: "focus",
  },
  {
    id: "heba",
    initials: "HS",
    nameKey: "marketingAbout.team.members.heba.name",
    roleKey: "marketingAbout.team.members.heba.role",
    descriptionKey: "marketingAbout.team.members.heba.description",
    statusKey: "marketingAbout.team.members.heba.status",
    presenceTone: "available",
  },
  {
    id: "khaled",
    initials: "KN",
    nameKey: "marketingAbout.team.members.khaled.name",
    roleKey: "marketingAbout.team.members.khaled.role",
    descriptionKey: "marketingAbout.team.members.khaled.description",
    statusKey: "marketingAbout.team.members.khaled.status",
    presenceTone: "call",
  },
];
