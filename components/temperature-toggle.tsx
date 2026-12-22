"use client";

import { useAppStore } from "../stores/use-app-store";

export function TemperatureToggle() {
  const temperatureUnit = useAppStore((state) => state.temperatureUnit);

  const setTemperatureUnit = useAppStore((state) => state.setTemperatureUnit);

  return (
    <div className="flex items-center rounded-xl border border-border bg-background p-1">
      <button
        type="button"
        onClick={() => setTemperatureUnit("celsius")}
        className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
          temperatureUnit === "celsius"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:bg-muted"
        }`}
      >
        °C
      </button>

      <button
        type="button"
        onClick={() => setTemperatureUnit("fahrenheit")}
        className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
          temperatureUnit === "fahrenheit"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:bg-muted"
        }`}
      >
        °F
      </button>
    </div>
  );
}
