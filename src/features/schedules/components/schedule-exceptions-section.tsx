"use client";

import { useQueryClient } from "@tanstack/react-query";
import { CircleCheck, Plus, RotateCcw, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { authQueryKeys } from "@/features/auth/hooks/use-auth-session";
import { DashboardErrorState } from "@/features/dashboard/components/dashboard-state";
import { getMemberName, formatMemberDateTime } from "@/features/members/lib/member-display";
import type {
  CreateScheduleExceptionPayload,
  ExceptionKind,
  ScheduleExceptionRecord,
} from "@/features/schedules/api/schedules-api";
import { ScheduleExceptionDeleteDialog } from "@/features/schedules/components/schedule-exception-delete-dialog";
import { ScheduleExceptionFormDialog } from "@/features/schedules/components/schedule-exception-form-dialog";
import { SchedulesErrorState } from "@/features/schedules/components/schedules-error-state";
import { SchedulesPagination } from "@/features/schedules/components/schedules-pagination";
import {
  useCreateScheduleException,
  useDeleteScheduleException,
  useScheduleExceptions,
  useScheduleMemberOptions,
} from "@/features/schedules/hooks/use-schedules";
import {
  EXCEPTION_KIND_LABELS,
  formatExceptionDateRange,
  getExceptionsLoadErrorMessage,
  getSchedulesActionErrorMessage,
  parseDateStringParts,
} from "@/features/schedules/lib/schedule-display";
import { isApiError } from "@/lib/api/errors";
import { cn } from "@/lib/utils";

const FOCUS_RING_CLASSES =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary-default)]";

const ALL_MEMBERS_VALUE = "__all_members__";
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const EXCEPTION_BADGE_CLASSES: Record<ExceptionKind, string> = {
  holiday:
    "bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-200",
  leave: "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300",
  absence: "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
};

function isValidDateInput(value: string): boolean {
  return DATE_PATTERN.test(value) && parseDateStringParts(value) !== null;
}

interface ScheduleExceptionsSectionProps {
  organizationId: string;
  organizationName: string;
  timeZone: string | null;
  todayDate: string;
  canManage: boolean;
}

