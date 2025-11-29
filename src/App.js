import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";

function App() {
  const [data, setData] = useState("");
  const [name, setName] = useState("");
  const apiKey = "ec26733f92564a79b2d160052252911";
  const handleSearch = async () => {
    try {
      const res = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${name}`
      );
      // if (res.status == 200)
      if (res.ok) {
        const data = await res.json();
        setData(data);
      } else {
        alert("Failed to fetch weather data");
      }
    } catch (e) {
      console.log(e);
    }
  };
  console.log(data);
  return (
    <div className="app">
      <div className="input-continer">
        <input
          onChange={(e) => {
            setName(e.target.value);
          }}
        />
        <button onClick={() => handleSearch()}>Search</button>
      </div>
      {data ? (
        <div className="weather-cards">
          <div className="weather-card">
            <h3>Temprature</h3>
            {data.current.temp_c}°C
          </div>
          <div className="weather-card">
            <h3>Humidity</h3>
            {data.current.humidity}%
          </div>
          <div className="weather-card">
            <h3>Condition</h3>
            {data.current.condition.text}
          </div>
          <div className="weather-card">
            <h3>Wind Speed</h3>
            {data.current.wind_kph} kph
          </div>
        </div>
      ) : (
        <p>Loading data...</p>
      )}
    </div>
  );
}

export default App;
