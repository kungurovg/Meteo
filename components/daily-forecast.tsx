"use client";

import type { ForecastData } from "../api/types";
import { formatTemperature } from "../lib/temperature";
import { useAppStore } from "../stores/use-app-store";

interface DailyForecastProps {
  forecast: ForecastData;
}

export function DailyForecast({ forecast }: DailyForecastProps) {
  const temperatureUnit = useAppStore((state) => state.temperatureUnit);

  const timezone = forecast.city.timezone;

  const groupedForecast = forecast.list.reduce<
    Record<string, typeof forecast.list>
  >((groups, item) => {
    const localDate = new Date((item.dt + timezone) * 1000)
      .toISOString()
      .slice(0, 10);

    if (!groups[localDate]) {
      groups[localDate] = [];
    }

    groups[localDate].push(item);

    return groups;
  }, {});

  const days = Object.entries(groupedForecast).slice(0, 5);

  const firstForecastTimestamp = forecast.list[0]?.dt;

  const today =
    firstForecastTimestamp !== undefined
      ? new Date((firstForecastTimestamp + timezone) * 1000)
          .toISOString()
          .slice(0, 10)
      : "";

  const allTemperatures = forecast.list.map((item) => item.main.temp);

  const globalMin = Math.min(...allTemperatures);
  const globalMax = Math.max(...allTemperatures);
  const temperatureRange = Math.max(globalMax - globalMin, 1);

  return (
    <section className="mt-8">
      <div className="mb-5">
        <h2 className="text-xl font-bold">Прогноз на 5 дней</h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Погода на каждый день
        </p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
        {days.map(([date, items]) => {
          const temperatures = items.map((item) => item.main.temp);

          const minTemp = Math.min(...temperatures);
          const maxTemp = Math.max(...temperatures);

          const middayItem =
            items.find((item) => {
              const hour = new Date((item.dt + timezone) * 1000).getUTCHours();

              return hour >= 11 && hour <= 14;
            }) ?? items[0];

          const dayName = new Intl.DateTimeFormat("ru-RU", {
            weekday: "long",
            timeZone: "UTC",
          }).format(new Date(`${date}T12:00:00Z`));

          const isToday = date === today;

          const rangeLeft = ((minTemp - globalMin) / temperatureRange) * 100;

          const rangeWidth = Math.max(
            ((maxTemp - minTemp) / temperatureRange) * 100,
            5,
          );

          return (
            <article
              key={date}
              className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-border px-5 py-5 last:border-b-0 transition-colors hover:bg-card-secondary sm:grid-cols-[1.1fr_1.5fr_1fr] sm:px-6"
            >
              {/* День */}
              <div>
                <p className="font-semibold capitalize">
                  {isToday ? "Сегодня" : dayName}
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  {new Date(`${date}T12:00:00Z`).toLocaleDateString("ru-RU", {
                    day: "numeric",
                    month: "long",
                    timeZone: "UTC",
                  })}
                </p>
              </div>

              {/* Погода */}
              <div className="flex min-w-0 items-center gap-3">
                {middayItem.weather[0]?.icon && (
                  <img
                    src={`https://openweathermap.org/img/wn/${middayItem.weather[0].icon}@2x.png`}
                    alt={middayItem.weather[0].description}
                    width={56}
                    height={56}
                    className="h-14 w-14 shrink-0"
                  />
                )}

                <p className="truncate text-sm capitalize text-muted-foreground">
                  {middayItem.weather[0]?.description}
                </p>
              </div>

              {/* Температура */}
              <div className="flex flex-col items-end gap-2">
                <div className="flex items-center gap-3 text-sm">
                  <span className="font-bold">
                    {formatTemperature(maxTemp, temperatureUnit)}
                  </span>

                  <span className="text-muted-foreground">
                    {formatTemperature(minTemp, temperatureUnit)}
                  </span>
                </div>

                <div className="relative h-1.5 w-28 overflow-hidden rounded-full bg-muted">
                  <div
                    className="absolute h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-300"
                    style={{
                      left: `${rangeLeft}%`,
                      width: `${rangeWidth}%`,
                    }}
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
