"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import type { ForecastData } from "../api/types";
import { convertTemperature } from "../lib/temperature";
import { useAppStore } from "../stores/use-app-store";

interface TemperatureChartProps {
  forecast: ForecastData;
}

export function TemperatureChart({ forecast }: TemperatureChartProps) {
  const temperatureUnit = useAppStore((state) => state.temperatureUnit);

  const symbol = temperatureUnit === "fahrenheit" ? "°F" : "°C";

  const timezone = forecast.city.timezone;

  const chartData = forecast.list.slice(0, 8).map((item) => ({
    time: new Date((item.dt + timezone) * 1000).toLocaleTimeString("ru-RU", {
      timeZone: "UTC",
      hour: "2-digit",
      minute: "2-digit",
    }),

    temperature: convertTemperature(item.main.temp, temperatureUnit),
  }));

  return (
    <section className="mt-8 overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-6">
      {/* Заголовок */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Изменение температуры</h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Прогноз на ближайшие часы
          </p>
        </div>

        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          {symbol}
        </span>
      </div>

      {/* График */}
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{
              top: 15,
              right: 15,
              left: -15,
              bottom: 5,
            }}
          >
            <defs>
              <linearGradient
                id="temperatureGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.35} />

                <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.02} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="4 5"
              vertical={false}
              stroke="var(--border)"
            />

            <XAxis
              dataKey="time"
              tick={{
                fill: "var(--muted-foreground)",
                fontSize: 12,
              }}
              axisLine={false}
              tickLine={false}
              tickMargin={12}
            />

            <YAxis
              domain={["dataMin - 2", "dataMax + 2"]}
              tick={{
                fill: "var(--muted-foreground)",
                fontSize: 12,
              }}
              axisLine={false}
              tickLine={false}
              tickMargin={10}
              tickFormatter={(value) => `${value}${symbol}`}
            />

            <Tooltip
              formatter={(value) => [`${value}${symbol}`, "Температура"]}
              labelFormatter={(label) => `Время: ${label}`}
              contentStyle={{
                backgroundColor: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: "14px",
                color: "var(--foreground)",
                padding: "12px 16px",
                boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
              }}
              itemStyle={{
                color: "var(--foreground)",
                fontWeight: 600,
              }}
              labelStyle={{
                color: "var(--muted-foreground)",
                marginBottom: "6px",
              }}
            />

            <Area
              type="monotone"
              dataKey="temperature"
              stroke="#38bdf8"
              strokeWidth={3}
              fill="url(#temperatureGradient)"
              dot={{
                r: 4,
                fill: "var(--card)",
                stroke: "#38bdf8",
                strokeWidth: 2,
              }}
              activeDot={{
                r: 7,
                fill: "#38bdf8",
                stroke: "var(--card)",
                strokeWidth: 3,
              }}
              animationDuration={900}
              animationEasing="ease-out"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
