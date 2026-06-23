"use client";

import { useState } from "react";
import { FaSearch } from "react-icons/fa";

export default function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY;

  const fetchWeather = async () => {
    if (!city) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );

      const data = await res.json();

      if (data.cod !== 200) {
        setError(data.message || "City not found");
        setLoading(false);
        return;
      }

      setWeather(data);
    } catch {
      setError("Something went wrong!");
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-4 
    bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">

      <div className="w-full max-w-md">

        {/* CARD */}
        <div className="bg-white/10 backdrop-blur-2xl border border-white/20 
        rounded-3xl shadow-2xl p-6">

          {/* TITLE */}
          <h1 className="text-center text-3xl font-bold text-white mb-2">
            Weather Dashboard
          </h1>

          <p className="text-center text-gray-300 text-sm mb-6">
            Get real-time weather updates
          </p>

          {/* SEARCH */}
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="Enter city..."
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="flex-1 p-3 rounded-xl bg-black/30 text-white outline-none border border-white/10 focus:border-blue-400"
            />

            <button
              onClick={fetchWeather}
              className="bg-blue-500 hover:bg-blue-600 transition p-3 rounded-xl text-white"
            >
              <FaSearch />
            </button>
          </div>

          {/* LOADING */}
          {loading && (
            <p className="text-center text-white animate-pulse">
              Fetching weather...
            </p>
          )}

          {/* ERROR */}
          {error && (
            <p className="text-center text-red-400 font-medium">
              {error}
            </p>
          )}

          {/* WEATHER RESULT */}
          {weather && (
            <div className="mt-6 text-center text-white">

              {/* CITY */}
              <h2 className="text-2xl font-semibold">
                {weather.name}, {weather.sys.country}
              </h2>

              {/* TEMP */}
              <div className="text-6xl font-bold mt-4">
                {Math.round(weather.main.temp)}°C
              </div>

              {/* CONDITION */}
              <p className="capitalize text-gray-300 mt-2">
                {weather.weather[0].description}
              </p>

              {/* DETAILS CARDS */}
              <div className="grid grid-cols-2 gap-3 mt-6">

                <div className="bg-white/10 p-3 rounded-xl">
                  <p className="text-xs text-gray-300">Humidity</p>
                  <p className="text-lg font-semibold">
                    {weather.main.humidity}%
                  </p>
                </div>

                <div className="bg-white/10 p-3 rounded-xl">
                  <p className="text-xs text-gray-300">Wind</p>
                  <p className="text-lg font-semibold">
                    {weather.wind.speed} m/s
                  </p>
                </div>

                <div className="bg-white/10 p-3 rounded-xl col-span-2">
                  <p className="text-xs text-gray-300">Feels Like</p>
                  <p className="text-lg font-semibold">
                    {Math.round(weather.main.feels_like)}°C
                  </p>
                </div>

              </div>
            </div>
          )}

        </div>
      </div>
    </main>
  );
}