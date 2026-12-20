import type { TranslationKey } from "@/i18n/translations";
import { PATHS } from "@/lib/paths";

export const MARKETING_PATHS = {
  home: PATHS.root,
  features: "/#features",
  about: "/about",
  pricing: "/#pricing",
  security: "/#security",
  help: "/#help",
  drive: "/#drive",
  access: "/#access",
  demo: PATHS.authorizationDemo,
  signIn: PATHS.login,
  register: PATHS.register,
  contact: "/contact",
  accessLinks: "/dashboard/access-links",
} as const;

export interface MarketingNavItem {
  labelKey: TranslationKey;
  href: string;
}

export const MARKETING_NAV_ITEMS: readonly MarketingNavItem[] = [
  { labelKey: "marketingHome.nav.home", href: MARKETING_PATHS.home },
  { labelKey: "marketingHome.nav.features", href: MARKETING_PATHS.features },
  { labelKey: "marketingHome.nav.about", href: MARKETING_PATHS.about },
  { labelKey: "marketingHome.nav.pricing", href: MARKETING_PATHS.pricing },
  { labelKey: "marketingHome.nav.security", href: MARKETING_PATHS.security },
  { labelKey: "marketingHome.nav.help", href: MARKETING_PATHS.help },
];

export const MARKETING_BRANDS: readonly string[] = [
  "Madona Academy",
  "Orbit Labs",
  "Masar Bootcamp",
  "Qimma Tech",
  "Lumen School",
];

export interface MarketingStep {
  number: string;
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
  surfaceClass: string;
}

export const MARKETING_STEPS: readonly MarketingStep[] = [
  {
    number: "1",
    titleKey: "marketingHome.steps.items.schedule.title",
    descriptionKey: "marketingHome.steps.items.schedule.description",
    surfaceClass: "border-indigo-100 bg-indigo-50/70",
  },
  {
    number: "2",
    titleKey: "marketingHome.steps.items.join.title",
    descriptionKey: "marketingHome.steps.items.join.description",
    surfaceClass: "border-slate-200 bg-slate-100/70",
  },
  {
    number: "3",
    titleKey: "marketingHome.steps.items.monitor.title",
    descriptionKey: "marketingHome.steps.items.monitor.description",
    surfaceClass: "border-sky-100 bg-sky-50/60",
  },
  {
    number: "4",
    titleKey: "marketingHome.steps.items.report.title",
    descriptionKey: "marketingHome.steps.items.report.description",
    surfaceClass: "border-slate-200 bg-white",
  },
];

export const MARKETING_LATENESS_POINTS: readonly TranslationKey[] = [
  "marketingHome.lateness.points.statuses",
  "marketingHome.lateness.points.noDoubleCount",
  "marketingHome.lateness.points.auditReason",
];

export const MARKETING_DRIVE_POINTS: readonly TranslationKey[] = [
  "marketingHome.drive.points.organized",
  "marketingHome.drive.points.privateLinks",
  "marketingHome.drive.points.safeRetry",
];

export type MarketingAccessRowId =
  | "private"
  | "guest"
  | "invitation"
  | "passwordless";

export interface MarketingAccessRow {
  id: MarketingAccessRowId;
  titleKey: TranslationKey;
  metaKey: TranslationKey;
  badgeKey: TranslationKey;
}

export const MARKETING_ACCESS_ROWS: readonly MarketingAccessRow[] = [
  {
    id: "private",
    titleKey: "marketingHome.access.card.privateTitle",
    metaKey: "marketingHome.access.card.privateMeta",
    badgeKey: "marketingHome.access.card.privateBadge",
  },
  {
    id: "guest",
    titleKey: "marketingHome.access.card.guestTitle",
    metaKey: "marketingHome.access.card.guestMeta",
    badgeKey: "marketingHome.access.card.guestBadge",
  },
  {
    id: "invitation",
    titleKey: "marketingHome.access.card.invitationTitle",
    metaKey: "marketingHome.access.card.invitationMeta",
    badgeKey: "marketingHome.access.card.invitationBadge",
  },
  {
    id: "passwordless",
    titleKey: "marketingHome.access.card.passwordlessTitle",
    metaKey: "marketingHome.access.card.passwordlessMeta",
    badgeKey: "marketingHome.access.card.passwordlessBadge",
  },
];

export interface MarketingRole {
  id: string;
  nameKey: TranslationKey;
  descriptionKey: TranslationKey;
}

