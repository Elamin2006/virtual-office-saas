import { NavLink, Outlet, useNavigate } from "react-router-dom";

import {
  BriefcaseBusiness,
  LayoutDashboard,
  LogOut,
  Settings,
  Users,
  Video,
} from "lucide-react";

import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { PATHS } from "@/app/router/paths";
import { useTranslation } from "@/i18n/use-translation";
import { useAppDispatch, useAppSelector } from "@/stores/hooks";
import { logout } from "@/stores/slices/auth-slice";

const navigationItems = [
  { path: PATHS.dashboard, label: "dashboard", icon: LayoutDashboard },
  { path: PATHS.meetings, label: "meetings", icon: Video },
  { path: PATHS.employees, label: "employees", icon: Users },
  { path: PATHS.workspace, label: "workspace", icon: BriefcaseBusiness },
  { path: PATHS.settings, label: "settings", icon: Settings },
] as const;

export function DashboardLayout() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const user = useAppSelector((state) => state.auth.user);

  function handleLogout() {
    dispatch(logout());
    navigate(PATHS.login, { replace: true });
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground lg:flex-row">
      <aside className="flex w-full flex-col border-b border-border bg-card lg:min-h-screen lg:w-64 lg:border-b-0 lg:border-e">
        <div className="border-b border-border px-6 py-5">
          <span className="text-2xl font-bold tracking-tight">
            {t("brand")}
          </span>
        </div>

        <nav
          aria-label="Main navigation"
          className="flex flex-wrap gap-2 p-3 lg:flex-1 lg:flex-col lg:p-4"
        >
          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end
                className={({ isActive }) =>
                  [
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  ].join(" ")
                }
              >
                <Icon size={18} aria-hidden="true" />
                <span>{t(item.label)}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden border-t border-border p-4 lg:block">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <LogOut size={18} aria-hidden="true" />
            {t("logout")}
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-4 sm:px-6 lg:px-8">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">
              {user?.name ?? t("brand")}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {user?.email}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />

            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium transition-colors hover:bg-muted lg:hidden"
            >
              <LogOut size={16} aria-hidden="true" />
              {t("logout")}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
