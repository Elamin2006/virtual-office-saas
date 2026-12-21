import type { TranslationKey } from "@/i18n/translations";

export type SecurityIconName =
  | "isolation"
  | "permissions"
  | "audit"
  | "drive"
  | "phone"
  | "retention";

export interface SecurityFeature {
  id: string;
  icon: SecurityIconName;
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
  tone: "violet" | "blue" | "green" | "orange" | "red";
}

export const SECURITY_FEATURES: readonly SecurityFeature[] = [
  {
    id: "organization-isolation",
    icon: "isolation",
    titleKey: "marketingSecurity.features.organizationIsolation.title",
    descriptionKey:
      "marketingSecurity.features.organizationIsolation.description",
    tone: "violet",
  },
  {
    id: "server-permissions",
    icon: "permissions",
    titleKey: "marketingSecurity.features.serverPermissions.title",
    descriptionKey: "marketingSecurity.features.serverPermissions.description",
    tone: "blue",
  },
  {
    id: "audit-log",
    icon: "audit",
    titleKey: "marketingSecurity.features.auditLog.title",
    descriptionKey: "marketingSecurity.features.auditLog.description",
    tone: "violet",
  },
  {
    id: "drive-recordings",
    icon: "drive",
    titleKey: "marketingSecurity.features.driveRecordings.title",
    descriptionKey: "marketingSecurity.features.driveRecordings.description",
    tone: "green",
  },
  {
    id: "phone-sign-in",
    icon: "phone",
    titleKey: "marketingSecurity.features.phoneSignIn.title",
    descriptionKey: "marketingSecurity.features.phoneSignIn.description",
    tone: "orange",
  },
  {
    id: "retention-policies",
    icon: "retention",
    titleKey: "marketingSecurity.features.retentionPolicies.title",
    descriptionKey: "marketingSecurity.features.retentionPolicies.description",
    tone: "red",
  },
];

export const SECURITY_PROTECTION_COLUMNS = [
  {
    id: "data-protection",
    itemKeys: [
      "marketingSecurity.protection.data.encryption",
      "marketingSecurity.protection.data.passwordHash",
      "marketingSecurity.protection.data.sessionRevocation",
    ],
  },
  {
    id: "account-protection",
    itemKeys: [
      "marketingSecurity.protection.account.signInErrors",
      "marketingSecurity.protection.account.attemptLimits",
      "marketingSecurity.protection.account.staffAccess",
    ],
  },
] as const satisfies readonly {
  id: string;
  itemKeys: readonly TranslationKey[];
}[];
