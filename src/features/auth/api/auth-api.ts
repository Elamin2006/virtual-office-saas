import { apiRequest } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import type { AuthUser, DataResponse } from "@/features/auth/types/auth";

export async function getMe(): Promise<AuthUser | null> {
  try {
    const response = await apiRequest<DataResponse<AuthUser>>("/me");

    return response.data;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      return null;
    }

    throw error;
  }
}
