"use client";

import { Bell, Check, CheckCheck, LogIn, Search } from "lucide-react";
import Link from "next/link";
import {
  Suspense,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { Input } from "@/components/ui/input";
import { ThemeToggleButton } from "@/components/shared/theme-toggle-button";
import {
  DashboardEmptyState,
  DashboardErrorState,
  DashboardListSkeleton,
} from "@/features/dashboard/components/dashboard-state";
import {
  getDashboardTopbarSessionStatus,
  getDashboardTopbarUnreadNotifications,
} from "@/features/dashboard/data/dashboard-topbar-mock";
import { useDashboardContext } from "@/features/dashboard/hooks/use-dashboard-context";
import {
  useMarkNotificationsRead,
  useOrganizationNotifications,
  useScheduledSessions,
} from "@/features/dashboard/hooks/use-dashboard-queries";
import {
  formatClockTime,
  formatShortDate,
  formatStartsIn,
  parseDateValue,
} from "@/features/dashboard/lib/dashboard-formatters";
import {
  getMinutesUntilStart,
  getNextScheduledSession,
  getOwnExpectedSessions,
  getSessionPhase,
  getSessionTitle,
} from "@/features/dashboard/lib/dashboard-sessions";
import { PERMISSIONS, ROLES, type Role } from "@/lib/authorization/permissions";
import { isApiError } from "@/lib/api/errors";
import { PATHS } from "@/lib/paths";
import { cn } from "@/lib/utils";
import { usePermissions } from "@/hooks/use-permissions";
import { useAppSelector } from "@/stores/hooks";

const NOTIFICATIONS_PANEL_ID = "dashboard-notifications-panel";

export type DashboardTopbarVariant = "admin" | "member";

export type DashboardTopbarSessionTone = "upcoming" | "starting";

export interface DashboardTopbarSessionStatus {
  label: string;
  tone: DashboardTopbarSessionTone;
}

export interface DashboardTopbarProps {
  variant?: DashboardTopbarVariant;
  title?: string;
  subtitle?: string;
  sessionStatus?: DashboardTopbarSessionStatus | null;
  unreadNotifications?: number;
  className?: string;
}

const ADMIN_ROLES: ReadonlySet<Role> = new Set([
  ROLES.PLATFORM_SUPER_ADMIN,
  ROLES.ORGANIZATION_ADMIN,
]);

const ROLE_LABELS: Record<Role, string> = {
  [ROLES.PLATFORM_SUPER_ADMIN]: "Admin",
  [ROLES.ORGANIZATION_ADMIN]: "Admin",
  [ROLES.SENIOR_MENTOR]: "Mentor",
  [ROLES.STUDENT_MEMBER]: "Student",
  [ROLES.GUEST]: "Guest",
};

const AVATAR_TONES: Record<Role, string> = {
  [ROLES.PLATFORM_SUPER_ADMIN]:
    "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-200",
  [ROLES.ORGANIZATION_ADMIN]:
    "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-200",
  [ROLES.SENIOR_MENTOR]:
    "bg-teal-100 text-teal-700 dark:bg-teal-500/15 dark:text-teal-200",
  [ROLES.STUDENT_MEMBER]:
    "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-200",
  [ROLES.GUEST]:
    "bg-slate-100 text-slate-600 dark:bg-slate-500/15 dark:text-slate-200",
};

const DEFAULT_AVATAR_TONE = "bg-muted text-muted-foreground";

interface SessionToneStyle {
  container: string;
  dot: string;
}

const SESSION_TONES: Record<DashboardTopbarSessionTone, SessionToneStyle> = {
  upcoming: {
    container:
      "bg-violet-100 text-violet-900 dark:bg-violet-500/15 dark:text-violet-200",
    dot: "bg-violet-600 dark:bg-violet-400",
  },
  starting: {
    container:
      "bg-amber-100 text-amber-900 dark:bg-amber-500/15 dark:text-amber-200",
    dot: "bg-amber-500 dark:bg-amber-400",
  },
};

export function DashboardTopbar({
  variant,
  title,
  subtitle,
  sessionStatus,
  unreadNotifications,
  className,
}: DashboardTopbarProps) {
  const authUser = useAppSelector((state) => state.auth.user);

  const authorizationSession = useAppSelector(
    (state) => state.authorization.session,
  );

  const { hasPermission } = usePermissions();

  const [areNotificationsRead, setAreNotificationsRead] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const notificationsContainerRef = useRef<HTMLDivElement>(null);
  const notificationsButtonRef = useRef<HTMLButtonElement>(null);

  const dashboard = useDashboardContext();
  const isDemoSession = dashboard.isDemoSession;
  const liveOrganizationId = isDemoSession ? null : dashboard.organizationId;
  const activeMembershipId = isDemoSession
    ? null
    : dashboard.activeMembershipId;

  const user = authUser ?? authorizationSession?.user ?? null;
  const role = authorizationSession?.role ?? null;

  const resolvedVariant: DashboardTopbarVariant =
    variant ?? (role && ADMIN_ROLES.has(role) ? "admin" : "member");

  const isAdmin = resolvedVariant === "admin";

  const shouldFetchOwnSessions =
    Boolean(liveOrganizationId) &&
    Boolean(activeMembershipId) &&
    (role === ROLES.SENIOR_MENTOR || role === ROLES.STUDENT_MEMBER);

  const notificationsQuery = useOrganizationNotifications(liveOrganizationId);
  const sessionsQuery = useScheduledSessions(liveOrganizationId, {
    from: shouldFetchOwnSessions ? dashboard.todayDate : "",
    to: shouldFetchOwnSessions ? dashboard.todayDate : "",
    membershipId: activeMembershipId,
  });

  const trimmedName = user?.name?.trim() ?? "";
  const displayName = trimmedName || "Cirvo member";
  const firstName = trimmedName ? trimmedName.split(/\s+/)[0] : "there";
  const roleLabel = role ? ROLE_LABELS[role] : "Member";
  const avatarTone = role ? AVATAR_TONES[role] : DEFAULT_AVATAR_TONE;

  const resolvedTitle = title ?? (isAdmin ? "Dashboard" : "My day");

  const resolvedSubtitle =
    subtitle ??
    (isAdmin ? formatCurrentDate() : `${getGreeting()}, ${firstName}`);

  const nowMs = new Date().getTime();
  const ownExpectedSessions = shouldFetchOwnSessions
    ? getOwnExpectedSessions(
        sessionsQuery.data?.items ?? [],
        activeMembershipId,
      )
    : [];
  const nextSession =
    shouldFetchOwnSessions && sessionsQuery.isSuccess
      ? getNextScheduledSession(ownExpectedSessions, nowMs)
      : null;
  const liveSessionStatus = nextSession
    ? buildLiveTopbarSessionStatus(nextSession, dashboard.timeZone, nowMs)
    : null;

  const resolvedSessionStatus =
    sessionStatus === undefined
      ? isDemoSession
        ? getDashboardTopbarSessionStatus(role)
        : liveSessionStatus
      : sessionStatus;

  const demoUnreadCount = areNotificationsRead
    ? 0
    : getDashboardTopbarUnreadNotifications(role);
  const unreadCount =
    unreadNotifications !== undefined
      ? unreadNotifications
      : isDemoSession
        ? demoUnreadCount
        : (notificationsQuery.data?.unread ?? 0);

  const canEnterOffice = hasPermission(PERMISSIONS.SESSIONS_JOIN);

  useEffect(() => {
    if (!isNotificationsOpen) {
      return;
    }

    function handlePointerDown(event: MouseEvent) {
      const container = notificationsContainerRef.current;

      if (container && !container.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsNotificationsOpen(false);
        notificationsButtonRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isNotificationsOpen]);

  function handleNotificationsToggle() {
    setIsNotificationsOpen((current) => !current);
  }

  return (
    <header className={cn("border-b border-border bg-card", className)}>
      <div className="flex flex-col gap-3 px-4 py-4 sm:px-6 lg:px-8 lg:py-6 xl:flex-row xl:items-center xl:gap-4">
        <div className="flex min-w-0 items-center justify-between gap-4 xl:flex-1">
          <div className="min-w-0">
            <p className="text-heading-20 truncate font-bold tracking-tight text-foreground">
              {resolvedTitle}
            </p>

            <p className="body-xs-regular mt-1 truncate text-muted-foreground">
              {resolvedSubtitle}
            </p>
          </div>

          <TopbarProfile
            name={displayName}
            roleLabel={roleLabel}
            initials={getInitials(displayName)}
            avatarClassName={avatarTone}
            className="xl:hidden"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5 xl:justify-end xl:gap-3">
          {isAdmin ? (
            <Suspense fallback={<TopbarSearchFallback />}>
              <TopbarSearch />
            </Suspense>
          ) : resolvedSessionStatus ? (
            <TopbarSessionPill status={resolvedSessionStatus} />
          ) : null}

          {canEnterOffice && <TopbarEnterOfficeLink />}

          <ThemeToggleButton />

          <div ref={notificationsContainerRef} className="relative">
            <TopbarIconButton
              buttonRef={notificationsButtonRef}
              label={
                unreadCount > 0
                  ? `Notifications, ${unreadCount} unread`
                  : "Notifications"
              }
              expanded={isNotificationsOpen}
              controls={NOTIFICATIONS_PANEL_ID}
              showIndicator={unreadCount > 0}
              onClick={handleNotificationsToggle}
            >
              <Bell aria-hidden="true" className="size-4.5" />
            </TopbarIconButton>

            {isNotificationsOpen ? (
              <div
                id={NOTIFICATIONS_PANEL_ID}
                role="region"
                aria-label="Notifications"
                className="absolute end-0 top-full z-50 mt-2 w-[min(22rem,calc(100vw-2rem))] rounded-2xl border border-border bg-card p-3 shadow-xl"
              >
                <TopbarNotificationsPanel
                  liveOrganizationId={liveOrganizationId}
                  isDemoSession={isDemoSession}
                  unreadCount={unreadCount}
                  timeZone={dashboard.timeZone}
                  onDemoMarkAllRead={() => setAreNotificationsRead(true)}
                />
              </div>
            ) : null}
          </div>

          <TopbarProfile
            name={displayName}
            roleLabel={roleLabel}
            initials={getInitials(displayName)}
            avatarClassName={avatarTone}
            className="hidden xl:flex"
          />
        </div>
      </div>
    </header>
  );
}

interface TopbarSearchProps {
  placeholder?: string;
  className?: string;
}

function TopbarSearch({
  placeholder = "Search members, sessions...",
  className,
}: TopbarSearchProps) {
  const searchInputId = useId();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlQuery = searchParams.get("q") ?? "";

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const isShortcut =
        event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey);

      if (!isShortcut) return;

      event.preventDefault();
      searchInputRef.current?.focus();
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextParams = new URLSearchParams(searchParams.toString());
    const normalizedQuery = searchInputRef.current?.value.trim() ?? "";

    if (normalizedQuery) {
      nextParams.set("q", normalizedQuery);
    } else {
      nextParams.delete("q");
    }

    const queryString = nextParams.toString();

    const nextUrl = queryString ? `${pathname}?${queryString}` : pathname;

    router.replace(nextUrl, { scroll: false });
  }

  return (
    <div
      className={cn("relative w-full sm:w-60 xl:w-72 xl:shrink-0", className)}
    >
      <form key={urlQuery} onSubmit={handleSubmit}>
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 size-4.5 -translate-y-1/2 text-muted-foreground"
        />

        <label htmlFor={searchInputId} className="sr-only">
          Search members and sessions
        </label>

        <Input
          ref={searchInputRef}
          id={searchInputId}
          type="text"
          defaultValue={urlQuery}
          autoComplete="off"
          placeholder={placeholder}
          className="body-sm-regular h-11 rounded-lg border-border bg-background pr-16 pl-9 text-foreground"
        />

        <kbd
          aria-hidden="true"
          className="body-xs-medium pointer-events-none absolute top-1/2 right-2 inline-flex h-6 -translate-y-1/2 items-center rounded-md border border-border bg-muted px-1.5 text-muted-foreground"
        >
          ⌘K
        </kbd>

        <button type="submit" className="sr-only">
          Search
        </button>
      </form>
    </div>
  );
}

function TopbarSearchFallback() {
  return (
    <div className="relative w-full sm:w-60 xl:w-72 xl:shrink-0">
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3 size-4.5 -translate-y-1/2 text-muted-foreground"
      />

      <Input
        type="text"
        disabled
        placeholder="Search members, sessions..."
        className="body-sm-regular h-11 rounded-lg border-border bg-background pr-16 pl-9 text-foreground"
      />

      <kbd
        aria-hidden="true"
        className="body-xs-medium pointer-events-none absolute top-1/2 right-2 inline-flex h-6 -translate-y-1/2 items-center rounded-md border border-border bg-muted px-1.5 text-muted-foreground"
      >
        ⌘K
      </kbd>
    </div>
  );
}

function TopbarSessionPill({ status }: TopbarSessionPillProps) {
  const tone = SESSION_TONES[status.tone];

  return (
    <span
      className={cn(
        "body-sm-medium inline-flex h-10 max-w-full shrink-0 items-center gap-2 rounded-lg px-3.5 whitespace-nowrap",
        tone.container,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("size-1.5 shrink-0 rounded-full", tone.dot)}
      />

      <span className="truncate">{status.label}</span>
    </span>
  );
}

interface TopbarSessionPillProps {
  status: DashboardTopbarSessionStatus;
}

function TopbarEnterOfficeLink() {
  return (
    <Link
      href={`${PATHS.dashboard}/virtual-office`}
      className="button-primary body-md-medium inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg px-4 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <LogIn aria-hidden="true" className="size-5" />
      <span>Enter office</span>
    </Link>
  );
}

interface TopbarNotificationsPanelProps {
  liveOrganizationId: string | null;
  isDemoSession: boolean;
  unreadCount: number;
  timeZone: string | null;
  onDemoMarkAllRead: () => void;
}

function TopbarNotificationsPanel({
  liveOrganizationId,
  isDemoSession,
  unreadCount,
  timeZone,
  onDemoMarkAllRead,
}: TopbarNotificationsPanelProps) {
  const notificationsQuery = useOrganizationNotifications(liveOrganizationId);
  const markNotificationsRead =
    useMarkNotificationsRead(liveOrganizationId);

  if (isDemoSession || !liveOrganizationId) {
    return (
      <div className="p-1">
        <h2 className="body-sm-medium font-semibold text-foreground">
          Notifications
        </h2>

        <p className="body-xs-regular mt-1.5 text-muted-foreground">
          Notifications are not connected in Demo mode.
        </p>

        {unreadCount > 0 ? (
          <button
            type="button"
            onClick={onDemoMarkAllRead}
            className="body-xs-medium mt-3 inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-3 text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <CheckCheck aria-hidden="true" className="size-3.5" />
            Mark all as read
          </button>
        ) : null}
      </div>
    );
  }

  const items = notificationsQuery.data?.items ?? [];
  const unread = notificationsQuery.data?.unread ?? unreadCount;
  const isMarkingAll =
    markNotificationsRead.isPending &&
    !(markNotificationsRead.variables?.ids?.length);
  const actionErrorMessage = markNotificationsRead.isError
    ? getNotificationsErrorMessage(
        markNotificationsRead.error,
        "Could not update notifications. Try again.",
      )
    : null;

  return (
    <div>
      <div className="flex items-center justify-between gap-2 px-1">
        <div className="flex min-w-0 items-center gap-2">
          <h2 className="body-sm-medium font-semibold text-foreground">
            Notifications
          </h2>

          {unread > 0 ? (
            <span className="body-xs-medium inline-flex min-w-5 items-center justify-center rounded-full bg-blue-600 px-1.5 py-0.5 text-white">
              {unread > 99 ? "99+" : unread}
            </span>
          ) : null}
        </div>

        {unread > 0 ? (
          <button
            type="button"
            onClick={() => markNotificationsRead.mutate(undefined)}
            disabled={markNotificationsRead.isPending}
            aria-busy={isMarkingAll}
            className="body-xs-medium inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-2.5 text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-60"
          >
            <CheckCheck aria-hidden="true" className="size-3.5" />
            {isMarkingAll ? "Marking…" : "Mark all read"}
          </button>
        ) : null}
      </div>

      {actionErrorMessage ? (
        <p
          role="alert"
          className="body-xs-regular mt-2 rounded-lg border border-destructive/30 bg-destructive/5 px-2.5 py-2 text-destructive"
        >
          {actionErrorMessage}
        </p>
      ) : null}

      <div className="mt-3">
        {notificationsQuery.isPending ? (
          <DashboardListSkeleton rows={3} />
        ) : notificationsQuery.isError ? (
          <DashboardErrorState
            compact
            title="Could not load notifications"
            message={getNotificationsErrorMessage(
              notificationsQuery.error,
              "Check your connection and try again.",
            )}
            onRetry={() => void notificationsQuery.refetch()}
            isRetrying={notificationsQuery.isFetching}
          />
        ) : items.length === 0 ? (
          <DashboardEmptyState message="No notifications yet." />
        ) : (
          <ul className="max-h-80 space-y-1 overflow-y-auto pe-0.5">
            {items.map((notification) => {
              const isUnread = !notification.read_at;
              const label = formatNotificationType(notification.type);
              const timestamp = formatNotificationTimestamp(
                notification.created_at,
                timeZone,
              );
              const isMarkingThis =
                markNotificationsRead.isPending &&
                Boolean(
                  markNotificationsRead.variables?.ids?.some(
                    (id) => String(id) === String(notification.id),
                  ),
                );

              return (
                <li
                  key={notification.id}
                  className={cn(
                    "flex items-start gap-2.5 rounded-xl px-2.5 py-2.5",
                    isUnread ? "bg-muted/60" : "bg-transparent",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mt-1.5 size-2 shrink-0 rounded-full",
                      isUnread ? "bg-blue-600" : "bg-border",
                    )}
                  />

                  <div className="min-w-0 flex-1">
                    <p className="body-sm-medium text-foreground wrap-break-word">
                      {isUnread ? (
                        <span className="sr-only">Unread: </span>
                      ) : null}
                      {label}
                    </p>

                    {timestamp ? (
                      <p className="body-xs-regular mt-0.5 text-muted-foreground">
                        <time dateTime={notification.created_at}>
                          {timestamp}
                        </time>
                      </p>
                    ) : null}
                  </div>

                  {isUnread ? (
                    <button
                      type="button"
                      onClick={() =>
                        markNotificationsRead.mutate({
                          ids: [notification.id],
                        })
                      }
                      disabled={markNotificationsRead.isPending}
                      aria-label={`Mark ${label} as read`}
                      aria-busy={isMarkingThis}
                      title="Mark as read"
                      className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-60"
                    >
                      <Check aria-hidden="true" className="size-3.5" />
                    </button>
                  ) : null}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

function formatNotificationType(type: string): string {
  const normalized = type.replace(/[._-]+/g, " ").trim();

  if (normalized.length === 0) {
    return "Notification";
  }

  return `${normalized.charAt(0).toUpperCase()}${normalized.slice(1)}`;
}

function formatNotificationTimestamp(
  value: string,
  timeZone: string | null,
): string {
  const date = parseDateValue(value);

  if (!date) {
    return "";
  }

  return `${formatShortDate(date, timeZone)} · ${formatClockTime(date, timeZone)}`;
}

function getNotificationsErrorMessage(
  error: unknown,
  fallback: string,
): string {
  if (isApiError(error)) {
    if (error.status === 401) {
      return "Your session has expired. Sign in again to load notifications.";
    }

    if (error.status === 403) {
      return "You do not have permission to view these notifications.";
    }

    if (error.status === 404) {
      return "This organization could not be found.";
    }

    if (error.status === 422) {
      return "The notification selection could not be processed.";
    }

    if (error.status === 429) {
      return "Too many requests. Wait a moment and try again.";
    }

    if (error.message.trim().length > 0) {
      return error.message;
    }
  }

  return fallback;
}

interface TopbarIconButtonProps {
  label: string;
  title?: string;
  pressed?: boolean;
  expanded?: boolean;
  controls?: string;
  buttonRef?: RefObject<HTMLButtonElement | null>;
  showIndicator?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children: ReactNode;
}

function TopbarIconButton({
  label,
  title,
  pressed,
  expanded,
  controls,
  buttonRef,
  showIndicator = false,
  disabled = false,
  onClick,
  children,
}: TopbarIconButtonProps) {
  return (
    <button
      ref={buttonRef}
      type="button"
      aria-label={label}
      title={title}
      aria-pressed={pressed}
      aria-expanded={expanded}
      aria-controls={controls}
      aria-busy={disabled}
      disabled={disabled}
      onClick={onClick}
      className="relative inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-60"
    >
      {children}

      {showIndicator && (
        <span
          aria-hidden="true"
          className="absolute top-2 right-2 size-2 rounded-full bg-destructive ring-2 ring-card"
        />
      )}
    </button>
  );
}

interface TopbarProfileProps {
  name: string;
  roleLabel: string;
  initials: string;
  avatarClassName: string;
  className?: string;
}

function TopbarProfile({
  name,
  roleLabel,
  initials,
  avatarClassName,
  className,
}: TopbarProfileProps) {
  return (
    <div className={cn("flex min-w-0 items-center gap-2.5", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "body-xs-medium flex size-10 shrink-0 items-center justify-center rounded-full",
          avatarClassName,
        )}
      >
        {initials}
      </span>

      <div className="min-w-0">
        <p className="body-sm-medium max-w-36 truncate text-foreground">
          {name}
        </p>

        <p className="body-xs-regular truncate text-muted-foreground">
          {roleLabel}
        </p>
      </div>
    </div>
  );
}

function getInitials(name: string): string {
  const nameParts = name.trim().split(/\s+/).filter(Boolean);

  if (nameParts.length === 0) {
    return "CU";
  }

  if (nameParts.length === 1) {
    return nameParts[0].slice(0, 2).toUpperCase();
  }

  const firstInitial = nameParts[0].charAt(0);
  const lastInitial = nameParts[nameParts.length - 1].charAt(0);

  return `${firstInitial}${lastInitial}`.toUpperCase();
}

function getGreeting(): string {
  const hour = new Date().getHours();

  if (hour < 12) {
    return "Good morning";
  }

  if (hour < 18) {
    return "Good afternoon";
  }

  return "Good evening";
}

function formatCurrentDate(): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date());
}

function buildLiveTopbarSessionStatus(
  session: Parameters<typeof getSessionPhase>[0],
  timeZone: string | null,
  nowMs: number,
): DashboardTopbarSessionStatus {
  const phase = getSessionPhase(session, nowMs);
  const title = getSessionTitle(session);

  if (phase === "ongoing") {
    const endDate = parseDateValue(session.ends_at);
    const endLabel = endDate ? formatClockTime(endDate, session.timezone ?? timeZone) : null;

    return {
      label: endLabel
        ? `Session in progress · until ${endLabel}`
        : "Session in progress",
      tone: "starting",
    };
  }

  const minutesUntilStart = getMinutesUntilStart(session, nowMs) ?? 0;

  if (minutesUntilStart <= 30) {
    return {
      label:
        minutesUntilStart < 1
          ? "Session starting now"
          : `Session starts ${formatStartsIn(minutesUntilStart)}`,
      tone: "starting",
    };
  }

  const startDate = parseDateValue(session.starts_at);
  const startLabel = startDate
    ? formatClockTime(startDate, session.timezone ?? timeZone)
    : null;

  return {
    label: startLabel ? `${title} · ${startLabel}` : "Upcoming session",
    tone: "upcoming",
  };
}
