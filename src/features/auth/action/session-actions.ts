import { apiRequest } from "@/lib/api/client";
import type { DataResponse } from "@/features/auth/types/auth";

export async function revokeOtherSessions(): Promise<number> {
  const response = await apiRequest<DataResponse<{ revoked: number }>>(
    "/auth/sessions",
    { method: "DELETE" },
  );

  return response.data.revoked;
}

export async function revokeSession(sessionId: string): Promise<void> {
  await apiRequest<null>(
    `/auth/sessions/${encodeURIComponent(sessionId)}`,
    { method: "DELETE" },
  );
}
