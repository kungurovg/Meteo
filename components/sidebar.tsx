"use client";

import {
  LayoutDashboard,
  MapPin,
  CalendarDays,
  Settings,
  CloudSun,
} from "lucide-react";

const navigation = [
  {
    label: "Обзор",
    icon: LayoutDashboard,
    href: "#dashboard",
  },
  {
    label: "Города",
    icon: MapPin,
    href: "#favorites",
  },
  {
    label: "Прогноз",
    icon: CalendarDays,
    href: "#forecast",
  },
  {
    label: "Настройки",
    icon: Settings,
    href: "#settings",
  },
];

export function Sidebar() {
  return (
    <>
      {/* Боковая панель для планшетов и компьютеров */}
      <aside className="sticky top-5 hidden h-[calc(100vh-40px)] w-19 shrink-0 flex-col items-center rounded-[28px] border border-border bg-card px-3 py-5 md:flex">
        <a
          href="#dashboard"
          aria-label="Meteo — главная"
          className="mb-9 flex flex-col items-center gap-2"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15">
            <CloudSun className="h-6 w-6 text-primary" />
          </div>
          <span className="text-xs font-semibold tracking-wide">Meteo</span>
        </a>

        <nav className="flex w-full flex-1 flex-col items-center gap-3">
          {navigation.map((item, index) => {
            const Icon = item.icon;
            const active = index === 0;

            return (
              <a
                key={item.label}
                href={item.href}
                title={item.label}
                aria-label={item.label}
                className={`relative flex h-12 w-full items-center justify-center rounded-xl transition-colors ${
                  active
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {active && (
                  <span className="absolute left-0 top-2 h-8 w-1 rounded-r-full bg-primary" />
                )}
                <Icon className="h-5 w-5" />
              </a>
            );
          })}
        </nav>

        <div className="mt-6 flex h-11 w-11 items-center justify-center rounded-full bg-muted">
          <span className="text-sm font-bold text-primary">K</span>
        </div>
      </aside>

      {/* Нижняя панель для телефонов */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t border-border bg-card/95 px-2 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur-xl md:hidden">
        {navigation
          .filter((item) => item.label !== "Настройки")
          .map((item, index) => {
            const Icon = item.icon;
            const active = index === 0;

            return (
              <a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                className={`flex min-w-0 flex-1 flex-col items-center gap-1 rounded-xl py-2 text-xs transition-colors ${
                  active ? "text-primary" : "text-muted-foreground"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </a>
            );
          })}
      </nav>
    </>
  );
}
