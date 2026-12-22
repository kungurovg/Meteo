"use client";

import { useEffect } from "react";
import { useAppStore } from "../stores/use-app-store";

export function StoreHydration() {
  useEffect(() => {
    void useAppStore.persist.rehydrate();
  }, []);

  return null;
}
