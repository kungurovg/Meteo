import { beforeEach, describe, expect, it } from "vitest";
import { useAppStore } from "./use-app-store";

beforeEach(() => {
  useAppStore.setState({
    favorites: [],
    history: [],
    temperatureUnit: "celsius",
  });
});

describe("favorites", () => {
  it("adds a city to favorites", () => {
    useAppStore.getState().addFavorite({
      name: "London",
      lat: 51.5072,
      lon: -0.1276,
      country: "GB",
    });

    const favorites = useAppStore.getState().favorites;

    expect(favorites).toHaveLength(1);
    expect(favorites[0].name).toBe("London");
  });

  it("does not add the same city twice", () => {
    const city = {
      name: "London",
      lat: 51.5072,
      lon: -0.1276,
      country: "GB",
    };

    useAppStore.getState().addFavorite(city);
    useAppStore.getState().addFavorite(city);

    expect(useAppStore.getState().favorites).toHaveLength(1);
  });

  it("removes a city from favorites", () => {
    useAppStore.getState().addFavorite({
      name: "London",
      lat: 51.5072,
      lon: -0.1276,
      country: "GB",
    });

    useAppStore.getState().removeFavorite("51.5072--0.1276");

    expect(useAppStore.getState().favorites).toHaveLength(0);
  });

  it("checks whether a city is a favorite", () => {
    useAppStore.getState().addFavorite({
      name: "London",
      lat: 51.5072,
      lon: -0.1276,
      country: "GB",
    });

    expect(useAppStore.getState().isFavorite(51.5072, -0.1276)).toBe(true);
    expect(useAppStore.getState().isFavorite(48.8566, 2.3522)).toBe(false);
  });
});

describe("temperature unit", () => {
  it("changes the temperature unit", () => {
    useAppStore.getState().setTemperatureUnit("fahrenheit");

    expect(useAppStore.getState().temperatureUnit).toBe("fahrenheit");
  });
});

describe("search history", () => {
  it("adds a city to search history", () => {
    useAppStore.getState().addToHistory({
      query: "London",
      name: "London",
      lat: 51.5072,
      lon: -0.1276,
      country: "GB",
    });

    expect(useAppStore.getState().history).toHaveLength(1);
    expect(useAppStore.getState().history[0].name).toBe("London");
  });

  it("clears search history", () => {
    useAppStore.getState().addToHistory({
      query: "London",
      name: "London",
      lat: 51.5072,
      lon: -0.1276,
      country: "GB",
    });

    useAppStore.getState().clearHistory();

    expect(useAppStore.getState().history).toHaveLength(0);
  });
});
