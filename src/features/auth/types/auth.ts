import type { CountryCode } from "@/features/auth/lib/phone";

export type OrgRole = "admin" | "mentor" | "student";

export type MembershipStatus =
  | "invited"
  | "active"
  | "suspended"
  | "deactivated";

export type OrganizationStatus =
  | "active"
  | "suspended"
  | "pending"
  | "rejected";

export type StudentCountRange = "1-20" | "21-50" | "51-200" | "201+";

export interface AuthAvatar {
  color: string;
  face: string | null;
  skin: string;
  hair: string;
  hair_color: string;
}

export interface AuthOrganizationRules {
  idle_tracking?: boolean;
  breaks_allowed?: boolean;
  mentor_lateness_alerts?: boolean;
  recording_consent_notice?: boolean;
  two_factor_required?: boolean;
}

export interface AuthOrganizationContact {
  name?: string | null;
  phone?: string | null;
}

export interface AuthOrganization {
  id: string;
  name: string;
  slug: string;
  timezone: string;
  status: OrganizationStatus;
  min_attendance_percent?: number | null;
  rules?: AuthOrganizationRules | null;
  settings?: Record<string, unknown>;
  ai_transcripts_available?: boolean;
  created_at?: string | null;
  student_count?: number | string | null;
  rejection_reason?: string | null;
  contact?: AuthOrganizationContact | null;
}

export interface AuthTeam {
  id: string;
  name: string;
}

export interface AuthMembershipUser {
  id: string;
  name: string;
  phone: string;
  avatar: AuthAvatar;
}

export interface AuthMembership {
  id: string;
  role: OrgRole;
  status: MembershipStatus;
  user?: AuthMembershipUser;
  teams?: AuthTeam[];
  mentors?: string | null;
  last_seen_at?: string | null;
  sessions_revoked_at: string | null;
  organization: AuthOrganization;
  created_at: string;
}

export interface AuthSupportAccessGrant {
  id: string;
  expires_at: string;
  organization: AuthOrganization;
}

export interface AuthUser {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  is_platform_admin: boolean;
  two_factor_enabled: boolean;
  two_factor_required: boolean;
  avatar: AuthAvatar;
  memberships: AuthMembership[];
  support_access: AuthSupportAccessGrant[];
}

export interface AuthSession {
  id: string;
  ip_address: string | null;
  user_agent: string | null;
  last_active_at: string | null;
  current: boolean;
}

export interface LoginPayload {
  phone: string;
  password: string;
  country?: string;
}

export type LoginResult =
  | { status: "authenticated"; user: AuthUser }
  | { status: "two_factor_required"; message: string };

export interface PasswordResetCodePayload {
  phone: string;
  country: CountryCode;
}

export interface ResetPasswordPayload {
  code: string;
  password: string;
  password_confirmation: string;
  phone: string;
  country: CountryCode;
}

export interface RegisterCompanyPayload {
  company_name: string;
  name: string;
  phone: string;
  country?: string;
  password: string;
  password_confirmation: string;
  student_count: StudentCountRange;
  timezone?: string;
  terms?: boolean;
}

export interface MessageResponse {
  message: string;
}

export interface DataResponse<T> {
  data: T;
}
