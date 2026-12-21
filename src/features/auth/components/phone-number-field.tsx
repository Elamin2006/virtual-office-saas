import { Controller, type Control } from "react-hook-form";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { CountryFlag } from "@/features/auth/components/country-flag";
import { COUNTRIES } from "@/features/auth/data/login-mock";
import type { LoginFormValues } from "@/features/auth/schemas/login.schema";
import type { PhoneFormValues } from "@/features/auth/schemas/phone.schema";
import { useTranslation } from "@/i18n/use-translation";

interface PhoneNumberFieldProps {
  control: Control<PhoneFormValues> | Control<LoginFormValues>;
}

export function PhoneNumberField({ control }: PhoneNumberFieldProps) {
  const { t, translateError } = useTranslation();
  // The phone fields are shared by the login and password-reset forms.
  const phoneControl = control as Control<PhoneFormValues>;

  return (
    <Controller
      control={phoneControl}
      name="phone"
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor="login-phone">{t("phoneNumber")}</FieldLabel>

          <div dir="ltr" className="flex gap-2">
            <Controller
              control={phoneControl}
              name="countryCode"
              render={({ field: countryField }) => {
                const selected =
                  COUNTRIES.find(
                    (country) => country.id === countryField.value,
                  ) ?? COUNTRIES[0];

                if (!selected) {
                  return null;
                }

                return (
                  <Select
                    name={countryField.name}
                    value={countryField.value}
                    onValueChange={(value) => {
                      if (value) {
                        countryField.onChange(value);
                      }
                    }}
                  >
                    <SelectTrigger
                      ref={countryField.ref}
                      onBlur={countryField.onBlur}
                      aria-label={t("countryCode")}
                      className="h-[clamp(2.5rem,5.33dvh,3rem)] w-27 border-gray-400"
                    >
                      <span className="flex items-center gap-1.5">
                        {selected.dialCode}
                        <CountryFlag country={selected.id} />
                      </span>
                    </SelectTrigger>

                    <SelectContent>
                      {COUNTRIES.map((country) => (
                        <SelectItem key={country.id} value={country.id}>
                          <CountryFlag country={country.id} />
                          <span>{t(country.nameKey)}</span>

                          <span className="text-muted-foreground" dir="ltr">
                            {country.dialCode}
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                );
              }}
            />

            <Input
              {...field}
              id="login-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder={t("phonePlaceholder")}
              aria-invalid={fieldState.invalid}
              className="h-[clamp(2.5rem,5.33dvh,3rem)] flex-1 border-gray-400 placeholder:text-foreground"
            />
          </div>

          <FieldError>
            {fieldState.error?.message &&
              translateError(fieldState.error.message)}
          </FieldError>
        </Field>
      )}
    />
  );
}
