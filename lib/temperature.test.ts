import { describe, expect, it } from "vitest";
import { convertTemperature, formatTemperature } from "./temperature";

describe("convertTemperature", () => {
  it("converts 0°C to 32°F", () => {
    expect(convertTemperature(0, "fahrenheit")).toBe(32);
  });

  it("converts 100°C to 212°F", () => {
    expect(convertTemperature(100, "fahrenheit")).toBe(212);
  });

  it("rounds Celsius to the nearest integer", () => {
    expect(convertTemperature(20.4, "celsius")).toBe(20);
  });
});

describe("formatTemperature", () => {
  it("formats Fahrenheit correctly", () => {
    expect(formatTemperature(0, "fahrenheit")).toBe("32°F");
  });

  it("formats Celsius correctly", () => {
    expect(formatTemperature(20, "celsius")).toBe("20°C");
  });
});
