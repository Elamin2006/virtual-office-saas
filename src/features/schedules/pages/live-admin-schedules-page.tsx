"use client";

import { useQueryClient } from "@tanstack/react-query";
import { CircleCheck, Plus } from "lucide-react";
import { useEffect, useState } from "react";

import { SchedulePageHeader } from "@/components/shared/schedule-page-header";
import { authQueryKeys } from "@/features/auth/hooks/use-auth-session";
import { DashboardErrorState } from "@/features/dashboard/components/dashboard-state";
import { useTeams } from "@/features/dashboard/hooks/use-dashboard-queries";
import { getMemberName } from "@/features/members/lib/member-display";
import type {
  CreateSchedulePayload,
  ScheduleRecord,
  UpdateSchedulePayload,
} from "@/features/schedules/api/schedules-api";
import { LiveSchedulesSkeleton } from "@/features/schedules/components/live-schedules-skeleton";
import { ScheduleCard } from "@/features/schedules/components/schedule-card";
import { ScheduleDeleteDialog } from "@/features/schedules/components/schedule-delete-dialog";
import { ScheduleExceptionsSection } from "@/features/schedules/components/schedule-exceptions-section";
import { ScheduleFormDialog } from "@/features/schedules/components/schedule-form-dialog";
import {
  SchedulesFilters,
  type ScheduleFilterOption,
} from "@/features/schedules/components/schedules-filters";
import { SchedulesErrorState } from "@/features/schedules/components/schedules-error-state";
import { SchedulesPagination } from "@/features/schedules/components/schedules-pagination";
import {
  useCreateSchedule,
  useDeleteSchedule,
  useScheduleMemberOptions,
  useSchedules,
  useUpdateSchedule,
} from "@/features/schedules/hooks/use-schedules";
import {
  formatScheduleTimeZoneLabel,
  getScheduleTarget,
  getSchedulesActionErrorMessage,
  getSchedulesLoadErrorMessage,
} from "@/features/schedules/lib/schedule-display";
import { isApiError } from "@/lib/api/errors";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

type AdminSchedulesTab = "schedules" | "exceptions";

type ScheduleDialogState =
  | { mode: "create" }
  | { mode: "edit"; schedule: ScheduleRecord }
  | null;

interface LiveAdminSchedulesPageProps {
  organizationId: string;
  organizationName: string;
  timeZone: string | null;
  todayDate: string;
  canManage: boolean;
}

