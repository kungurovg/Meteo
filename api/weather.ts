import type {
  Coordinates,
  GeocodingResponse,
  WeatherData,
  ForecastData,
} from "./types";

class WeatherAPI {
  private async fetchData<T>(url: string): Promise<T> {
    let response: Response;

    try {
      response = await fetch(url);
    } catch {
      throw new Error(
        "Не удалось подключиться к серверу. Проверьте интернет-соединение.",
      );
    }

    const data = (await response.json().catch(() => null)) as {
      message?: string;
    } | null;

    if (!response.ok) {
      const statusMessages: Record<number, string> = {
        401: "Ошибка авторизации OpenWeather. Проверьте API-ключ.",
        404: "Запрашиваемые погодные данные не найдены.",
        429: "Слишком много запросов. Попробуйте немного позже.",
        500: "Ошибка сервера погоды. Попробуйте позже.",
        502: "Сервер погоды временно недоступен.",
        503: "Сервис погоды временно недоступен.",
      };

      throw new Error(
        data?.message ||
          statusMessages[response.status] ||
          `Не удалось загрузить данные. Код ошибки: ${response.status}`,
      );
    }

    if (!data) {
      throw new Error("Сервер вернул некорректный ответ.");
    }

    return data as T;
  }

  async getCurrentWeather(coordinates: Coordinates): Promise<WeatherData> {
    const params = new URLSearchParams({
      lat: String(coordinates.lat),
      lon: String(coordinates.lon),
      units: "metric",
    });

    return this.fetchData<WeatherData>(`/api/weather/weather?${params}`);
  }

  async getForecast(coordinates: Coordinates): Promise<ForecastData> {
    const params = new URLSearchParams({
      lat: String(coordinates.lat),
      lon: String(coordinates.lon),
      units: "metric",
    });

    return this.fetchData<ForecastData>(`/api/weather/forecast?${params}`);
  }

  async reverseGeocode(coordinates: Coordinates): Promise<GeocodingResponse[]> {
    const params = new URLSearchParams({
      lat: String(coordinates.lat),
      lon: String(coordinates.lon),
      limit: "1",
    });

    return this.fetchData<GeocodingResponse[]>(
      `/api/weather/geo/reverse?${params}`,
    );
  }

  async searchLocations(query: string): Promise<GeocodingResponse[]> {
    const params = new URLSearchParams({
      q: query,
      limit: "5",
    });

    return this.fetchData<GeocodingResponse[]>(
      `/api/weather/geo/direct?${params}`,
    );
  }
}

export const weatherAPI = new WeatherAPI();
