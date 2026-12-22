import {
  BadgePercent,
  BookOpen,
  CalendarDays,
  ChartLine,
  CircleCheck,
  DoorClosed,
  House,
  ListChecks,
  Map,
  MessagesSquare,
  MonitorSmartphone,
  Settings,
  ShieldPlus,
  SquarePen,
  UserRound,
  Users,
  UsersRound,
  Video,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import { usePathname } from "next/navigation";

import {
  PERMISSIONS,
  ROLES,
  type Permission,
} from "@/lib/authorization/permissions";

import { usePermissions } from "@/hooks/use-permissions";

import {
  getDashboardSidebarBadgeCount,
  getDashboardSidebarRoleLabel,
  getDashboardSidebarVariant,
  type DashboardSidebarBadgeKey,
  type DashboardSidebarVariant,
} from "@/features/dashboard/data/dashboard-sidebar-mock";
import { useDashboardContext } from "@/features/dashboard/hooks/use-dashboard-context";
import { useOrganizationConversations } from "@/features/dashboard/hooks/use-dashboard-queries";

export interface DashboardSidebarNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badgeKey?: DashboardSidebarBadgeKey;
  permission?: Permission;
  end?: boolean;
}

export interface DashboardSidebarNavSection {
  id: string;
  label?: string;
  items: DashboardSidebarNavItem[];
}

const SIDEBAR_NAVIGATION: Record<
  DashboardSidebarVariant,
  DashboardSidebarNavSection[]
