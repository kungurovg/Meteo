"use client";

import { Clock, MapPin, Trash2 } from "lucide-react";
import { useSearchHistory } from "../hooks/use-search-history";

interface SearchHistoryProps {
  onSelect: (city: { lat: number; lon: number }) => void;
}

export function SearchHistory({ onSelect }: SearchHistoryProps) {
  const { history, clearHistory } = useSearchHistory();

  return (
    <section className="mt-6">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-semibold">
          <Clock className="h-5 w-5" />
          История поиска
        </h2>

        {history.length > 0 && (
          <button
            onClick={clearHistory}
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
            Очистить
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          История поиска пока пуста.
        </p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {history.map((city) => (
            <button
              key={city.id}
              onClick={() =>
                onSelect({
                  lat: city.lat,
                  lon: city.lon,
                })
              }
              className="flex items-center gap-2 rounded-xl border px-3 py-2 text-sm hover:bg-muted"
            >
              <MapPin className="h-4 w-4 text-muted-foreground" />
              {city.name}, {city.country}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
