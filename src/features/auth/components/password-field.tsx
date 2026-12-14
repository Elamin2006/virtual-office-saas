import {
  Controller,
  type Control,
  type FieldPathByValue,
  type FieldValues,
} from "react-hook-form";
import type { ReactNode } from "react";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { PasswordInput } from "@/features/auth/components/password-input";
import type { TranslationKey } from "@/i18n/translations";
import { useTranslation } from "@/i18n/use-translation";

interface PasswordFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPathByValue<T, string>;
  id: string;
  label: string;
  placeholder: string;
  autoComplete?: string;
  allowVisibilityToggle?: boolean;
  translateError?: boolean;
  inputClassName?: string;
  leadingIcon?: ReactNode;
}

export function PasswordField<T extends FieldValues>({
  control,
  name,
  id,
  label,
  placeholder,
  autoComplete = "current-password",
  allowVisibilityToggle = true,
  translateError = false,
  inputClassName,
  leadingIcon,
}: PasswordFieldProps<T>) {
  const { t } = useTranslation();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={id}>{label}</FieldLabel>

          <div className="relative min-w-0">
            {leadingIcon && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-s-3 top-1/2 z-10 -translate-y-1/2 text-muted-foreground"
              >
                {leadingIcon}
              </span>
            )}

            <PasswordInput
              {...field}
              id={id}
              placeholder={placeholder}
              autoComplete={autoComplete}
              aria-invalid={fieldState.invalid}
              allowVisibilityToggle={allowVisibilityToggle}
              className={inputClassName}
            />
          </div>

          <FieldError>
            {fieldState.error?.message &&
              (translateError
                ? t(fieldState.error.message as TranslationKey)
                : fieldState.error.message)}
          </FieldError>
        </Field>
      )}
    />
  );
}
