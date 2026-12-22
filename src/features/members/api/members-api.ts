import type {
  AuthAvatar,
  AuthOrganization,
  AuthTeam,
  DataResponse,
  MembershipStatus,
  OrgRole,
} from "@/features/auth/types/auth";
import { apiRequest } from "@/lib/api/client";

export const MEMBER_ROLES: readonly OrgRole[] = [
  "admin",
  "mentor",
  "student",
];

export const MEMBER_STATUSES: readonly MembershipStatus[] = [
  "invited",
  "active",
  "suspended",
  "deactivated",
];

export const MEMBER_UPDATABLE_STATUSES = [
  "active",
  "suspended",
  "deactivated",
] as const;

export type MemberUpdatableStatus =
  (typeof MEMBER_UPDATABLE_STATUSES)[number];

export interface MemberUser {
  id: string;
  name: string;
  phone: string;
  avatar?: AuthAvatar | null;
}

export interface MemberRecord {
  id: string;
  role: OrgRole;
  status: MembershipStatus;
  user?: MemberUser | null;
  teams?: AuthTeam[] | null;
  mentors?: string | null;
  last_seen_at?: string | null;
  sessions_revoked_at?: string | null;
  organization?: AuthOrganization | null;
  created_at?: string | null;
}

interface ApiPaginationMeta {
  current_page?: number;
  from?: number | null;
  last_page?: number;
  per_page?: number;
  to?: number | null;
  total?: number;
}

interface ApiPaginationLinks {
  first?: string | null;
  last?: string | null;
  prev?: string | null;
  next?: string | null;
}

interface PaginatedResponse<T> {
  data: T[];
  links?: ApiPaginationLinks | null;
  meta?: ApiPaginationMeta | null;
}

export interface MembersPaginationMeta {
  currentPage: number;
  lastPage: number;
  perPage: number | null;
  total: number;
  from: number | null;
  to: number | null;
}

export interface MembersListResult {
  items: MemberRecord[];
  meta: MembersPaginationMeta;
  links: ApiPaginationLinks;
}

export interface MembersListQuery {
  role?: OrgRole | null;
  status?: MembershipStatus | null;
  search?: string | null;
  teamId?: string | null;
  page?: number;
}

export interface CreateMemberPayload {
  name: string;
  phone: string;
  country?: string;
  role: OrgRole;
}

export interface UpdateMemberPayload {
  role?: OrgRole;
  status?: MemberUpdatableStatus;
  reason?: string | null;
}

export function isOrgRole(value: unknown): value is OrgRole {
  return (
    typeof value === "string" &&
    (MEMBER_ROLES as readonly string[]).includes(value)
  );
}

export function isMembershipStatus(value: unknown): value is MembershipStatus {
  return (
    typeof value === "string" &&
    (MEMBER_STATUSES as readonly string[]).includes(value)
  );
}

export function isMemberUpdatableStatus(
  value: unknown,
): value is MemberUpdatableStatus {
  return (
    typeof value === "string" &&
    (MEMBER_UPDATABLE_STATUSES as readonly string[]).includes(value)
  );
}

function getOrganizationBasePath(organizationId: string): string {
  return `/orgs/${encodeURIComponent(organizationId)}`;
}

function getMemberPath(organizationId: string, membershipId: string): string {
  return `${getOrganizationBasePath(organizationId)}/members/${encodeURIComponent(
    membershipId,
  )}`;
}

function buildQueryString(
  params: Readonly<Record<string, string | undefined>>,
): string {
  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (typeof value === "string" && value.length > 0) {
      searchParams.set(key, value);
    }
  }

  const queryString = searchParams.toString();

  return queryString.length > 0 ? `?${queryString}` : "";
}

function normalizePositiveInteger(value: unknown, fallback: number): number {
  return typeof value === "number" &&
    Number.isFinite(value) &&
    value > 0
    ? Math.floor(value)
    : fallback;
}

