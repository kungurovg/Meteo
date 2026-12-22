"use client";

import { Wind, Droplets, Gauge, Cloud, Thermometer, Eye } from "lucide-react";

import type { WeatherData } from "../api/types";
import { formatTemperature } from "../lib/temperature";
import { useAppStore } from "../stores/use-app-store";

interface TodaysHighlightsProps {
  weather: WeatherData;
}

export function TodaysHighlights({ weather }: TodaysHighlightsProps) {
  const temperatureUnit = useAppStore((state) => state.temperatureUnit);

  const highlights = [
    {
      title: "Ощущается как",
      value: formatTemperature(weather.main.feels_like, temperatureUnit),
      description: "По ощущениям",
      icon: Thermometer,
    },
    {
      title: "Влажность",
      value: `${weather.main.humidity}%`,
      description: "Влажность воздуха",
      icon: Droplets,
    },
    {
      title: "Ветер",
      value: `${weather.wind.speed.toFixed(1)} м/с`,
      description: "Скорость ветра",
      icon: Wind,
    },
    {
      title: "Давление",
      value: `${weather.main.pressure} гПа`,
      description: "Атмосферное давление",
      icon: Gauge,
    },
    {
      title: "Облачность",
      value: `${weather.clouds.all}%`,
      description: "Покрытие облаками",
      icon: Cloud,
    },
    {
      title: "Видимость",
      value:
        weather.visibility !== undefined
          ? `${(weather.visibility / 1000).toFixed(1)} км`
          : "Нет данных",
      description: "Дальность видимости",
      icon: Eye,
    },
  ];

  return (
    <section className="flex h-full flex-col">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Today&apos;s Highlights</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Основные показатели погоды
          </p>
        </div>

        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          Сейчас
        </span>
      </div>

      <div className="grid flex-1 grid-cols-2 grid-rows-2 gap-3 lg:grid-cols-3">
        {highlights.map((item) => {
          const Icon = item.icon;

          return (
            <article
              key={item.title}
              className="flex min-h-[160px] flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-all duration-200 hover:-translate-y-1 hover:border-primary/40"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{item.title}</p>

                <div className="rounded-xl bg-primary/10 p-2">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
              </div>

              <p className="mt-5 text-2xl font-bold tracking-tight">
                {item.value}
              </p>

              <p className="mt-2 text-xs text-muted-foreground">
                {item.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
