"use client";

import { useId } from "react";
import { Controller, type Control } from "react-hook-form";

import { PreferenceSwitchRow } from "@/features/preferences/components/preference-switch-row";
import type { PreferencesFormValues } from "@/features/preferences/schemas/preferences.schema";

interface AppearanceSecurityCardProps {
  control: Control<PreferencesFormValues>;
}

export function AppearanceSecurityCard({
  control,
}: AppearanceSecurityCardProps) {
  const baseId = useId();
  const titleId = `${baseId}-title`;

  return (
    <section
      aria-labelledby={titleId}
      className="rounded-2xl border border-border bg-card p-5 sm:p-6"
    >
      <h2
        id={titleId}
        className="text-base font-semibold tracking-tight text-foreground"
      >
        Appearance &amp; security
      </h2>

      <div className="mt-3">
        <Controller
          control={control}
          name="darkMode"
          render={({ field }) => (
            <PreferenceSwitchRow
              id={`${baseId}-dark-mode`}
              name={field.name}
              label="Dark mode"
              checked={field.value}
              onCheckedChange={field.onChange}
              onBlur={field.onBlur}
            />
          )}
        />

        <Controller
          control={control}
          name="arabicInterface"
          render={({ field }) => (
            <PreferenceSwitchRow
              id={`${baseId}-arabic-interface`}
              name={field.name}
              label="Arabic interface"
              checked={field.value}
              onCheckedChange={field.onChange}
              onBlur={field.onBlur}
            />
          )}
        />

        <Controller
          control={control}
          name="recordingConsentNotice"
          render={({ field }) => (
            <PreferenceSwitchRow
              id={`${baseId}-recording-consent`}
              name={field.name}
              label="Recording consent notice"
              description="Shown to everyone when a recording starts"
              checked={field.value}
              onCheckedChange={field.onChange}
              onBlur={field.onBlur}
            />
          )}
        />

        <Controller
          control={control}
          name="dailyEmailSummary"
          render={({ field }) => (
            <PreferenceSwitchRow
              id={`${baseId}-daily-email`}
              name={field.name}
              label="Daily email summary"
              description="8:00 AM to 3 recipients"
              checked={field.value}
              onCheckedChange={field.onChange}
              onBlur={field.onBlur}
            />
          )}
        />

        <Controller
          control={control}
          name="twoStepVerification"
          render={({ field }) => (
            <PreferenceSwitchRow
              id={`${baseId}-two-step`}
              name={field.name}
              label="Two-step verification"
              description="Soon"
              checked={field.value}
              onCheckedChange={field.onChange}
              onBlur={field.onBlur}
              disabled
              className="last:pb-0"
            />
          )}
        />
      </div>
    </section>
  );
}