function toPositiveInteger(value: number | undefined, fallback: number): number {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 1) {
    return fallback;
  }

  return Math.floor(value);
}

export async function getMembers(
  organizationId: string,
  query: MembersListQuery = {},
): Promise<MembersListResult> {
  const page = toPositiveInteger(query.page, 1);
  const search = query.search?.trim();
  const queryString = buildQueryString({
    role: query.role ?? undefined,
    status: query.status ?? undefined,
    search: search && search.length > 0 ? search : undefined,
    team_id: query.teamId ?? undefined,
    // Laravel paginators use the standard `page` query parameter. The
    // documented response exposes pagination metadata and links.
    page: page > 1 ? String(page) : undefined,
  });

  const response = await apiRequest<PaginatedResponse<MemberRecord>>(
    `${getOrganizationBasePath(organizationId)}/members${queryString}`,
  );

  const items = Array.isArray(response.data) ? response.data : [];
  const meta = response.meta ?? {};
  const currentPage = normalizePositiveInteger(meta.current_page, page);
  const lastPage = Math.max(
    1,
    normalizePositiveInteger(meta.last_page, currentPage),
  );
  const total =
    typeof meta.total === "number" && Number.isFinite(meta.total)
      ? Math.max(0, meta.total)
      : items.length;
  const perPage =
    typeof meta.per_page === "number" && Number.isFinite(meta.per_page)
      ? Math.max(1, meta.per_page)
      : null;
  const from =
    typeof meta.from === "number" && Number.isFinite(meta.from)
      ? meta.from
      : null;
  const to =
    typeof meta.to === "number" && Number.isFinite(meta.to) ? meta.to : null;

  return {
    items,
    meta: {
      currentPage,
      lastPage,
      perPage,
      total,
      from,
      to,
    },
    links: {
      first: response.links?.first ?? null,
      last: response.links?.last ?? null,
      prev: response.links?.prev ?? null,
      next: response.links?.next ?? null,
    },
  };
}

export async function getMember(
  organizationId: string,
  membershipId: string,
): Promise<MemberRecord> {
  const response = await apiRequest<DataResponse<MemberRecord>>(
    getMemberPath(organizationId, membershipId),
  );

  return response.data;
}

export async function createMember(
  organizationId: string,
  payload: CreateMemberPayload,
): Promise<MemberRecord> {
  const country = payload.country?.trim();
  const body: Record<string, string> = {
    name: payload.name.trim(),
    phone: payload.phone.trim(),
    role: payload.role,
  };

  if (country && country.length > 0) {
    body.country = country;
  }

  const response = await apiRequest<DataResponse<MemberRecord>>(
    `${getOrganizationBasePath(organizationId)}/members`,
    {
      method: "POST",
      body,
    },
  );

  return response.data;
}

export async function updateMember(
  organizationId: string,
  membershipId: string,
  payload: UpdateMemberPayload,
): Promise<MemberRecord> {
  const body: Record<string, string> = {};

  if (payload.role) {
    body.role = payload.role;
  }

  if (payload.status) {
    body.status = payload.status;
  }

  const reason = payload.reason?.trim();

  if (reason && reason.length > 0) {
    body.reason = reason;
  }

  const response = await apiRequest<DataResponse<MemberRecord>>(
    getMemberPath(organizationId, membershipId),
    {
      method: "PUT",
      body,
    },
  );

  return response.data;
}

export async function revokeMemberSessions(
  organizationId: string,
  membershipId: string,
  reason?: string | null,
): Promise<MemberRecord> {
  const trimmedReason = reason?.trim();
  const response = await apiRequest<DataResponse<MemberRecord>>(
    `${getMemberPath(organizationId, membershipId)}/revoke-sessions`,
    {
      method: "POST",
      body: {
        reason: trimmedReason && trimmedReason.length > 0 ? trimmedReason : null,
      },
    },
  );

  return response.data;
}
