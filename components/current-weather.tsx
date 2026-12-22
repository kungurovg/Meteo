"use client";

import { Star, MapPin, Sunrise, Sunset } from "lucide-react";

import type { WeatherData } from "../api/types";
import { formatTemperature } from "../lib/temperature";
import { useAppStore } from "../stores/use-app-store";

interface CurrentWeatherProps {
  weather: WeatherData;
  cityName: string;
  country: string;
  timezone: number;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

function formatSunTime(timestamp: number, timezone: number) {
  return new Date((timestamp + timezone) * 1000).toLocaleTimeString("ru-RU", {
    timeZone: "UTC",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function CurrentWeather({
  weather,
  cityName,
  country,
  timezone,
  isFavorite,
  onToggleFavorite,
}: CurrentWeatherProps) {
  const temperatureUnit = useAppStore((state) => state.temperatureUnit);

  const condition = weather.weather[0];

  return (
    <section className="relative overflow-hidden rounded-[32px] border border-[#28536a] bg-gradient-to-br from-[#123c52] via-[#10516a] to-[#102b42] p-7 text-white shadow-2xl shadow-cyan-950/20 sm:p-9">
      <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-cyan-300/10 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />

      <div className="relative z-10">
        {/* Заголовок */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-cyan-100/70">
            <MapPin className="h-4 w-4" />
            <span>Текущая погода</span>
          </div>

          <button
            type="button"
            onClick={onToggleFavorite}
            aria-label={
              isFavorite ? "Убрать из избранного" : "Добавить в избранное"
            }
            className="rounded-xl border border-white/15 bg-white/10 p-3 transition hover:bg-white/20"
          >
            <Star
              className={`h-5 w-5 ${
                isFavorite ? "fill-yellow-300 text-yellow-300" : "text-white"
              }`}
            />
          </button>
        </div>

        {/* Основная информация */}
        <div className="mt-12 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {cityName}
            </h2>

            <p className="mt-2 text-sm text-cyan-100/70">{country}</p>

            <p className="mt-6 text-lg capitalize text-cyan-50">
              {condition?.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-3 text-sm text-cyan-100/70">
              <span>
                Максимум:{" "}
                {formatTemperature(weather.main.temp_max, temperatureUnit)}
              </span>

              <span>
                Минимум:{" "}
                {formatTemperature(weather.main.temp_min, temperatureUnit)}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-center">
            {condition?.icon && (
              <img
                src={`https://openweathermap.org/img/wn/${condition.icon}@4x.png`}
                alt={condition.description}
                width={160}
                height={160}
                className="h-28 w-28 object-contain drop-shadow-2xl sm:h-40 sm:w-40"
              />
            )}

            <p className="text-5xl font-bold tracking-tighter sm:text-7xl">
              {formatTemperature(weather.main.temp, temperatureUnit)}
            </p>
          </div>
        </div>

        {/* Восход и закат */}
        <div className="mt-12 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4">
            <div className="flex items-center gap-2 text-cyan-100/70">
              <Sunrise className="h-5 w-5" />
              <span className="text-sm">Восход</span>
            </div>

            <p className="mt-3 text-xl font-semibold">
              {formatSunTime(weather.sys.sunrise, timezone)}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4">
            <div className="flex items-center gap-2 text-cyan-100/70">
              <Sunset className="h-5 w-5" />
              <span className="text-sm">Закат</span>
            </div>

            <p className="mt-3 text-xl font-semibold">
              {formatSunTime(weather.sys.sunset, timezone)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