export const MARKETING_ROLES: readonly MarketingRole[] = [
  {
    id: "superAdmin",
    nameKey: "marketingHome.roles.items.superAdmin.name",
    descriptionKey: "marketingHome.roles.items.superAdmin.description",
  },
  {
    id: "orgAdmin",
    nameKey: "marketingHome.roles.items.orgAdmin.name",
    descriptionKey: "marketingHome.roles.items.orgAdmin.description",
  },
  {
    id: "mentor",
    nameKey: "marketingHome.roles.items.mentor.name",
    descriptionKey: "marketingHome.roles.items.mentor.description",
  },
  {
    id: "student",
    nameKey: "marketingHome.roles.items.student.name",
    descriptionKey: "marketingHome.roles.items.student.description",
  },
  {
    id: "guest",
    nameKey: "marketingHome.roles.items.guest.name",
    descriptionKey: "marketingHome.roles.items.guest.description",
  },
];

export interface MarketingPlan {
  id: string;
  nameKey: TranslationKey;
  descriptionKey: TranslationKey;
  priceKey: TranslationKey;
  featureKeys: readonly TranslationKey[];
  ctaKey: TranslationKey;
  href: string;
  featured?: boolean;
}

export const MARKETING_PLANS: readonly MarketingPlan[] = [
  {
    id: "starter",
    nameKey: "marketingHome.pricing.plans.starter.name",
    descriptionKey: "marketingHome.pricing.plans.starter.description",
    priceKey: "marketingHome.pricing.plans.starter.price",
    featureKeys: [
      "marketingHome.pricing.plans.starter.features.members",
      "marketingHome.pricing.plans.starter.features.tracking",
      "marketingHome.pricing.plans.starter.features.dailyReport",
      "marketingHome.pricing.plans.starter.features.csv",
    ],
    ctaKey: "marketingHome.pricing.plans.starter.cta",
    href: MARKETING_PATHS.register,
  },
  {
    id: "academy",
    nameKey: "marketingHome.pricing.plans.academy.name",
    descriptionKey: "marketingHome.pricing.plans.academy.description",
    priceKey: "marketingHome.pricing.plans.academy.price",
    featureKeys: [
      "marketingHome.pricing.plans.academy.features.members",
      "marketingHome.pricing.plans.academy.features.rooms",
      "marketingHome.pricing.plans.academy.features.reports",
      "marketingHome.pricing.plans.academy.features.drive",
      "marketingHome.pricing.plans.academy.features.summaries",
    ],
    ctaKey: "marketingHome.pricing.plans.academy.cta",
    href: MARKETING_PATHS.register,
    featured: true,
  },
  {
    id: "institution",
    nameKey: "marketingHome.pricing.plans.institution.name",
    descriptionKey: "marketingHome.pricing.plans.institution.description",
    priceKey: "marketingHome.pricing.plans.institution.price",
    featureKeys: [
      "marketingHome.pricing.plans.institution.features.allAcademy",
      "marketingHome.pricing.plans.institution.features.retention",
      "marketingHome.pricing.plans.institution.features.analytics",
      "marketingHome.pricing.plans.institution.features.support",
    ],
    ctaKey: "marketingHome.pricing.plans.institution.cta",
    href: MARKETING_PATHS.contact,
  },
];

export interface MarketingFaqItem {
  id: string;
  questionKey: TranslationKey;
  answerKey: TranslationKey;
}

export const MARKETING_FAQ_ITEMS: readonly MarketingFaqItem[] = [
  {
    id: "schedulePresent",
    questionKey: "marketingHome.faq.items.schedulePresent.question",
    answerKey: "marketingHome.faq.items.schedulePresent.answer",
  },
  {
    id: "connectedWorking",
    questionKey: "marketingHome.faq.items.connectedWorking.question",
    answerKey: "marketingHome.faq.items.connectedWorking.answer",
  },
  {
    id: "signIn",
    questionKey: "marketingHome.faq.items.signIn.question",
    answerKey: "marketingHome.faq.items.signIn.answer",
  },
  {
    id: "tenantIsolation",
    questionKey: "marketingHome.faq.items.tenantIsolation.question",
    answerKey: "marketingHome.faq.items.tenantIsolation.answer",
  },
];

export interface MarketingTestimonial {
  id: string;
  quoteKey: TranslationKey;
  nameKey: TranslationKey;
  roleKey: TranslationKey;
  initials: string;
  accentClass: string;
  avatarClass: string;
  featured?: boolean;
}