export function ScheduleExceptionsSection({
  organizationId,
  organizationName,
  timeZone,
  todayDate,
  canManage,
}: ScheduleExceptionsSectionProps) {
  const queryClient = useQueryClient();

  const [page, setPage] = useState(1);
  const [membershipId, setMembershipId] = useState<string | null>(null);
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] =
    useState<ScheduleExceptionRecord | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const hasBothDates = dateFrom.length > 0 && dateTo.length > 0;
  const hasAnyDate = dateFrom.length > 0 || dateTo.length > 0;
  const datesAreValid =
    hasBothDates &&
    isValidDateInput(dateFrom) &&
    isValidDateInput(dateTo) &&
    dateFrom <= dateTo;
  const dateFilterError = hasAnyDate
    ? !hasBothDates
      ? "Choose both a from date and a to date to filter exceptions by date."
      : !isValidDateInput(dateFrom) || !isValidDateInput(dateTo)
        ? "Enter valid from and to dates."
        : dateFrom > dateTo
          ? "The from date must be on or before the to date."
          : null
    : null;

  const effectiveFrom = datesAreValid ? dateFrom : null;
  const effectiveTo = datesAreValid ? dateTo : null;

  const memberOptionsQuery = useScheduleMemberOptions(
    organizationId,
    canManage,
  );
  const members = memberOptionsQuery.data ?? [];

  const exceptionsQuery = useScheduleExceptions(organizationId, {
    from: effectiveFrom,
    to: effectiveTo,
    membershipId,
    page,
  });

  const createExceptionMutation = useCreateScheduleException(organizationId);
  const deleteExceptionMutation = useDeleteScheduleException(organizationId);

  const unauthorizedError = [
    exceptionsQuery.error,
    createExceptionMutation.error,
    deleteExceptionMutation.error,
  ].find((error) => isApiError(error) && error.status === 401);

  useEffect(() => {
    if (!unauthorizedError) {
      return;
    }

    void queryClient.invalidateQueries({ queryKey: authQueryKeys.me });
  }, [queryClient, unauthorizedError]);

  const items = exceptionsQuery.data?.items ?? [];
  const meta = exceptionsQuery.data?.meta ?? null;
  const selectedMember =
    members.find((member) => member.id === membershipId) ?? null;
  const hasActiveFilters =
    membershipId !== null || dateFrom.length > 0 || dateTo.length > 0;

  function clearFeedback() {
    setSuccessMessage(null);
  }

  function handleMembershipChange(value: string | null) {
    clearFeedback();
    setMembershipId(value);
    setPage(1);
  }

  function handleResetFilters() {
    clearFeedback();
    setMembershipId(null);
    setDateFrom("");
    setDateTo("");
    setPage(1);
  }

  async function handleCreate(payload: CreateScheduleExceptionPayload) {
    clearFeedback();
    const created = await createExceptionMutation.mutateAsync(payload);

    setIsCreateOpen(false);
    setPage(1);
    setSuccessMessage(
      `${EXCEPTION_KIND_LABELS[created.kind]} exception was created in ${organizationName}. Affected sessions are now marked excused.`,
    );
  }

  function openDeleteDialog(exception: ScheduleExceptionRecord) {
    if (!canManage) {
      return;
    }

    clearFeedback();
    setDeleteError(null);
    setDeleteTarget(exception);
  }

  function closeDeleteDialog() {
    if (deleteExceptionMutation.isPending) {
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

    setDeleteError(null);

    try {
      await deleteExceptionMutation.mutateAsync(target.id);

      setDeleteTarget(null);

      if (items.length === 1 && page > 1) {
        setPage((current) => Math.max(1, current - 1));
      }

      setSuccessMessage("The exception was deleted.");
    } catch (error) {
      setDeleteError(
        getSchedulesActionErrorMessage(
          error,
          "We couldn't delete that exception. Please try again.",
        ),
      );
    }
  }

  function getExceptionTargetLabel(exception: ScheduleExceptionRecord): string {
    const kindLabel = EXCEPTION_KIND_LABELS[exception.kind];
    const targetLabel = exception.membership
      ? getMemberName(exception.membership)
      : "Organization-wide";

    return `${kindLabel} · ${targetLabel}`;
  }

  if (exceptionsQuery.isPending) {
    return (
      <div
        aria-label="Loading schedule exceptions"
        aria-busy="true"
        className="space-y-3"
      >
        {Array.from({ length: 3 }, (_, index) => (
          <div
            key={index}
            className="h-24 animate-pulse rounded-xl border border-border bg-muted/40"
          />
        ))}
      </div>
    );
  }

  if (exceptionsQuery.isError && !exceptionsQuery.data) {
    const error = exceptionsQuery.error;
    const isUnauthorized = isApiError(error) && error.status === 401;
    const isForbidden = isApiError(error) && error.status === 403;

    return (
      <SchedulesErrorState
        title={
          isUnauthorized
            ? "Session expired"
            : isForbidden
              ? "Access denied"
              : "Unable to load exceptions"
        }
        message={getExceptionsLoadErrorMessage(error)}
        isUnauthorized={isUnauthorized}
        onRetry={() => void exceptionsQuery.refetch()}
        isRetrying={exceptionsQuery.isFetching}
      />
    );
  }

  return (
    <div className="flex flex-col gap-4">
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

      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <Select
            value={membershipId ?? ALL_MEMBERS_VALUE}
            disabled={memberOptionsQuery.isPending}
            onValueChange={(value) => {
              if (typeof value !== "string") {
                return;
              }

              if (value === ALL_MEMBERS_VALUE) {
                handleMembershipChange(null);
                return;
              }

              if (members.some((member) => member.id === value)) {
                handleMembershipChange(value);
              }
            }}
          >
            <SelectTrigger
              aria-label="Member filter"
              aria-busy={memberOptionsQuery.isPending}
              className="body-sm-regular h-10! w-auto gap-2 rounded-lg border-input bg-card px-3 text-foreground disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>
                {memberOptionsQuery.isPending
                  ? "Loading members…"
                  : (selectedMember
                      ? getMemberName(selectedMember)
                      : "All members")}
              </span>
            </SelectTrigger>

            <SelectContent>
              <SelectItem value={ALL_MEMBERS_VALUE}>All members</SelectItem>
              {members.map((member) => (
                <SelectItem key={member.id} value={member.id}>
                  {getMemberName(member)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="flex min-w-0 items-center gap-2">
            <label
              htmlFor="schedule-exceptions-from"
              className="body-xs-regular text-muted-foreground"
            >
              From
            </label>
            <Input
              id="schedule-exceptions-from"
              type="date"
              value={dateFrom}
              aria-label="Exceptions from date"
              aria-invalid={Boolean(dateFilterError)}
              onChange={(event) => {
                clearFeedback();
                setDateFrom(event.target.value);
                setPage(1);
              }}
              className="h-10! w-auto rounded-lg border-input bg-card text-sm"
            />
          </div>

          <div className="flex min-w-0 items-center gap-2">
            <label
              htmlFor="schedule-exceptions-to"
              className="body-xs-regular text-muted-foreground"
            >
              To
            </label>
            <Input
              id="schedule-exceptions-to"
              type="date"
              value={dateTo}
              aria-label="Exceptions to date"
              aria-invalid={Boolean(dateFilterError)}
              onChange={(event) => {
                clearFeedback();
                setDateTo(event.target.value);
                setPage(1);
              }}
              className="h-10! w-auto rounded-lg border-input bg-card text-sm"
            />
          </div>

          {hasActiveFilters ? (
            <button
              type="button"
              onClick={handleResetFilters}
              className={cn(
                "body-sm-regular inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-transparent px-3.5 whitespace-nowrap text-foreground transition-colors hover:bg-muted",
                FOCUS_RING_CLASSES,
              )}
            >
              <RotateCcw aria-hidden="true" className="size-3.5" />
              Reset filters
            </button>
          ) : null}

          {exceptionsQuery.isFetching ? (
            <span
              role="status"
              className="body-xs-regular text-muted-foreground"
            >
              Updating…
            </span>
          ) : null}
        </div>

        {canManage ? (
          <button
            type="button"
            onClick={() => {
              clearFeedback();
              setIsCreateOpen(true);
            }}
            className={cn(
              "button-primary body-sm-medium inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg px-4 transition",
              FOCUS_RING_CLASSES,
            )}
          >
            <Plus aria-hidden="true" className="size-4" strokeWidth={2} />
            New exception
          </button>
        ) : null}
      </div>

      {dateFilterError ? (
        <p role="status" className="body-xs-regular text-muted-foreground">
          {dateFilterError}
        </p>
      ) : null}

      {memberOptionsQuery.isError ? (
        <p role="status" className="body-xs-regular text-muted-foreground">
          Members could not be loaded, so filtering by member is unavailable.
        </p>
      ) : null}

      {exceptionsQuery.isError && exceptionsQuery.data ? (
        <DashboardErrorState
          compact
          title="Unable to refresh exceptions"
          message={getExceptionsLoadErrorMessage(exceptionsQuery.error)}
          onRetry={() => void exceptionsQuery.refetch()}
          isRetrying={exceptionsQuery.isFetching}
        />
      ) : null}

      <section className="rounded-2xl border border-border bg-card p-4 sm:p-5">
        {items.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-muted/30 px-6 py-10 text-center">
            <p className="body-md-medium font-semibold text-foreground">
              No schedule exceptions
            </p>

            <p className="body-sm-regular mt-1 text-muted-foreground">
              {hasActiveFilters
                ? "No exceptions match the current filters. Adjust or reset the filters."
                : canManage
                  ? "Create an exception to mark affected scheduled sessions as excused."
                  : "Exceptions created by organization admins will appear here."}
            </p>
          </div>
        ) : (
          <ul className="flex flex-col gap-3">
            {items.map((exception) => {
              const targetLabel = getExceptionTargetLabel(exception);
              const createdAt = formatMemberDateTime(
                exception.created_at,
                timeZone,
              );

              return (
                <li
                  key={exception.id}
                  className="flex flex-col gap-3 rounded-xl border border-border bg-background/40 p-4 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          "body-xs-medium inline-flex w-fit items-center rounded-full px-2.5 py-0.5",
                          EXCEPTION_BADGE_CLASSES[exception.kind],
                        )}
                      >
                        {EXCEPTION_KIND_LABELS[exception.kind]}
                      </span>

                      <h3 className="body-sm-medium min-w-0 font-semibold break-words text-foreground">
                        {exception.membership
                          ? getMemberName(exception.membership)
                          : "Organization-wide"}
                      </h3>
                    </div>

                    <p className="body-sm-regular mt-1.5 text-muted-foreground">
                      {formatExceptionDateRange(exception)}
                    </p>

                    {exception.reason ? (
                      <p className="body-sm-regular mt-1 break-words text-foreground">
                        {exception.reason}
                      </p>
                    ) : null}

                    {createdAt ? (
                      <p className="body-xs-regular mt-1.5 text-muted-foreground">
                        Created {createdAt}
                      </p>
                    ) : null}
                  </div>

                  {canManage ? (
                    <button
                      type="button"
                      onClick={() => openDeleteDialog(exception)}
                      aria-label={`Delete ${targetLabel} exception`}
                      className={cn(
                        "body-sm-medium inline-flex h-9 shrink-0 items-center justify-center gap-1.5 self-start rounded-lg border border-destructive/30 bg-destructive/5 px-3.5 text-destructive transition-colors hover:bg-destructive/10",
                        FOCUS_RING_CLASSES,
                      )}
                    >
                      <Trash2 aria-hidden="true" className="size-3.5" />
                      Delete
                    </button>
                  ) : null}
                </li>
              );
            })}
          </ul>
        )}

        {meta ? (
          <SchedulesPagination
            meta={meta}
            itemCount={items.length}
            singular="exception"
            plural="exceptions"
            isFetching={exceptionsQuery.isFetching}
            onPageChange={setPage}
          />
        ) : null}
      </section>

      {isCreateOpen ? (
        <ScheduleExceptionFormDialog
          organizationId={organizationId}
          todayDate={todayDate}
          onClose={() => setIsCreateOpen(false)}
          onCreate={handleCreate}
        />
      ) : null}

      {deleteTarget ? (
        <ScheduleExceptionDeleteDialog
          key={deleteTarget.id}
          exceptionLabel={getExceptionTargetLabel(deleteTarget)}
          isPending={deleteExceptionMutation.isPending}
          errorMessage={deleteError}
          onClose={closeDeleteDialog}
          onConfirm={() => void handleConfirmDelete()}
        />
      ) : null}
    </div>
  );
}
