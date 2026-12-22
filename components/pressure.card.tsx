"use client";

import { Gauge } from "lucide-react";
import type { WeatherData } from "../api/types";

interface PressureCardProps {
  weather: WeatherData;
}

function getPressureDescription(pressure: number) {
  if (pressure < 1000) {
    return "Пониженное";
  }

  if (pressure > 1020) {
    return "Повышенное";
  }

  return "Нормальное";
}

export function PressureCard({ weather }: PressureCardProps) {
  const pressure = weather.main.pressure;

  return (
    <section className="mt-8 rounded-3xl border border-border bg-background p-6 shadow-sm">
      <div className="flex items-center gap-2">
        <Gauge className="h-5 w-5 text-primary" />
        <h2 className="text-xl font-bold">Атмосферное давление</h2>
      </div>

      <div className="mt-5 rounded-2xl bg-muted p-5">
        <p className="text-3xl font-bold">
          {pressure}
          <span className="ml-2 text-base font-medium text-muted-foreground">
            гПа
          </span>
        </p>

        <p className="mt-2 text-sm text-muted-foreground">
          {getPressureDescription(pressure)}
        </p>
      </div>
    </section>
  );
}
