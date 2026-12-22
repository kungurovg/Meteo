const BASE_URL = "https://api.openweathermap.org";

const ENDPOINTS: Record<string, string> = {
  weather: "/data/2.5/weather",
  forecast: "/data/2.5/forecast",
  "geo/direct": "/geo/1.0/direct",
  "geo/reverse": "/geo/1.0/reverse",
};

export async function GET(
  request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  try {
    const { path } = await params;
    const endpoint = path.join("/");

    const apiPath = ENDPOINTS[endpoint];

    if (!apiPath) {
      return Response.json(
        { message: "Endpoint not allowed" },
        { status: 404 },
      );
    }

    const apiKey = process.env.OPENWEATHER_API_KEY;

    if (!apiKey) {
      return Response.json(
        { message: "OpenWeather API key is missing" },
        { status: 500 },
      );
    }

    const incomingUrl = new URL(request.url);
    const searchParams = new URLSearchParams(incomingUrl.searchParams);

    searchParams.set("appid", apiKey);

    const apiUrl = `${BASE_URL}${apiPath}?${searchParams}`;

    const response = await fetch(apiUrl, {
      cache: "no-store",
    });

    const data = await response.json();

    return Response.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Weather API error:", error);

    return Response.json(
      { message: "Failed to fetch weather data" },
      { status: 500 },
    );
  }
}
