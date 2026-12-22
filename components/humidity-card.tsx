"use client";

import { Droplets } from "lucide-react";
import type { WeatherData } from "../api/types";

interface HumidityCardProps {
  weather: WeatherData;
}

export function HumidityCard({ weather }: HumidityCardProps) {
  const humidity = weather.main.humidity;

  function getDescription(value: number) {
    if (value < 30) return "Низкая влажность";
    if (value < 60) return "Комфортная влажность";
    if (value < 80) return "Повышенная влажность";
    return "Очень высокая влажность";
  }

  return (
    <section className="mt-8 rounded-3xl border border-border bg-background p-6 shadow-sm">
      <div className="flex items-center gap-2">
        <Droplets className="h-5 w-5 text-primary" />
        <h2 className="text-xl font-bold">Влажность воздуха</h2>
      </div>

      <div className="mt-5 rounded-2xl bg-muted p-5">
        <div className="flex items-end justify-between">
          <p className="text-4xl font-bold">{humidity}%</p>

          <p className="text-sm text-muted-foreground">
            {getDescription(humidity)}
          </p>
        </div>

        <div className="mt-5 h-3 overflow-hidden rounded-full bg-border">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{
              width: `${Math.min(100, Math.max(0, humidity))}%`,
            }}
          />
        </div>

        <div className="mt-2 flex justify-between text-xs text-muted-foreground">
          <span>0%</span>
          <span>50%</span>
          <span>100%</span>
        </div>
      </div>
    </section>
  );
}
