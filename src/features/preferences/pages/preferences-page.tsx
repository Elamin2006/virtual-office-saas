"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { AppearanceSecurityCard } from "@/features/preferences/components/appearance-security-card";
import { AttendancePolicyCard } from "@/features/preferences/components/attendance-policy-card";
import { PreferencesDangerZone } from "@/features/preferences/components/preferences-danger-zone";
import { PreferencesDeleteDataDialog } from "@/features/preferences/components/preferences-delete-data-dialog";
import { PreferencesPageHeader } from "@/features/preferences/components/preferences-page-header";
import { PREFERENCES_DEMO_DEFAULTS } from "@/features/preferences/data/preferences-mock";
import {
  preferencesSchema,
  type PreferencesFormValues,
} from "@/features/preferences/schemas/preferences.schema";

const PREFERENCES_FORM_ID = "preferences-form";

export function PreferencesPage() {
  const [demoNotice, setDemoNotice] = useState<string | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const form = useForm<PreferencesFormValues>({
    resolver: zodResolver(preferencesSchema),
    defaultValues: PREFERENCES_DEMO_DEFAULTS,
  });

  function onSubmit(values: PreferencesFormValues) {
    // Frontend demonstration only. No API request is performed and nothing is saved.
    console.info("Preferences validated (demo only).", values);

    form.reset(values);

    setDemoNotice(
      "Demo only: preferences passed validation but were not saved. No backend is connected.",
    );
  }

  function openDeleteDialog() {
    setDemoNotice(null);
    setIsDeleteDialogOpen(true);
  }

  function handleDeleteConfirm() {
    setIsDeleteDialogOpen(false);

    setDemoNotice(
      "Demo only: no attendance data was deleted. No backend is connected.",
    );
  }

  return (
    <div className="flex w-full flex-col gap-5">
      <PreferencesPageHeader formId={PREFERENCES_FORM_ID} />

      {demoNotice ? (
        <p
          role="status"
          className="body-xs-regular rounded-lg border border-border bg-card px-3.5 py-2.5 text-muted-foreground"
        >
          {demoNotice}
        </p>
      ) : null}

      <form
        id={PREFERENCES_FORM_ID}
        noValidate
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-5"
      >
        <div className="grid gap-5 xl:grid-cols-2 xl:items-start">
          <AttendancePolicyCard control={form.control} />
          <AppearanceSecurityCard control={form.control} />
        </div>
      </form>

      <PreferencesDangerZone onDelete={openDeleteDialog} />

      {isDeleteDialogOpen ? (
        <PreferencesDeleteDataDialog
          onClose={() => setIsDeleteDialogOpen(false)}
          onConfirm={handleDeleteConfirm}
        />
      ) : null}
    </div>
  );
}