export const MARKETING_TESTIMONIALS: readonly MarketingTestimonial[] = [
  {
    id: "mona",
    quoteKey: "marketingHome.testimonials.items.mona.quote",
    nameKey: "marketingHome.testimonials.items.mona.name",
    roleKey: "marketingHome.testimonials.items.mona.role",
    initials: "MA",
    accentClass: "border-s-blue-500",
    avatarClass: "bg-blue-600 text-white",
  },
  {
    id: "omar",
    quoteKey: "marketingHome.testimonials.items.omar.quote",
    nameKey: "marketingHome.testimonials.items.omar.name",
    roleKey: "marketingHome.testimonials.items.omar.role",
    initials: "OH",
    accentClass: "border-s-emerald-500",
    avatarClass: "bg-emerald-600 text-white",
    featured: true,
  },
  {
    id: "laila",
    quoteKey: "marketingHome.testimonials.items.laila.quote",
    nameKey: "marketingHome.testimonials.items.laila.name",
    roleKey: "marketingHome.testimonials.items.laila.role",
    initials: "LM",
    accentClass: "border-s-amber-500",
    avatarClass: "bg-amber-500 text-white",
  },
];

export type MarketingLearnMoreCardId = "features" | "security" | "help";

export interface MarketingLearnMoreCard {
  id: MarketingLearnMoreCardId;
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
  actionKey: TranslationKey;
  href: string;
  iconClass: string;
  linkClass: string;
}

export const MARKETING_LEARN_MORE_CARDS: readonly MarketingLearnMoreCard[] = [
  {
    id: "features",
    titleKey: "marketingHome.learnMore.cards.features.title",
    descriptionKey: "marketingHome.learnMore.cards.features.description",
    actionKey: "marketingHome.learnMore.cards.features.action",
    href: MARKETING_PATHS.features,
    iconClass: "bg-blue-50 text-blue-600",
    linkClass: "text-blue-600 hover:text-blue-700",
  },
  {
    id: "security",
    titleKey: "marketingHome.learnMore.cards.security.title",
    descriptionKey: "marketingHome.learnMore.cards.security.description",
    actionKey: "marketingHome.learnMore.cards.security.action",
    href: MARKETING_PATHS.security,
    iconClass: "bg-teal-50 text-teal-600",
    linkClass: "text-teal-700 hover:text-teal-800",
  },
  {
    id: "help",
    titleKey: "marketingHome.learnMore.cards.help.title",
    descriptionKey: "marketingHome.learnMore.cards.help.description",
    actionKey: "marketingHome.learnMore.cards.help.action",
    href: MARKETING_PATHS.help,
    iconClass: "bg-indigo-50 text-indigo-600",
    linkClass: "text-indigo-700 hover:text-indigo-800",
  },
];

export interface MarketingFooterLink {
  labelKey: TranslationKey;
  href: string;
}

export interface MarketingFooterGroup {
  id: string;
  titleKey: TranslationKey;
  links: readonly MarketingFooterLink[];
}

export const MARKETING_FOOTER_GROUPS: readonly MarketingFooterGroup[] = [
  {
    id: "product",
    titleKey: "marketingHome.footer.productTitle",
    links: [
      {
        labelKey: "marketingHome.footer.links.features",
        href: MARKETING_PATHS.features,
      },
      {
        labelKey: "marketingHome.footer.links.pricing",
        href: MARKETING_PATHS.pricing,
      },
      {
        labelKey: "marketingHome.footer.links.drive",
        href: MARKETING_PATHS.drive,
      },
    ],
  },
  {
    id: "company",
    titleKey: "marketingHome.footer.companyTitle",
    links: [
      {
        labelKey: "marketingHome.footer.links.about",
        href: MARKETING_PATHS.about,
      },
      {
        labelKey: "marketingHome.footer.links.contact",
        href: MARKETING_PATHS.contact,
      },
      {
        labelKey: "marketingHome.footer.links.help",
        href: MARKETING_PATHS.help,
      },
    ],
  },
  {
    id: "trust",
    titleKey: "marketingHome.footer.trustTitle",
    links: [
      {
        labelKey: "marketingHome.footer.links.security",
        href: MARKETING_PATHS.security,
      },
      {
        labelKey: "marketingHome.footer.links.accessLinks",
        href: MARKETING_PATHS.access,
      },
      {
        labelKey: "marketingHome.footer.links.roles",
        href: MARKETING_PATHS.security,
      },
    ],
  },
];
