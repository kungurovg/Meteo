import { describe, expect, it } from "vitest";
import { GET } from "./route";

describe("Weather API", () => {
  it("возвращает 500, если API-ключ отсутствует", async () => {
    const originalApiKey = process.env.OPENWEATHER_API_KEY;

    delete process.env.OPENWEATHER_API_KEY;

    try {
      const request = new Request("http://localhost:3000/api/weather/weather");

      const response = await GET(request, {
        params: Promise.resolve({ path: ["weather"] }),
      });

      expect(response.status).toBe(500);

      const data = await response.json();

      expect(data).toEqual({
        message: "OpenWeather API key is missing",
      });
    } finally {
      if (originalApiKey === undefined) {
        delete process.env.OPENWEATHER_API_KEY;
      } else {
        process.env.OPENWEATHER_API_KEY = originalApiKey;
      }
    }
  });

  it("возвращает 404 для запрещённого endpoint", async () => {
    const request = new Request("http://localhost:3000/api/weather/unknown");

    const response = await GET(request, {
      params: Promise.resolve({ path: ["unknown"] }),
    });

    expect(response.status).toBe(404);

    const data = await response.json();

    expect(data).toEqual({
      message: "Endpoint not allowed",
    });
  });
});