export function LiveAdminSchedulesPage({
  organizationId,
  organizationName,
  timeZone,
  todayDate,
  canManage,
}: LiveAdminSchedulesPageProps) {
  const queryClient = useQueryClient();

  const [activeTab, setActiveTab] = useState<AdminSchedulesTab>("schedules");
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [membershipId, setMembershipId] = useState<string | null>(null);
  const [teamId, setTeamId] = useState<string | null>(null);
  const [scheduleDialog, setScheduleDialog] =
    useState<ScheduleDialogState>(null);
  const [deleteTarget, setDeleteTarget] = useState<ScheduleRecord | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 300);

    return () => window.clearTimeout(timer);
  }, [searchInput]);

  const schedulesQuery = useSchedules(organizationId, {
    membershipId,
    teamId,
    search,
    page,
  });

  const memberOptionsQuery = useScheduleMemberOptions(organizationId, true);
  const teamsQuery = useTeams(organizationId);

  const createScheduleMutation = useCreateSchedule(organizationId);
  const updateScheduleMutation = useUpdateSchedule(organizationId);
  const deleteScheduleMutation = useDeleteSchedule(organizationId);

  const unauthorizedError = [
    schedulesQuery.error,
    memberOptionsQuery.error,
    teamsQuery.error,
    createScheduleMutation.error,
    updateScheduleMutation.error,
    deleteScheduleMutation.error,
  ].find((error) => isApiError(error) && error.status === 401);

  useEffect(() => {
    if (!unauthorizedError) {
      return;
    }

    void queryClient.invalidateQueries({ queryKey: authQueryKeys.me });
  }, [queryClient, unauthorizedError]);

  const items = schedulesQuery.data?.items ?? [];
  const meta = schedulesQuery.data?.meta ?? null;

  const members: ScheduleFilterOption[] = (memberOptionsQuery.data ?? []).map(
    (member) => ({ id: member.id, label: getMemberName(member) }),
  );
  const teams: ScheduleFilterOption[] = (teamsQuery.data?.items ?? []).map(
    (team) => ({
      id: team.id,
      label: team.name.trim().length > 0 ? team.name.trim() : "Untitled team",
    }),
  );

  const hasActiveFilters =
    search.length > 0 || membershipId !== null || teamId !== null;
  const timeZoneLabel = formatScheduleTimeZoneLabel(null, timeZone);

  function clearFeedback() {
    setSuccessMessage(null);
  }

  function handleSearchChange(value: string) {
    clearFeedback();
    setSearchInput(value);
  }

  function handleMembershipChange(value: string | null) {
    clearFeedback();
    setMembershipId(value);
    setPage(1);
  }

  function handleTeamChange(value: string | null) {
    clearFeedback();
    setTeamId(value);
    setPage(1);
  }

  function handleResetFilters() {
    clearFeedback();
    setSearchInput("");
    setSearch("");
    setMembershipId(null);
    setTeamId(null);
    setPage(1);
  }

  function openCreateDialog() {
    if (!canManage) {
      return;
    }

    clearFeedback();
    setScheduleDialog({ mode: "create" });
  }

  function openEditDialog(schedule: ScheduleRecord) {
    if (!canManage) {
      return;
    }

    clearFeedback();
    setScheduleDialog({ mode: "edit", schedule });
  }

  function closeScheduleDialog() {
    if (createScheduleMutation.isPending || updateScheduleMutation.isPending) {
      return;
    }

    setScheduleDialog(null);
  }

  async function handleCreateSchedule(payload: CreateSchedulePayload) {
    clearFeedback();
    const created = await createScheduleMutation.mutateAsync(payload);

    setScheduleDialog(null);
    setPage(1);
    setSuccessMessage(
      `Schedule "${created.name || payload.name}" was created for ${getScheduleTarget(created).label} in ${organizationName}. Sessions were generated automatically.`,
    );
  }

  async function handleUpdateSchedule(payload: UpdateSchedulePayload) {
    clearFeedback();
    const updated = await updateScheduleMutation.mutateAsync(payload);

    setScheduleDialog(null);
    setSuccessMessage(
      `Schedule "${updated.name || "Untitled schedule"}" was updated. Future sessions were regenerated.`,
    );
  }

  function openDeleteDialog(schedule: ScheduleRecord) {
    if (!canManage) {
      return;
    }

    clearFeedback();
    setDeleteError(null);
    setDeleteTarget(schedule);
  }

  function closeDeleteDialog() {
    if (deleteScheduleMutation.isPending) {
      return;
    }

    setDeleteTarget(null);
    setDeleteError(null);
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) {
      return;
    }

    const target = deleteTarget;
    const targetName = target.name.trim().length > 0 ? target.name : "Untitled schedule";

    setDeleteError(null);

    try {
      await deleteScheduleMutation.mutateAsync(target.id);

      setDeleteTarget(null);

      if (items.length === 1 && page > 1) {
        setPage((current) => Math.max(1, current - 1));
      }

      setSuccessMessage(
        `Schedule "${targetName}" was deleted. Past sessions were kept for attendance history.`,
      );
    } catch (error) {
      setDeleteError(
        getSchedulesActionErrorMessage(
          error,
          "We couldn't delete that schedule. Please try again.",
        ),
      );
    }
  }

  if (schedulesQuery.isPending && activeTab === "schedules") {
    return <LiveSchedulesSkeleton />;
  }

  if (
    activeTab === "schedules" &&
    schedulesQuery.isError &&
    !schedulesQuery.data
  ) {
    const error = schedulesQuery.error;
    const isUnauthorized = isApiError(error) && error.status === 401;
    const isForbidden = isApiError(error) && error.status === 403;

    return (
      <div className="flex w-full flex-col gap-5">
        <SchedulePageHeader
          title="Schedules"
          description={`Manage schedules, generated sessions, and exceptions for ${organizationName}.`}
        />

        <SchedulesErrorState
          title={
            isUnauthorized
              ? "Session expired"
              : isForbidden
                ? "Access denied"
                : "Unable to load schedules"
          }
          message={getSchedulesLoadErrorMessage(error)}
          isUnauthorized={isUnauthorized}
          onRetry={() => void schedulesQuery.refetch()}
          isRetrying={schedulesQuery.isFetching}
        />
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-5">
      <SchedulePageHeader
        title="Schedules"
        description={`Manage schedules and exceptions for ${organizationName} in ${timeZoneLabel}. Sessions are generated automatically from schedules.`}
        actions={
          activeTab === "schedules" && canManage ? (
            <button
              type="button"
              onClick={openCreateDialog}
              className={cn(
                "button-primary body-sm-medium inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg px-4 transition",
                FOCUS_RING_CLASSES,
              )}
            >
              <Plus aria-hidden="true" className="size-4" strokeWidth={2} />
              New schedule
            </button>
          ) : undefined
        }
      />

      <div
        role="group"
        aria-label="Scheduling sections"
        className="inline-flex w-fit items-center gap-1 rounded-xl border border-border bg-muted/60 p-1"
      >
        {(
          [
            { value: "schedules", label: "Schedules" },
            { value: "exceptions", label: "Exceptions" },
          ] as const
        ).map((tab) => {
          const isActive = tab.value === activeTab;

          return (
            <button
              key={tab.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => {
                clearFeedback();
                setActiveTab(tab.value);
              }}
              className={cn(
                "body-sm-medium rounded-lg px-4 py-2 whitespace-nowrap transition-colors",
                FOCUS_RING_CLASSES,
                isActive
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {successMessage ? (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-3 text-emerald-700 dark:text-emerald-300"
        >
          <CircleCheck
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0"
          />
          <p className="body-sm-regular">{successMessage}</p>
        </div>
      ) : null}

      {activeTab === "exceptions" ? (
        <ScheduleExceptionsSection
          organizationId={organizationId}
          organizationName={organizationName}
          timeZone={timeZone}
          todayDate={todayDate}
          canManage={canManage}
        />
      ) : (
        <>
          <SchedulesFilters
            search={searchInput}
            membershipId={membershipId}
            teamId={teamId}
            members={members}
            teams={teams}
            isMembersLoading={memberOptionsQuery.isPending}
            isTeamsLoading={teamsQuery.isPending}
            membersErrorMessage={
              memberOptionsQuery.isError
                ? "Members could not be loaded, so filtering by member is unavailable."
                : null
            }
            teamsErrorMessage={
              teamsQuery.isError
                ? "Teams could not be loaded, so filtering by team is unavailable."
                : null
            }
            hasActiveFilters={hasActiveFilters}
            isFetching={schedulesQuery.isFetching}
            onSearchChange={handleSearchChange}
            onMembershipChange={handleMembershipChange}
            onTeamChange={handleTeamChange}
            onReset={handleResetFilters}
          />

          {schedulesQuery.isError && schedulesQuery.data ? (
            <DashboardErrorState
              compact
              title="Unable to refresh schedules"
              message={getSchedulesLoadErrorMessage(schedulesQuery.error)}
              onRetry={() => void schedulesQuery.refetch()}
              isRetrying={schedulesQuery.isFetching}
            />
          ) : null}

          <section
            aria-label="Schedules"
            className="rounded-2xl border border-border bg-card p-4 sm:p-5"
          >
            {items.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border bg-muted/30 px-6 py-10 text-center">
                <p className="body-md-medium font-semibold text-foreground">
                  No schedules found
                </p>

                <p className="body-sm-regular mt-1 text-muted-foreground">
                  {hasActiveFilters
                    ? "No schedules match the current filters. Adjust or reset the filters."
                    : canManage
                      ? "Create a schedule to start generating sessions for members or teams."
                      : "Schedules created by organization admins will appear here."}
                </p>
              </div>
            ) : (
              <ul className="flex flex-col gap-4">
                {items.map((schedule) => (
                  <li key={schedule.id} className="min-w-0">
                    <ScheduleCard
                      schedule={schedule}
                      fallbackTimeZone={timeZone}
                      canManage={canManage}
                      onEdit={openEditDialog}
                      onDelete={openDeleteDialog}
                    />
                  </li>
                ))}
              </ul>
            )}

            {meta ? (
              <SchedulesPagination
                meta={meta}
                itemCount={items.length}
                singular="schedule"
                plural="schedules"
                isFetching={schedulesQuery.isFetching}
                onPageChange={setPage}
              />
            ) : null}
          </section>

          {scheduleDialog ? (
            <ScheduleFormDialog
              key={
                scheduleDialog.mode === "edit"
                  ? `edit-${scheduleDialog.schedule.id}`
                  : "create"
              }
              organizationId={organizationId}
              organizationTimeZone={timeZone}
              todayDate={todayDate}
              mode={scheduleDialog.mode}
              initialSchedule={
                scheduleDialog.mode === "edit"
                  ? scheduleDialog.schedule
                  : null
              }
              onClose={closeScheduleDialog}
              onCreate={handleCreateSchedule}
              onUpdate={handleUpdateSchedule}
            />
          ) : null}

          {deleteTarget ? (
            <ScheduleDeleteDialog
              key={deleteTarget.id}
              scheduleName={
                deleteTarget.name.trim().length > 0
                  ? deleteTarget.name
                  : "Untitled schedule"
              }
              isPending={deleteScheduleMutation.isPending}
              errorMessage={deleteError}
              onClose={closeDeleteDialog}
              onConfirm={() => void handleConfirmDelete()}
            />
          ) : null}
        </>
      )}
    </div>
  );
}
