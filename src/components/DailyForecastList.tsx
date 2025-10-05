import React from "react";
import type { DailyForecastData } from "../App";
import { weatherIcons } from "../utils/weatherIcons";
import type { Units } from "../types/units";
import { convertTemp } from "../utils/conversion";

interface DailyForecastProps {
    data: DailyForecastData[];
    units: Units;
}

const DailyForecastList: React.FC<DailyForecastProps> = ({ data, units }) => {
   const formatTemp = (value: number, units: Units) => {
    
    return units.temperature === "celsius"
        ? `${value.toFixed(0)}°C`
        : `${convertTemp(value, "fahrenheit").toFixed(0)}°F`;
    
    };

    return (
        <div>
            <h2 className="text-white text-2xl font-bold pb-6 pt-6">Daily Forecast</h2>
            <div className="grid grid-cols-2 gap-4 mt-4 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-7">
                {/* Render daily forecast items here */}
                {data.map((forecast) => {
                    const icon = weatherIcons[forecast.weatherCode] || "/icons/sunny.png";
                    return (
                        <div key={forecast.date} className="bg-[hsl(243,23%,24%)] p-4 rounded flex flex-col items-center text-center">
                            <h3 className="text-white text-xl font-semibold">{forecast.date}</h3>
                            <img src={icon} alt="Weather Icon" className="w-16 h-16" />
                            <div className="flex space-between gap-4">
                            <p className="text-white">{formatTemp(forecast.minTemp, units)}</p>
                            <p className="text-white">{formatTemp(forecast.maxTemp, units)}</p>
</div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default DailyForecastList;
