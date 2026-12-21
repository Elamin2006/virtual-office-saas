import {
  useRef,
  type ChangeEvent,
  type ClipboardEvent,
  type KeyboardEvent,
} from "react";

import { cn } from "@/lib/utils";

interface OtpInputProps {
  value: string[];
  onChange: (value: string[]) => void;
  onBlur?: () => void;
  length?: number;
  label: string;
  describedBy?: string;
  invalid?: boolean;
  disabled?: boolean;
  autoFocus?: boolean;
}

export function OtpInput({
  value,
  onChange,
  onBlur,
  length = 4,
  label,
  describedBy,
  invalid = false,
  disabled = false,
  autoFocus = false,
}: OtpInputProps) {
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  const isComplete =
    value.length === length && value.every((digit) => digit !== "");

  function focusAt(index: number) {
    inputsRef.current[index]?.focus();
  }

  function writeDigits(startIndex: number, rawValue: string) {
    const typedDigits = rawValue.replace(/\D/g, "");

    if (!typedDigits) {
      return;
    }

    const nextValue = [...value];
    let cursor = startIndex;

    for (const digit of typedDigits) {
      if (cursor >= length) {
        break;
      }

      nextValue[cursor] = digit;
      cursor += 1;
    }

    onChange(nextValue);
    focusAt(Math.min(cursor, length - 1));
  }

  function handleChange(index: number, event: ChangeEvent<HTMLInputElement>) {
    const typedDigits = event.target.value.replace(/\D/g, "");

    if (!typedDigits) {
      const nextValue = [...value];
      nextValue[index] = "";
      onChange(nextValue);
      return;
    }

    if (typedDigits.length > 1) {
      writeDigits(index, typedDigits);
      return;
    }

    const nextValue = [...value];
    nextValue[index] = typedDigits;
    onChange(nextValue);

    if (index < length - 1) {
      focusAt(index + 1);
    }
  }

  function handleKeyDown(
    index: number,
    event: KeyboardEvent<HTMLInputElement>,
  ) {
    if (event.key === "Backspace" && !value[index] && index > 0) {
      event.preventDefault();

      const nextValue = [...value];
      nextValue[index - 1] = "";
      onChange(nextValue);
      focusAt(index - 1);
      return;
    }

    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      focusAt(index - 1);
    }

    if (event.key === "ArrowRight" && index < length - 1) {
      event.preventDefault();
      focusAt(index + 1);
    }
  }

  function handlePaste(index: number, event: ClipboardEvent<HTMLInputElement>) {
    const pastedDigits = event.clipboardData.getData("text").replace(/\D/g, "");

    if (!pastedDigits) {
      return;
    }

    event.preventDefault();
    writeDigits(index, pastedDigits);
  }

  return (
    <div
      dir="ltr"
      role="group"
      aria-label={label}
      className="flex justify-end gap-1.5 sm:gap-3"
    >
      {Array.from({ length }, (_, index) => {
        const digit = value[index] ?? "";

        const stateClassName = invalid
          ? "border-(--form-error) focus-visible:border-2 focus-visible:border-(--form-error)"
          : isComplete
            ? "border-emerald-600 text-emerald-700 focus-visible:border-emerald-600"
            : digit
              ? "border-(--form-focus) bg-(--form-focus)/10 focus-visible:border-2 focus-visible:border-(--form-focus)"
              : "border-gray-300 focus-visible:border-2 focus-visible:border-(--form-focus)";

        return (
          <input
            key={index}
            ref={(node) => {
              inputsRef.current[index] = node;
            }}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={1}
            value={digit}
            autoFocus={autoFocus && index === 0}
            autoComplete={index === 0 ? "one-time-code" : "off"}
            disabled={disabled}
            aria-invalid={invalid || undefined}
            aria-label={`${label} ${index + 1}`}
            aria-describedby={describedBy}
            onChange={(event) => handleChange(index, event)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            onPaste={(event) => handlePaste(index, event)}
            onFocus={(event) => event.currentTarget.select()}
            onBlur={onBlur}
            className={cn(
              "h-12 w-10 rounded-lg border bg-form-input-bg text-center text-2xl font-bold text-foreground outline-none transition-colors sm:h-14 sm:w-14 lg:h-15 lg:w-16",
              stateClassName,
              disabled && "cursor-not-allowed opacity-50",
            )}
          />
        );
      })}
    </div>
  );
}
