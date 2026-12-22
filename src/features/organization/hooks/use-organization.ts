"use client";

import { useQuery } from "@tanstack/react-query";

import { getOrganization } from "@/features/organization/api/organization-api";
import type { AuthOrganization } from "@/features/auth/types/auth";

export const organizationQueryKeys = {
  detail: (organizationId: string) =>
    ["organizations", organizationId] as const,
};

interface UseOrganizationOptions {
  initialData?: AuthOrganization;
  initialDataUpdatedAt?: number;
}

export function useOrganization(
  organizationId: string | null,
  options: UseOrganizationOptions = {},
) {
  return useQuery({
    queryKey: organizationQueryKeys.detail(organizationId ?? "none"),
    queryFn: async () => {
      if (!organizationId) {
        throw new Error("Organization id is required.");
      }

      return getOrganization(organizationId);
    },
    enabled: Boolean(organizationId),
    initialData: options.initialData,
    initialDataUpdatedAt: options.initialDataUpdatedAt,
    staleTime: 30_000,
    retry: false,
    refetchOnWindowFocus: false,
  });
}
