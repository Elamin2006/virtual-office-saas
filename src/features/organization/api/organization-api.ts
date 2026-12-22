import { apiRequest } from "@/lib/api/client";
import type {
  AuthOrganization,
  DataResponse,
} from "@/features/auth/types/auth";

export async function getOrganization(
  organizationId: string,
): Promise<AuthOrganization> {
  const response = await apiRequest<DataResponse<AuthOrganization>>(
    `/orgs/${encodeURIComponent(organizationId)}`,
  );

  return response.data;
}
