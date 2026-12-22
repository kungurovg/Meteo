import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { WindCard } from "./wind-card";
import type { WeatherData } from "../api/types";

const mockWeather = {
  wind: {
    speed: 5.5,
    deg: 90,
    gust: 8.2,
  },
} as WeatherData;

describe("WindCard", () => {
  it("правильно определяет северо-восточное направление", () => {
    const weather = {
      wind: {
        speed: 4.0,
        deg: 45,
      },
    } as WeatherData;

    render(<WindCard weather={weather} />);

    expect(screen.getByText("СВ")).toBeInTheDocument();
  });
  it("использует северное направление, если градусы не указаны", () => {
    const weatherWithoutDirection = {
      wind: {
        speed: 2.5,
      },
    } as WeatherData;

    render(<WindCard weather={weatherWithoutDirection} />);

    expect(screen.getByText("С")).toBeInTheDocument();
    expect(screen.getByText("0°")).toBeInTheDocument();
  });
  it("отображает скорость ветра", () => {
    render(<WindCard weather={mockWeather} />);

    expect(screen.getByText("5.5")).toBeInTheDocument();
    expect(screen.getByText("Скорость ветра")).toBeInTheDocument();
  });

  it("отображает направление ветра", () => {
    render(<WindCard weather={mockWeather} />);

    expect(screen.getByText("В")).toBeInTheDocument();
  });

  it("отображает градусы направления ветра", () => {
    render(<WindCard weather={mockWeather} />);

    expect(screen.getByText("90°")).toBeInTheDocument();
  });

  it("отображает порывы ветра", () => {
    render(<WindCard weather={mockWeather} />);

    expect(screen.getByText("Порывы ветра: 8.2 м/с")).toBeInTheDocument();
  });

  it("не отображает порывы, если их нет", () => {
    const weatherWithoutGust = {
      wind: {
        speed: 3.2,
        deg: 180,
      },
    } as WeatherData;

    render(<WindCard weather={weatherWithoutGust} />);

    expect(screen.queryByText(/Порывы ветра/)).not.toBeInTheDocument();
  });
});
