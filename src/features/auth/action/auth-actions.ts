import { apiRequest } from "@/lib/api/client";
import type {
  AuthUser,
  DataResponse,
  LoginPayload,
  LoginResult,
  MessageResponse,
  PasswordResetCodePayload,
  RegisterCompanyPayload,
  ResetPasswordPayload,
} from "@/features/auth/types/auth";

function isDataResponse(
  value: DataResponse<AuthUser> | MessageResponse,
): value is DataResponse<AuthUser> {
  return "data" in value;
}

export async function login(payload: LoginPayload): Promise<LoginResult> {
  const response = await apiRequest<
    DataResponse<AuthUser> | MessageResponse
  >("/auth/login", {
    method: "POST",
    body: payload,
  });

  if (isDataResponse(response)) {
    return { status: "authenticated", user: response.data };
  }

  return { status: "two_factor_required", message: response.message };
}

export async function verifyLoginCode(code: string): Promise<AuthUser> {
  const response = await apiRequest<DataResponse<AuthUser>>(
    "/auth/login/verify",
    {
      method: "POST",
      body: { code },
    },
  );

  return response.data;
}

export async function resendLoginCode(): Promise<string> {
  const response = await apiRequest<MessageResponse>("/auth/login/code", {
    method: "POST",
  });

  return response.message;
}

export async function logout(): Promise<void> {
  await apiRequest<null>("/auth/logout", { method: "POST" });
}

export async function requestPasswordResetCode(
  payload: PasswordResetCodePayload,
): Promise<string> {
  const response = await apiRequest<MessageResponse>(
    "/auth/password/code",
    {
      method: "POST",
      body: payload,
    },
  );

  return response.message;
}

export async function resetPassword(
  payload: ResetPasswordPayload,
): Promise<string> {
  const response = await apiRequest<MessageResponse>(
    "/auth/password/reset",
    {
      method: "POST",
      body: payload,
    },
  );

  return response.message;
}

export async function registerCompany(
  payload: RegisterCompanyPayload,
): Promise<string> {
  const response = await apiRequest<MessageResponse>("/auth/register", {
    method: "POST",
    body: payload,
  });

  return response.message;
}
