import { useEffect, useState } from "react";

export function useLocalWeather(city) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  useEffect(() => {
    async function fetchWeatherByCity() {
      try {
        const response = await fetch(
          `https://api.hgbrasil.com/weather?format=json-cors&key=${API_KEY}&city_name=${city}`
        );

        const data = await response.json();

        if (data.results) {
          setWeather(data.results);
        } else {
          setError("Erro ao buscar cidade");
        }
      } catch (error) {
        setError("Erro na requisição");
      } finally {
        setLoading(false);
      }
    }

    async function fetchWeatherByCoords(lat, lon) {
      try {
        const response = await fetch(
          `https://api.hgbrasil.com/weather?format=json-cors&key=${API_KEY}&lat=${lat}&lon=${lon}`
        );

        const data = await response.json();

        if (data.results) {
          setWeather(data.results);
        } else {
          setError("Erro ao buscar localização");
        }
      } catch (error) {
        setError("Erro na requisição");
      } finally {
        setLoading(false);
      }
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        fetchWeatherByCoords(latitude, longitude);
      },
      () => {
        fetchWeatherByCity();
      }
    );
  }, [city]);

  return { weather, loading, error };
}