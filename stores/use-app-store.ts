import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface FavoriteCity {
  id: string;
  name: string;
  lat: number;
  lon: number;
  country: string;
  state?: string;
  addedAt: number;
}

export interface SearchHistoryItem {
  id: string;
  query: string;
  lat: number;
  lon: number;
  name: string;
  country: string;
  state?: string;
  searchedAt: number;
}

type TemperatureUnit = "celsius" | "fahrenheit";

interface AppStore {
  favorites: FavoriteCity[];
  history: SearchHistoryItem[];

  temperatureUnit: TemperatureUnit;
  setTemperatureUnit: (unit: TemperatureUnit) => void;

  addFavorite: (city: Omit<FavoriteCity, "id" | "addedAt">) => void;
  removeFavorite: (cityId: string) => void;
  isFavorite: (lat: number, lon: number) => boolean;

  addToHistory: (search: Omit<SearchHistoryItem, "id" | "searchedAt">) => void;
  clearHistory: () => void;
}

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      favorites: [],
      history: [],

      temperatureUnit: "celsius",

      setTemperatureUnit: (unit) => {
        set({ temperatureUnit: unit });
      },

      addFavorite: (city) => {
        const id = `${city.lat}-${city.lon}`;

        if (get().favorites.some((favorite) => favorite.id === id)) {
          return;
        }

        set((state) => ({
          favorites: [
            ...state.favorites,
            {
              ...city,
              id,
              addedAt: Date.now(),
            },
          ],
        }));
      },

      removeFavorite: (cityId) => {
        set((state) => ({
          favorites: state.favorites.filter((city) => city.id !== cityId),
        }));
      },

      isFavorite: (lat, lon) =>
        get().favorites.some((city) => city.lat === lat && city.lon === lon),

      addToHistory: (search) => {
        const newSearch: SearchHistoryItem = {
          ...search,
          id: `${search.lat}-${search.lon}-${Date.now()}`,
          searchedAt: Date.now(),
        };

        set((state) => {
          const filteredHistory = state.history.filter(
            (item) => !(item.lat === search.lat && item.lon === search.lon),
          );

          return {
            history: [newSearch, ...filteredHistory].slice(0, 10),
          };
        });
      },

      clearHistory: () => {
        set({ history: [] });
      },
    }),
    {
      name: "klimate-app-storage",

      partialize: (state) => ({
        favorites: state.favorites,
        history: state.history,
        temperatureUnit: state.temperatureUnit,
      }),

      skipHydration: true,
    },
  ),
);
