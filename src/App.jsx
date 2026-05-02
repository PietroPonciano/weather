import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import "./App.css";
import { useState, useEffect } from 'react'
import { CardPrev } from "./components/CardPrev";
import { LoaderCircle } from 'lucide-react'
import { useLocalWeather } from './hooks/useLocalWeather'


function App() {
  const [city, setCity] = useState("São Paulo")
  const { weather, loading, error } = useLocalWeather(city);


  function MudarCidade(city) {
    setCity(city)
  }

  function formatHour(time) {
    const [hour, minutePart] = time.split(":");
    const minute = minutePart.slice(0, 2);
    const period = minutePart.slice(3).toLowerCase(); // am / pm

    let h = parseInt(hour);

    if (period === "pm" && h !== 12) h += 12;
    if (period === "am" && h === 12) h = 0;

    return `${h.toString().padStart(2, "0")}:${minute}`;
  }

  return (
    <div className="app-container">
      <SearchBar onSearch={MudarCidade} />
      {loading ? (
        <>
          <LoaderCircle className="spin" />
          <p>Carregando...</p>
        </>
      ) : weather && (
        <>
          <div className="titulo-cidade">
            <h1>{weather.city}</h1>
            <p>Nascer do sol: {formatHour(weather.sunrise)} | Pôr do sol: {formatHour(weather.sunset)}</p>
          </div>

          <WeatherCard weather={weather} />
          <CardPrev weather={weather} />
        </>
      )}



    </div>
  );
}

export default App;
