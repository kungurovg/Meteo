"use client";

import { useEffect, useState } from "react";
import { Search, Loader2, MapPin } from "lucide-react";

import { useLocationSearch } from "../hooks/use-weather";
import { useSearchHistory } from "../hooks/use-search-history";
import type { GeocodingResponse } from "../api/types";

interface CitySearchProps {
  onSelect: (city: GeocodingResponse) => void;
}

export function CitySearch({ onSelect }: CitySearchProps) {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const searchQuery = useLocationSearch(debouncedQuery);
  const { addToHistory } = useSearchHistory();

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  function handleSelect(city: GeocodingResponse) {
    addToHistory({
      query: city.name,
      name: city.name,
      lat: city.lat,
      lon: city.lon,
      country: city.country,
      state: city.state,
    });

    setQuery("");
    setDebouncedQuery("");
    onSelect(city);
  }

  return (
    <div className="relative z-50 w-full max-w-md">
      <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-3">
        <Search className="h-5 w-5 shrink-0 text-muted-foreground" />

        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Поиск города..."
          aria-label="Поиск города"
          autoComplete="off"
          className="w-full min-w-0 bg-transparent text-foreground outline-none placeholder:text-muted-foreground"
        />

        {searchQuery.isFetching && (
          <Loader2 className="h-5 w-5 shrink-0 animate-spin text-primary" />
        )}
      </div>

      {debouncedQuery.length >= 3 && (
        <div className="absolute left-0 right-0 top-full z-[100] mt-2 max-h-72 overflow-y-auto rounded-xl border border-border bg-[#121a22] shadow-2xl shadow-black/50">
          {searchQuery.data?.length ? (
            searchQuery.data.map((city) => (
              <button
                type="button"
                key={`${city.lat}-${city.lon}`}
                onClick={() => handleSelect(city)}
                className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-muted"
              >
                <MapPin className="h-4 w-4 shrink-0 text-primary" />

                <span className="min-w-0 truncate text-sm">
                  {city.name}
                  {city.state ? `, ${city.state}` : ""}
                  {`, ${city.country}`}
                </span>
              </button>
            ))
          ) : searchQuery.isLoading ? (
            <p className="p-4 text-sm text-muted-foreground">Ищем города...</p>
          ) : searchQuery.isError ? (
            <p className="p-4 text-sm text-destructive">
              Не удалось выполнить поиск. Попробуйте ещё раз.
            </p>
          ) : (
            <p className="p-4 text-sm text-muted-foreground">
              Города не найдены
            </p>
          )}
        </div>
      )}
    </div>
  );
}
