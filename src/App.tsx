import './App.css'
import { useState } from 'react';
import Header from './components/Header';
import WeatherCard from './components/WeatherCard.tsx'
import WeatherGrid from './components/WeatherGrid.tsx'
import iconSearch from './assets/images/icon-search.svg';
import DailyForecast from './components/DailyForecastList.tsx';
import HourlyForecast from './components/HourlyForecast.tsx';
import type { Units } from './types/units.ts';
// import { weatherIcons } from './utils/weatherIcons';

export interface DailyForecastData {
    date: string;
    minTemp: number;
    maxTemp: number;
    weatherCode: number;
    // icon: string;
}

export interface HourlyForecastData {
    time: string;
    temperature: number;
    weatherCode: number;
    // icon: string;
}
interface WeatherData {
  city: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  wind: number;
  precipitation: number;
  date: string;
  dailyForecast?: DailyForecastData[];
  hourlyForecast?: HourlyForecastData[];
};
function App() {
  
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [units, setUnits] = useState<Units>({
    system : "metric",
    temperature: "celsius",
    wind: "kmh",
    precipitation : "mm",
  })



  const fetchGeocode = async () => {
    try{
      const geocodeUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=10&language=en&format=json`;
      const geoResponse = await fetch(geocodeUrl);
     // console.log(geoResponse);
      if(!geoResponse.ok){
        throw new Error("City not found");
      }

      const geoData = await geoResponse.json();
     // console.log(geoData);
   
      const {longitude, latitude, name} = geoData.results[0];
    //  console.log(longitude, latitude, name);

      const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_min,temperature_2m_max,weather_code&hourly=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,wind_speed_10m,rain,snowfall,showers,weather_code&current=temperature_2m,relative_humidity_2m,apparent_temperature,rain,showers,snowfall,precipitation,wind_speed_10m`;
      const weatherResponse = await fetch(url);
      if(!weatherResponse.ok){
        throw new Error("Weather data not found");
      }
      const weatherData = await weatherResponse.json();
      console.log(weatherData);
      // const code = weatherData.current.weather_code;
   //   console.log(code);

      const current = weatherData.current;
      console.log(current);

      setWeather({
        city: name,
        temperature: current.temperature_2m,
        feelsLike : current.apparent_temperature,
        wind : current.wind_speed_10m,
        humidity : current.relative_humidity_2m,
        precipitation : weatherData.hourly.precipitation[0],
        date: new Date().toLocaleDateString(),
        dailyForecast: weatherData.daily.time.map((date: string, index: number) => ({
          date: new Date(date).toLocaleDateString("en-US", 
            { weekday: 'short' }),
          minTemp: weatherData.daily.temperature_2m_min[index],
          maxTemp: weatherData.daily.temperature_2m_max[index],
          weatherCode: weatherData.daily.weather_code[index],
          // icon: weatherIcons[weatherData.daily.weather_code[index]] || "/icons/sunny.png",
        })),
        hourlyForecast: weatherData.hourly.time.map((time: string, index: number) => ({
          time,
          temperature: Math.round(weatherData.hourly.temperature_2m[index]),
          weatherCode: weatherData.hourly.weather_code[index],
          // icon: weatherIcons[weatherData.hourly.weather_code[index]] || "/icons/sunny.png",
        })),
      });
      
    } catch (error) {
      console.error("Error fetching geocode:", error);
      
    }
    
  };

  return (
       <div>
      <Header units={units} onUpdateUnits={setUnits} />

      <h1 className="text-white text-center text-5xl font-bold">
        How's the Sky Looking Today?
      </h1>

      <div className="flex justify-center">
       <div className='flex flex-row items-center '>
        <div className='relative'>
          {city === "" && (
         <img src={iconSearch} alt="Search" 
         className="mt-3 absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4" 
         />
          )}
        <input
          
          type="text"
          placeholder="       Search for a place..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="mt-5 p-2 rounded text-black bg-[hsl(243,23%,24%)]"
        />
        </div>
        </div>
        <button
          onClick={fetchGeocode}
          className="mt-5 ml-2 px-4 py-2 rounded bg-[hsl(233,67%,56%)] text-white font-semibold hover:bg-blue-600 transition-colors"
        >
          Search
        </button>
      </div>

      {weather && (
        <div className='flex flex-col md:flex-row gap-6 mt-6 p-12'>
          <div className='flex flex-col md:w-[80%]'>
          <WeatherCard
            city={weather.city}
            date={weather.date}
            temperature={weather.temperature}
            unit={units.temperature}
            // icon={"/icons/sunny.png"} // placeholder
          />

          <WeatherGrid
              feelsLike={weather.feelsLike}
              humidity={weather.humidity}
              wind={weather.wind}
              precipitation={weather.precipitation} 
              units={
                units
              }          />
        {weather.dailyForecast && (
           <DailyForecast data={weather.dailyForecast} units={units}  />
        )}
</div>
<div className='flex flex-col items-center w-full md:w-1/3'>
        {weather.hourlyForecast && (
           <HourlyForecast data={weather.hourlyForecast} units={units} />
        )}
         </div>
        </div>
      )}
    </div>
  );
}
export default App;

