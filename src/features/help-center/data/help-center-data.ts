import type { LucideIcon } from "lucide-react";
import {
  Activity,
  CalendarCheck,
  Cloud,
  CreditCard,
  Monitor,
  Star,
} from "lucide-react";

import type { TranslationKey } from "@/i18n/translations";

export type HelpCategoryId =
  | "gettingStarted"
  | "virtualOffice"
  | "attendance"
  | "reports"
  | "recordings"
  | "billing";

export interface HelpCategory {
  id: HelpCategoryId;
  icon: LucideIcon;
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
  countKey: TranslationKey;
  iconClass: string;
}

export interface HelpArticle {
  id: string;
  category: HelpCategoryId;
  titleKey: TranslationKey;
  answerKey: TranslationKey;
}

export const HELP_CATEGORIES: readonly HelpCategory[] = [
  {
    id: "gettingStarted",
    icon: Star,
    titleKey: "helpCenter.categories.gettingStarted.title",
    descriptionKey: "helpCenter.categories.gettingStarted.description",
    countKey: "helpCenter.categories.gettingStarted.count",
    iconClass: "bg-violet-500/10 text-violet-500",
  },
  {
    id: "virtualOffice",
    icon: Monitor,
    titleKey: "helpCenter.categories.virtualOffice.title",
    descriptionKey: "helpCenter.categories.virtualOffice.description",
    countKey: "helpCenter.categories.virtualOffice.count",
    iconClass: "bg-blue-500/10 text-blue-500",
  },
  {
    id: "attendance",
    icon: CalendarCheck,
    titleKey: "helpCenter.categories.attendance.title",
    descriptionKey: "helpCenter.categories.attendance.description",
    countKey: "helpCenter.categories.attendance.count",
    iconClass: "bg-sky-500/10 text-sky-500",
  },
  {
    id: "reports",
    icon: Activity,
    titleKey: "helpCenter.categories.reports.title",
    descriptionKey: "helpCenter.categories.reports.description",
    countKey: "helpCenter.categories.reports.count",
    iconClass: "bg-orange-500/10 text-orange-500",
  },
  {
    id: "recordings",
    icon: Cloud,
    titleKey: "helpCenter.categories.recordings.title",
    descriptionKey: "helpCenter.categories.recordings.description",
    countKey: "helpCenter.categories.recordings.count",
    iconClass: "bg-teal-500/10 text-teal-600",
  },
  {
    id: "billing",
    icon: CreditCard,
    titleKey: "helpCenter.categories.billing.title",
    descriptionKey: "helpCenter.categories.billing.description",
    countKey: "helpCenter.categories.billing.count",
    iconClass: "bg-red-500/10 text-red-500",
  },
];

export const POPULAR_ARTICLES: readonly HelpArticle[] = [
  {
    id: "latenessCalculation",
    category: "attendance",
    titleKey: "helpCenter.articles.latenessCalculation.title",
    answerKey: "helpCenter.articles.latenessCalculation.answer",
  },
  {
    id: "pendingReview",
    category: "attendance",
    titleKey: "helpCenter.articles.pendingReview.title",
    answerKey: "helpCenter.articles.pendingReview.answer",
  },
  {
    id: "googleDrive",
    category: "recordings",
    titleKey: "helpCenter.articles.googleDrive.title",
    answerKey: "helpCenter.articles.googleDrive.answer",
  },
  {
    id: "guestLink",
    category: "virtualOffice",
    titleKey: "helpCenter.articles.guestLink.title",
    answerKey: "helpCenter.articles.guestLink.answer",
  },
  {
    id: "forgotPassword",
    category: "gettingStarted",
    titleKey: "helpCenter.articles.forgotPassword.title",
    answerKey: "helpCenter.articles.forgotPassword.answer",
  },
];
