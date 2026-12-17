import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState, useEffect, useCallback } from "react";

const API_URL = "https://api.openweathermap.org/data/2.5/weather";
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export default function WeatherApp() {
    const [currentCity, setCurrentCity] = useState("Delhi");
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Delhi",
        temp: 10.5,
        feelsLike: 9.7,
        tempMin: 9.2,
        tempMax: 19.5,
        humidity: 85,
        weather: "Haze",
        lastUpdated: "Loading..."
    });

    const fetchWeather = useCallback(async (city) => {
        let response = await fetch(`${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);
        let jsonResponse = await response.json();
        if (!response.ok) {
            throw new Error(jsonResponse.message || "City not found");
        }
        let result = {
            city: jsonResponse.name,
            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feelsLike: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0].description,
            lastUpdated: new Date(jsonResponse.dt * 1000).toLocaleTimeString()
        };
        setWeatherInfo(result);
        return result;
    }, []);

    useEffect(() => {
        fetchWeather("Delhi").catch(console.error);
    }, [fetchWeather]);

    useEffect(() => {
        const interval = setInterval(() => {
            fetchWeather(currentCity).catch(console.error);
        }, 5 * 60 * 1000);
        return () => clearInterval(interval);
    }, [currentCity, fetchWeather]);

    const handleCitySearch = async (city) => {
        let result = await fetchWeather(city);
        setCurrentCity(result.city);
    };

    return (
        <div style={{ textAlign: "center" }}>
            <h1>Weather Widget</h1>
            <SearchBox onSearch={handleCitySearch} />
            <InfoBox info={weatherInfo} />
        </div>
    );
}