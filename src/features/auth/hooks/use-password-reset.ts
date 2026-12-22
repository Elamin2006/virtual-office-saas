"use client";

import { useMutation, type UseMutationOptions } from "@tanstack/react-query";

import {
  requestPasswordResetCode,
  resetPassword,
} from "@/features/auth/api/password-reset-api";
import type {
  PasswordResetCodePayload,
  ResetPasswordPayload,
} from "@/features/auth/types/auth";

type RequestPasswordResetCodeOptions = Omit<
  UseMutationOptions<string | null, Error, PasswordResetCodePayload>,
  "mutationFn"
>;

type ResetPasswordOptions = Omit<
  UseMutationOptions<string | null, Error, ResetPasswordPayload>,
  "mutationFn"
>;

export function useRequestPasswordResetCode(
  options?: RequestPasswordResetCodeOptions,
) {
  return useMutation({
    mutationFn: requestPasswordResetCode,
    ...(options ?? {}),
  });
}

export function useResetPassword(options?: ResetPasswordOptions) {
  return useMutation({
    mutationFn: resetPassword,
    ...(options ?? {}),
  });
}
