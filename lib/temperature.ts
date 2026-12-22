export type TemperatureUnit = "celsius" | "fahrenheit";

export function convertTemperature(
  temperature: number,
  unit: TemperatureUnit,
): number {
  if (unit === "fahrenheit") {
    return Math.round((temperature * 9) / 5 + 32);
  }

  return Math.round(temperature);
}

export function formatTemperature(
  temperature: number,
  unit: TemperatureUnit,
): string {
  const value = convertTemperature(temperature, unit);
  const symbol = unit === "fahrenheit" ? "°F" : "°C";

  return `${value}${symbol}`;
}
