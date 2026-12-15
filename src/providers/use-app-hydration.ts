"use client";

import { useAppSelector } from "@/stores/hooks";

export function useAppHydration() {
  return useAppSelector((state) => state.hydration.isHydrated);
}
