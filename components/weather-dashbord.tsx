"use client";

import { useState } from "react";

import type { GeocodingResponse, Coordinates } from "../api/types";

import { useGeolocation } from "../hooks/use-geolocation";
import {
  useWeatherQuery,
  useForecastQuery,
  useReverseGeocodeQuery,
} from "../hooks/use-weather";

import { useAppStore } from "../stores/use-app-store";

import { Sidebar } from "./sidebar";
import { CitySearch } from "./city-search";
import { FavoriteCities } from "./favorite-cities";
import { SearchHistory } from "./search-history";

import { ThemeToggle } from "./theme-toggle";
import { TemperatureToggle } from "./temperature-toggle";

import { CurrentWeather } from "./current-weather";
import { WeatherForecast } from "./weather.forecast";
import { DailyForecast } from "./daily-forecast";
import { TemperatureChart } from "./temperautre.chart";

import { WeatherError } from "./weather-error";
import { TodaysHighlights } from "./todays-highlights";

export function WeatherDashboard() {
  const {
    coordinates,
    error: locationError,
    isLoading: isLocationLoading,
    getLocation,
  } = useGeolocation();

  const [selectedCoordinates, setSelectedCoordinates] =
    useState<Coordinates | null>(null);

  const activeCoordinates = selectedCoordinates ?? coordinates;

  const addFavorite = useAppStore((state) => state.addFavorite);
  const removeFavorite = useAppStore((state) => state.removeFavorite);
  const isFavorite = useAppStore((state) => state.isFavorite);

  const weatherQuery = useWeatherQuery(activeCoordinates);
  const forecastQuery = useForecastQuery(activeCoordinates);
  const locationQuery = useReverseGeocodeQuery(activeCoordinates);

  function handleCitySelect(city: GeocodingResponse) {
    setSelectedCoordinates({
      lat: city.lat,
      lon: city.lon,
    });
  }

  function handleCurrentLocation() {
    setSelectedCoordinates(null);
    getLocation();
  }

  const weather = weatherQuery.data;
  const forecast = forecastQuery.data;

  const location = locationQuery.data?.[0];

  const cityName = location?.name ?? weather?.name ?? "";
  const country = location?.country ?? weather?.sys.country ?? "";

  const favorite = activeCoordinates
    ? isFavorite(activeCoordinates.lat, activeCoordinates.lon)
    : false;

  function toggleFavorite() {
    if (!activeCoordinates || !weather) return;

    const cityId = `${activeCoordinates.lat}-${activeCoordinates.lon}`;

    if (favorite) {
      removeFavorite(cityId);
    } else {
      addFavorite({
        name: cityName,
        country,
        lat: activeCoordinates.lat,
        lon: activeCoordinates.lon,
        state: location?.state,
      });
    }
  }

  const isWeatherLoading =
    !!activeCoordinates && (weatherQuery.isLoading || forecastQuery.isLoading);

  const weatherError =
    weatherQuery.error?.message || forecastQuery.error?.message;

  return (
    <main
      id="dashboard"
      className="mx-auto flex min-h-screen max-w-[1600px] gap-3 px-3 pb-24 pt-3 sm:gap-5 sm:p-5"
    >
      <Sidebar />

      <div className="min-w-0 flex-1">
        {/* Шапка */}
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4 sm:mb-8 sm:gap-5">
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Meteo
            </h1>

            <p className="mt-1 text-sm text-muted-foreground">
              Погода вокруг тебя
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <TemperatureToggle />
            <ThemeToggle />
          </div>
        </header>

        {/* Поиск и геолокация */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <CitySearch onSelect={handleCitySelect} />

          <button
            type="button"
            onClick={handleCurrentLocation}
            disabled={isLocationLoading}
            className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm transition-colors hover:bg-muted disabled:cursor-wait disabled:opacity-60 sm:w-auto sm:shrink-0"
          >
            {isLocationLoading
              ? "Определяем местоположение..."
              : "Моё местоположение"}
          </button>
        </div>

        {/* Ошибка геолокации — не блокирует приложение */}
        {locationError && !selectedCoordinates && (
          <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-foreground">
                Не удалось определить местоположение
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                {locationError} Можно выбрать город вручную через поиск.
              </p>
            </div>

            <button
              type="button"
              onClick={getLocation}
              disabled={isLocationLoading}
              className="shrink-0 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              Повторить
            </button>
          </div>
        )}

        {/* Избранные города */}
        <section id="favorites">
          <FavoriteCities
            onSelect={(city) => {
              setSelectedCoordinates(city);
            }}
          />
        </section>

        {/* История поиска */}
        <SearchHistory
          onSelect={(city) => {
            setSelectedCoordinates(city);
          }}
        />

        {/* Погодный контент */}
        <div className="mt-8">
          {isWeatherLoading && (
            <div className="grid gap-5 xl:grid-cols-2">
              <div className="h-120 animate-pulse rounded-4xl bg-card" />
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="min-h-37.5 animate-pulse rounded-2xl bg-card"
                  />
                ))}
              </div>
            </div>
          )}

          {weatherQuery.isError || forecastQuery.isError ? (
            <WeatherError
              message={weatherError}
              onRetry={() => {
                void weatherQuery.refetch();
                void forecastQuery.refetch();
              }}
            />
          ) : null}

          {weather && forecast && (
            <>
              <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.1fr_1fr]">
                <CurrentWeather
                  weather={weather}
                  cityName={cityName}
                  country={country}
                  isFavorite={favorite}
                  timezone={forecast.city.timezone}
                  onToggleFavorite={toggleFavorite}
                />

                <TodaysHighlights weather={weather} />
              </div>

              <section id="forecast">
                <WeatherForecast forecast={forecast} />
              </section>

              <TemperatureChart forecast={forecast} />

              <DailyForecast forecast={forecast} />
            </>
          )}

          {/* Первое открытие без разрешения на геолокацию */}
          {!activeCoordinates && !isLocationLoading && !locationError && (
            <div className="rounded-3xl border border-border bg-card p-8 text-center">
              <p className="text-lg font-semibold">
                Добро пожаловать в WeatherNow
              </p>

              <p className="mt-2 text-sm text-muted-foreground">
                Найди город через поиск или разреши доступ к местоположению.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
