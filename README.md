# Meteo — Weather Application

A weather application built with Next.js, React, and TypeScript. It uses the OpenWeather API to retrieve weather data.

## Features

- Search for cities and retrieve weather information.
- Save and manage favorite cities.
- View recent search history.
- Switch between Celsius and Fahrenheit.
- Toggle between light and dark themes.
- View wind speed and direction.
- Access weather data through a dedicated API route.

## Tech Stack

- **Next.js** — React framework
- **React** — UI library
- **TypeScript** — static typing
- **Tailwind CSS** — styling
- **Zustand** — state management
- **TanStack Query** — server state and data fetching
- **Recharts** — charts and data visualization
- **Lucide React** — icons
- **Vitest** — testing
- **React Testing Library** — component testing
- **OpenWeather API** — weather data

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd klimate-next
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
OPENWEATHER_API_KEY=your_api_key
```

Get an API key from [OpenWeather](https://openweathermap.org/api).

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Testing

Run tests in watch mode:

```bash
npm test
```

Run all tests once:

```bash
npm run test:run
```

## Production Build

```bash
npm run build
npm start
```

## Project Structure

```text
app/                  # Next.js pages and API routes
components/           # React components
lib/                  # Utility functions
stores/               # Zustand state management
```

## Environment Variables

| Variable              | Description                           |
| --------------------- | ------------------------------------- |
| `OPENWEATHER_API_KEY` | API key used to retrieve weather data |

## Author

Created as a portfolio project to practice modern frontend development with React, Next.js, and TypeScript.
