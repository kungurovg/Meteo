"use client";

import type { ForecastData } from "../api/types";
import { formatTemperature } from "../lib/temperature";
import { useAppStore } from "../stores/use-app-store";

interface WeatherForecastProps {
  forecast: ForecastData;
}

export function WeatherForecast({ forecast }: WeatherForecastProps) {
  const temperatureUnit = useAppStore((state) => state.temperatureUnit);

  const hourlyForecast = forecast.list.slice(0, 8);

  return (
    <section className="mt-8">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Почасовой прогноз</h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Погода на ближайшие часы
          </p>
        </div>

        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          3 часа
        </span>
      </div>

      <div className="overflow-x-auto pb-3">
        <div className="flex min-w-max gap-3">
          {hourlyForecast.map((item, index) => {
            const date = new Date(item.dt * 1000);

            const time =
              index === 0
                ? "Сейчас"
                : date.toLocaleTimeString("ru-RU", {
                    hour: "2-digit",
                    minute: "2-digit",
                  });

            return (
              <article
                key={item.dt}
                className="flex w-[140px] flex-col items-center rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40 hover:bg-card-secondary"
              >
                <p className="text-sm font-medium text-muted-foreground">
                  {time}
                </p>

                {item.weather[0]?.icon && (
                  <img
                    src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                    alt={item.weather[0].description}
                    width={72}
                    height={72}
                    className="my-3 h-[72px] w-[72px] object-contain"
                  />
                )}

                <p className="text-2xl font-bold">
                  {formatTemperature(item.main.temp, temperatureUnit)}
                </p>

                <p className="mt-2 text-center text-xs capitalize text-muted-foreground">
                  {item.weather[0]?.description}
                </p>

                <div className="mt-4 w-full border-t border-border pt-3 text-center">
                  <p className="text-xs text-muted-foreground">Ветер</p>

                  <p className="mt-1 text-sm font-medium">
                    {item.wind.speed.toFixed(1)} м/с
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
