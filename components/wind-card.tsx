"use client";

import { Wind, Compass } from "lucide-react";
import type { WeatherData } from "../api/types";

interface WindCardProps {
  weather: WeatherData;
}

function getWindDirection(degrees: number): string {
  const directions = ["С", "СВ", "В", "ЮВ", "Ю", "ЮЗ", "З", "СЗ"];

  return directions[Math.round(degrees / 45) % 8];
}

export function WindCard({ weather }: WindCardProps) {
  const windSpeed = weather.wind.speed;
  const windDegrees = weather.wind.deg ?? 0;

  return (
    <section className="mt-8 rounded-3xl border border-border bg-background p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-2">
        <Wind className="h-5 w-5 text-primary" />
        <h2 className="text-xl font-bold">Ветер</h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl bg-muted p-5">
          <p className="text-sm text-muted-foreground">Скорость ветра</p>

          <p className="mt-2 text-3xl font-bold">
            {windSpeed.toFixed(1)}
            <span className="ml-1 text-base font-medium text-muted-foreground">
              м/с
            </span>
          </p>
        </div>

        <div className="rounded-2xl bg-muted p-5">
          <p className="text-sm text-muted-foreground">Направление ветра</p>

          <div className="mt-3 flex items-center gap-4">
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-border bg-background">
              <Compass
                className="h-10 w-10 text-primary"
                style={{
                  transform: `rotate(${windDegrees}deg)`,
                }}
              />
            </div>

            <div>
              <p className="text-2xl font-bold">
                {getWindDirection(windDegrees)}
              </p>

              <p className="text-sm text-muted-foreground">{windDegrees}°</p>
            </div>
          </div>
        </div>
      </div>

      {weather.wind.gust !== undefined && (
        <p className="mt-4 text-sm text-muted-foreground">
          Порывы ветра: {weather.wind.gust.toFixed(1)} м/с
        </p>
      )}
    </section>
  );
}
