"use client";

import { Star, Trash2 } from "lucide-react";
import { useAppStore } from "../stores/use-app-store";

interface FavoriteCitiesProps {
  onSelect: (city: { lat: number; lon: number }) => void;
}

export function FavoriteCities({ onSelect }: FavoriteCitiesProps) {
  const favorites = useAppStore((state) => state.favorites);
  const removeFavorite = useAppStore((state) => state.removeFavorite);

  if (favorites.length === 0) {
    return (
      <section className="mt-6 rounded-xl border p-4">
        <h2 className="flex items-center gap-2 font-semibold">
          <Star className="h-5 w-5" />
          Избранные города
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Здесь пока нет избранных городов.
        </p>
      </section>
    );
  }

  return (
    <section className="mt-6">
      <h2 className="mb-3 flex items-center gap-2 font-semibold">
        <Star className="h-5 w-5" />
        Избранные города
      </h2>

      <div className="flex flex-wrap gap-2">
        {favorites.map((city) => (
          <div
            key={city.id}
            className="flex items-center gap-2 rounded-xl border px-3 py-2"
          >
            <button
              onClick={() =>
                onSelect({
                  lat: city.lat,
                  lon: city.lon,
                })
              }
              className="text-sm hover:underline"
            >
              {city.name}, {city.country}
            </button>

            <button
              onClick={() => removeFavorite(city.id)}
              aria-label={`Удалить ${city.name} из избранного`}
              className="text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
