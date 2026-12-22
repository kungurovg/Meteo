"use client";

import { AlertCircle, RefreshCw } from "lucide-react";

interface WeatherErrorProps {
  message?: string;
  onRetry: () => void;
}

export function WeatherError({ message, onRetry }: WeatherErrorProps) {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <div className="rounded-2xl bg-muted p-5">
        <AlertCircle className="h-10 w-10 text-destructive" />
      </div>

      <h2 className="mt-5 text-2xl font-bold">Не удалось загрузить погоду</h2>

      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        {message || "Проверьте подключение к интернету и попробуйте ещё раз."}
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-6 flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        <RefreshCw className="h-4 w-4" />
        Попробовать снова
      </button>
    </main>
  );
}
