import { apiRequest } from "@/lib/api/client";
import type {
  AuthSession,
  DataResponse,
} from "@/features/auth/types/auth";

export async function getSessions(): Promise<AuthSession[]> {
  const response = await apiRequest<DataResponse<AuthSession[]>>(
    "/auth/sessions",
  );

  return response.data;
}
