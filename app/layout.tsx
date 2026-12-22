import type { Metadata } from "next";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Meteo — прогноз погоды",
    template: "%s | WeatherNow",
  },

  description:
    "Meteo — современное приложение прогноза погоды. Узнавайте текущую температуру, смотрите почасовой прогноз и погоду на ближайшие 5 дней в любом городе.",

  applicationName: "Meteo",

  keywords: [
    "Meteo",
    "погода",
    "прогноз погоды",
    "погода сегодня",
    "погода на 5 дней",
    "температура",
    "weather app",
  ],

  openGraph: {
    title: "Meteo — прогноз погоды",
    description:
      "Удобный прогноз погоды в любом городе. Текущая температура, почасовой прогноз и погода на 5 дней.",
    siteName: "Meteo",
    type: "website",
    locale: "ru_RU",
  },

  twitter: {
    card: "summary_large_image",
    title: "WeatherNow — прогноз погоды",
    description:
      "Современное приложение прогноза погоды с удобным интерфейсом.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