> = {
  admin: [
    {
      id: "primary",
      items: [
        {
          label: "Overview",
          href: "/dashboard",
          icon: House,
          permission: PERMISSIONS.DASHBOARD_VIEW,
          end: true,
        },
        {
          label: "Virtual office",
          href: "/dashboard/virtual-office",
          icon: BookOpen,
          permission: PERMISSIONS.SESSIONS_JOIN,
        },
        {
          label: "Message",
          href: "/dashboard/messages",
          icon: MessagesSquare,
          permission: PERMISSIONS.SESSIONS_COMMUNICATE,
          badgeKey: "messages",
        },
      ],
    },
    {
      id: "attendance",
      label: "Attendance",
      items: [
        {
          label: "Today's attendance",
          href: "/dashboard/attendance",
          icon: ListChecks,
          permission: PERMISSIONS.ATTENDANCE_VIEW_OWN,
          badgeKey: "todaysAttendance",
        },
        {
          label: "Schedules",
          href: "/dashboard/schedules",
          icon: CalendarDays,
          permission: PERMISSIONS.SCHEDULES_VIEW_OWN,
        },
        {
          label: "Reports",
          href: "/dashboard/reports",
          icon: ChartLine,
          permission: PERMISSIONS.REPORTS_VIEW,
        },
      ],
    },
    {
      id: "workspace",
      label: "Workspace",
      items: [
        {
          label: "Members",
          href: "/dashboard/members",
          icon: Users,
          permission: PERMISSIONS.MEMBERS_VIEW,
        },
        {
          label: "Student",
          href: "/dashboard/students",
          icon: UsersRound,
          permission: PERMISSIONS.MEMBERS_VIEW,
        },
        {
          label: "Workspaces",
          href: "/dashboard/workspaces",
          icon: Map,
          permission: PERMISSIONS.WORKSPACES_VIEW,
        },
        {
          label: "Rooms",
          href: "/dashboard/rooms",
          icon: DoorClosed,
          permission: PERMISSIONS.ROOMS_JOIN,
        },
        {
          label: "Recording",
          href: "/dashboard/recordings",
          icon: Video,
          permission: PERMISSIONS.SESSIONS_JOIN,
        },
        {
          label: "Access Link",
          href: "/dashboard/access-links",
          icon: SquarePen,
          permission: PERMISSIONS.LINKS_MANAGE,
        },
      ],
    },
    {
      id: "organization",
      label: "Organization",
      items: [
        {
          label: "Audit log",
          href: "/dashboard/audit-log",
          icon: ShieldPlus,
          permission: PERMISSIONS.ATTENDANCE_VIEW_ORGANIZATION,
        },
        {
          label: "Plan & Billing",
          href: "/dashboard/plan-billing",
          icon: BadgePercent,
          permission: PERMISSIONS.BILLING_VIEW,
        },
        {
          label: "Preferences",
          href: "/dashboard/preferences",
          icon: Settings,
          permission: PERMISSIONS.DASHBOARD_VIEW,
        },
        {
          label: "Profile & organization",
          href: "/dashboard/profile",
          icon: UserRound,
          permission: PERMISSIONS.DASHBOARD_VIEW,
        },
        {
          label: "Active sessions",
          href: "/dashboard/account-sessions",
          icon: MonitorSmartphone,
          permission: PERMISSIONS.DASHBOARD_VIEW,
        },
      ],
    },
  ],

  mentor: [
    {
      id: "primary",
      items: [
        {
          label: "Home",
          href: "/dashboard",
          icon: House,
          permission: PERMISSIONS.DASHBOARD_VIEW,
          end: true,
        },
        {
          label: "Virtual office",
          href: "/dashboard/virtual-office",
          icon: BookOpen,
          permission: PERMISSIONS.SESSIONS_JOIN,
        },
        {
          label: "Message",
          href: "/dashboard/messages",
          icon: MessagesSquare,
          permission: PERMISSIONS.SESSIONS_COMMUNICATE,
          badgeKey: "messages",
        },
      ],
    },
    {
      id: "my-work",
      label: "My work",
      items: [
        {
          label: "My sessions",
          href: "/dashboard/sessions",
          icon: CalendarDays,
          permission: PERMISSIONS.SESSIONS_JOIN,
        },
        {
          label: "Student attendance",
          href: "/dashboard/student-attendance",
          icon: ListChecks,
          permission: PERMISSIONS.ATTENDANCE_VIEW_OWN,
          badgeKey: "studentAttendance",
        },
        {
          label: "Students",
          href: "/dashboard/students",
          icon: UsersRound,
          permission: PERMISSIONS.ATTENDANCE_VIEW_STUDENTS,
        },
        {
          label: "Recording",
          href: "/dashboard/recordings",
          icon: Video,
          permission: PERMISSIONS.SESSIONS_JOIN,
        },
      ],
    },
    {
      id: "my-account",
      label: "My account",
      items: [
        {
          label: "My attendance",
          href: "/dashboard/attendance",
          icon: CircleCheck,
          permission: PERMISSIONS.ATTENDANCE_VIEW_OWN,
        },
        {
          label: "Preferences",
          href: "/dashboard/preferences",
          icon: Settings,
          permission: PERMISSIONS.DASHBOARD_VIEW,
        },
        {
          label: "Profile & organization",
          href: "/dashboard/profile",
          icon: UserRound,
          permission: PERMISSIONS.DASHBOARD_VIEW,
        },
        {
          label: "Active sessions",
          href: "/dashboard/account-sessions",
          icon: MonitorSmartphone,
          permission: PERMISSIONS.DASHBOARD_VIEW,
        },
      ],
    },
  ],

  student: [
    {
      id: "primary",
      items: [
        {
          label: "Overview",
          href: "/dashboard",
          icon: House,
          permission: PERMISSIONS.DASHBOARD_VIEW,
          end: true,
        },
        {
          label: "Office",
          href: "/dashboard/virtual-office",
          icon: BookOpen,
          permission: PERMISSIONS.SESSIONS_JOIN,
        },
        {
          label: "Message",
          href: "/dashboard/messages",
          icon: MessagesSquare,
          permission: PERMISSIONS.SESSIONS_COMMUNICATE,
          badgeKey: "messages",
        },
      ],
    },
    {
      id: "my-studies",
      label: "My studies",
      items: [
        {
          label: "My schedules",
          href: "/dashboard/schedules",
          icon: CalendarDays,
          permission: PERMISSIONS.SCHEDULES_VIEW_OWN,
        },
        {
          label: "My attendance",
          href: "/dashboard/attendance",
          icon: ListChecks,
          permission: PERMISSIONS.ATTENDANCE_VIEW_OWN,
        },
        {
          label: "Recording",
          href: "/dashboard/recordings",
          icon: Video,
          permission: PERMISSIONS.SESSIONS_JOIN,
        },
      ],
    },
    {
      id: "my-account",
      label: "My account",
      items: [
        {
          label: "Preferences",
          href: "/dashboard/preferences",
          icon: Settings,
          permission: PERMISSIONS.DASHBOARD_VIEW,
        },
        {
          label: "Profile & organization",
          href: "/dashboard/profile",
          icon: UserRound,
          permission: PERMISSIONS.DASHBOARD_VIEW,
        },
        {
          label: "Active sessions",
          href: "/dashboard/account-sessions",
          icon: MonitorSmartphone,
          permission: PERMISSIONS.DASHBOARD_VIEW,
        },
      ],
    },
  ],

  guest: [
    {
      id: "primary",
      items: [
        {
          label: "Overview",
          href: "/dashboard",
          icon: House,
          permission: PERMISSIONS.DASHBOARD_VIEW,
          end: true,
        },
        {
          label: "Guest space",
          href: "/dashboard/guest-space",
          icon: DoorClosed,
          permission: PERMISSIONS.GUEST_SPACE_JOIN,
        },
      ],
    },
    {
      id: "my-account",
      label: "My account",
      items: [
        {
          label: "Preferences",
          href: "/dashboard/preferences",
          icon: Settings,
          permission: PERMISSIONS.DASHBOARD_VIEW,
        },
        {
          label: "Profile & organization",
          href: "/dashboard/profile",
          icon: UserRound,
          permission: PERMISSIONS.DASHBOARD_VIEW,
        },
        {
          label: "Active sessions",
          href: "/dashboard/account-sessions",
          icon: MonitorSmartphone,
          permission: PERMISSIONS.DASHBOARD_VIEW,
        },
      ],
    },
  ],
};

