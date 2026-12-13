import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  registerSchema,
  type RegisterFormValues,
} from "../schemas/register.schema";

// =========================================
// FIELD WRAPPER
// =========================================

interface FieldWrapperProps {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}

function FieldWrapper({ id, label, error, children }: FieldWrapperProps) {
  return (
    <div className="form-field">
      <label htmlFor={id} className="form-label">
        {label}
      </label>

      {children}

      {error && (
        <p id={`${id}-error`} role="alert" className="form-error">
          {error}
        </p>
      )}
    </div>
  );
}

// =========================================
// REGISTER FORM
// =========================================

function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
    defaultValues: {
      companyName: "",
      fullName: "",
      phoneCountryCode: "+20",
      phoneNumber: "",
      password: "",
      confirmPassword: "",
      studentCount: "21-50",
      acceptTerms: false,
    },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    
    console.info("Registration form validated:", {
      ...values,
      password: "[REDACTED]",
      confirmPassword: "[REDACTED]",
    });

    setSubmitted(true);
  };

  return (
    <div className="w-full max-w-160">
      {/* Navigation */}

      <a
        href="/sign-in"
        className="mb-7 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <span aria-hidden="true">←</span>
        Back to sign in
      </a>

      {/* Header */}

      <div className="mb-7 space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Register your company
        </h1>

        <p className="max-w-lg text-base leading-6 text-muted-foreground">
          Send a request. Once an admin approves it, you can sign in and create
          accounts for your students.
        </p>
      </div>

      {/* Form */}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        {/* Company Name */}

        <Controller
          name="companyName"
          control={control}
          render={({ field, fieldState }) => (
            <FieldWrapper
              id="companyName"
              label="Company name"
              error={fieldState.error?.message}
            >
              <Input
                {...field}
                id="companyName"
                placeholder="Enter company name"
                autoComplete="organization"
                aria-invalid={fieldState.invalid}
                aria-describedby={
                  fieldState.error ? "companyName-error" : undefined
                }
              />
            </FieldWrapper>
          )}
        />

        {/* Full Name */}

        <Controller
          name="fullName"
          control={control}
          render={({ field, fieldState }) => (
            <FieldWrapper
              id="fullName"
              label="Your full name"
              error={fieldState.error?.message}
            >
              <Input
                {...field}
                id="fullName"
                placeholder="Enter your full name"
                autoComplete="name"
                aria-invalid={fieldState.invalid}
                aria-describedby={
                  fieldState.error ? "fullName-error" : undefined
                }
              />
            </FieldWrapper>
          )}
        />

        {/* Phone Number */}

        <div className="form-field">
          <label htmlFor="phoneNumber" className="form-label">
            Phone number
          </label>

          <div className="grid grid-cols-[108px_minmax(0,1fr)] gap-2">
            <Controller
              name="phoneCountryCode"
              control={control}
              render={({ field, fieldState }) => (
                <select
                  {...field}
                  aria-label="Country calling code"
                  aria-invalid={fieldState.invalid}
                  className="form-control px-3"
                >
                  <option value="+20">+20</option>
                  <option value="+249">+249</option>
                  <option value="+1">+1</option>
                  <option value="+44">+44</option>
                </select>
              )}
            />

            <Controller
              name="phoneNumber"
              control={control}
              render={({ field, fieldState }) => (
                <Input
                  {...field}
                  id="phoneNumber"
                  type="tel"
                  placeholder="111 222 3334"
                  autoComplete="tel-national"
                  aria-invalid={fieldState.invalid}
                  aria-describedby={
                    fieldState.error ? "phoneNumber-error" : undefined
                  }
                />
              )}
            />
          </div>

          {errors.phoneCountryCode && (
            <p role="alert" className="form-error">
              {errors.phoneCountryCode.message}
            </p>
          )}

          {errors.phoneNumber && (
            <p id="phoneNumber-error" role="alert" className="form-error">
              {errors.phoneNumber.message}
            </p>
          )}
        </div>

        {/* Password */}

        <Controller
          name="password"
          control={control}
          render={({ field, fieldState }) => (
            <FieldWrapper
              id="password"
              label="Password"
              error={fieldState.error?.message}
            >
              <div className="relative">
                <Input
                  {...field}
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete="new-password"
                  className="pr-12"
                  aria-invalid={fieldState.invalid}
                  aria-describedby={
                    fieldState.error ? "password-error" : undefined
                  }
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="form-password-toggle"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </FieldWrapper>
          )}
        />

        {/* Confirm Password */}

        <Controller
          name="confirmPassword"
          control={control}
          render={({ field, fieldState }) => (
            <FieldWrapper
              id="confirmPassword"
              label="Confirm Password"
              error={fieldState.error?.message}
            >
              <div className="relative">
                <Input
                  {...field}
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  autoComplete="new-password"
                  className="pr-12"
                  aria-invalid={fieldState.invalid}
                  aria-describedby={
                    fieldState.error ? "confirmPassword-error" : undefined
                  }
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((current) => !current)}
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                  className="form-password-toggle"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </FieldWrapper>
          )}
        />

        {/* Student Count */}

        <Controller
          name="studentCount"
          control={control}
          render={({ field, fieldState }) => (
            <FieldWrapper
              id="studentCount"
              label="Number of students"
              error={fieldState.error?.message}
            >
              <select
                {...field}
                id="studentCount"
                aria-invalid={fieldState.invalid}
                className="form-control"
              >
                <option value="1-10">1–10</option>
                <option value="11-20">11–20</option>
                <option value="21-50">21–50</option>
                <option value="51-100">51–100</option>
                <option value="100+">100+</option>
              </select>
            </FieldWrapper>
          )}
        />

        {/* Terms & Conditions */}

        <Controller
          name="acceptTerms"
          control={control}
          render={({ field, fieldState }) => (
            <div className="space-y-2">
              <label className="flex cursor-pointer items-start gap-3 text-sm text-muted-foreground">
                <input
                  type="checkbox"
                  checked={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  ref={field.ref}
                  className="form-checkbox"
                  aria-invalid={fieldState.invalid}
                  aria-describedby={
                    fieldState.error ? "acceptTerms-error" : undefined
                  }
                />

                <span>
                  I agree to the{" "}
                  <a href="/terms" className="form-link">
                    Terms
                  </a>{" "}
                  and{" "}
                  <a href="/privacy" className="form-link">
                    Privacy policy
                  </a>
                </span>
              </label>

              {fieldState.error && (
                <p id="acceptTerms-error" role="alert" className="form-error">
                  {fieldState.error.message}
                </p>
              )}
            </div>
          )}
        />

        {/* Submit */}

        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-12! w-full! max-w-none! text-base"
        >
          {isSubmitting ? "Sending..." : "Send request"}
        </Button>

        {/* Submission Feedback */}

        {submitted && (
          <p role="status" className="form-success">
            Form validated successfully. No data was sent.
          </p>
        )}
      </form>
    </div>
  );
}

export default RegisterForm;
