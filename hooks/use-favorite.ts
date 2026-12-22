"use client";

import { useMutation } from "@tanstack/react-query";
import { useAppStore } from "../stores/use-app-store";
import type { FavoriteCity } from "../stores/use-app-store";

export function useFavorites() {
  const favorites = useAppStore((state) => state.favorites);
  const addFavoriteToStore = useAppStore((state) => state.addFavorite);
  const removeFavoriteFromStore = useAppStore((state) => state.removeFavorite);
  const isFavorite = useAppStore((state) => state.isFavorite);

  const addFavorite = useMutation({
    mutationFn: async (city: Omit<FavoriteCity, "id" | "addedAt">) => {
      addFavoriteToStore(city);
    },
  });

  const removeFavorite = useMutation({
    mutationFn: async (cityId: string) => {
      removeFavoriteFromStore(cityId);
    },
  });

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
  };
}