export function isDashboardNavItemActive(
  pathname: string,
  item: DashboardSidebarNavItem,
): boolean {
  if (item.end) {
    return pathname === item.href;
  }

  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

export function useDashboardNavigation() {
  const pathname = usePathname();

  const { role, hasPermission } = usePermissions();

  const dashboard = useDashboardContext();
  const liveOrganizationId = dashboard.isDemoSession
    ? null
    : dashboard.organizationId;
  const conversationsQuery = useOrganizationConversations(liveOrganizationId);

  const liveUnreadMessages = (conversationsQuery.data ?? []).reduce(
    (total, conversation) => {
      const unread = conversation.unread_count;

      return Number.isFinite(unread) ? total + Math.max(0, unread) : total;
    },
    0,
  );

  const variant = getDashboardSidebarVariant(role);

  const roleLabel = getDashboardSidebarRoleLabel(role);

  const isPlatformSuperAdmin = role === ROLES.PLATFORM_SUPER_ADMIN;

  const visibleSections = SIDEBAR_NAVIGATION[variant]
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => {
        if (!item.permission || isPlatformSuperAdmin) {
          return true;
        }

        return hasPermission(item.permission);
      }),
    }))
    .filter((section) => section.items.length > 0);

  return {
    pathname,
    variant,
    roleLabel,
    visibleSections,
    isActive: (item: DashboardSidebarNavItem) =>
      isDashboardNavItemActive(pathname, item),
    getBadgeCount: (badgeKey: DashboardSidebarBadgeKey) => {
      if (dashboard.isDemoSession) {
        return getDashboardSidebarBadgeCount(variant, badgeKey);
      }

      if (!liveOrganizationId) {
        return 0;
      }

      if (badgeKey === "messages") {
        return liveUnreadMessages;
      }

      // Attendance badge counts are not backed by a documented dashboard
      // summary contract, so real sessions never show static demo counts.
      return 0;
    },
  };
}
