import React from "react";
import { useState } from "react";
import { useMemo } from "react";
import type { HourlyForecastData } from "../App";
import { weatherIcons } from "../utils/weatherIcons";
import type { Units } from "../types/units";
import { convertTemp } from "../utils/conversion";
interface HourlyForecastProps {
    data: HourlyForecastData[],
    units: Units;
}


const HourlyForecast: React.FC<HourlyForecastProps> = ({ data, units }) => {
  const formatTemp = (value: number, units: Units) => {
    return units.temperature === "celsius"
      ? `${value.toFixed(0)}°C`
      : `${convertTemp(value, "fahrenheit").toFixed(0)}°F`;
  };  
  
  const days = useMemo(() => {
    if (!data || data.length===0) return [];
    // map each timestamp -> human-friendly date string, then dedupe with Set
    const dayStrings = data.map((t) =>
      new Date(t.time).toLocaleDateString("en-US", {
        weekday: "long",
      })
    );

      return Array.from(new Set(dayStrings));
  }, [data]);

    const [selectedDay, setSelectedDay] = useState<string | undefined>(days[0]);
  //    React.useEffect(() => {
  //   if (!selectedDay && days.length > 0) setSelectedDay(days[0]);
  //   // if selectedDay is not in the new days list, reset to first day
  //   if (selectedDay && !days.includes(selectedDay) && days.length > 0) {
  //     setSelectedDay(days[0]);
  //   }
  // }, [days, selectedDay]);

  const filteredHours = useMemo(() => {
    if(!selectedDay) return [];
    return data.filter((hour) => {
  const dayString = new Date(hour.time).toLocaleDateString("en-US", {
    weekday: "long",
  });
  return dayString === selectedDay;
});
  }, [data, selectedDay]);
    return (
        <div className="bg-[hsl(243,23%,24%)] p-4 rounded w-full">
            <div className="p-4 rounded w-full"> 
              <div className="flex justify-between items-center gap-2">
              <h2 className="text-white text-2xl font-bold mb-4">Hourly Forecast</h2>
            
                <select
        value={selectedDay}
        onChange={(e) => setSelectedDay(e.target.value)}
        className="mb-4  p-2 rounded text-white bg-[hsl(243,23%,30%)]"
      >
        {days.map((day) => (
          <option key={day} value={day} >
            {day}
          </option>
        ))}
      </select>

      
      </div>
            <div className="grid-cols-7 md:grid-cols-4 gap-4 ">
                  {/* Dropdown for selecting day */}
   

      
      {/* Hourly list: iterate through hours and show those that match selectedDay */}
      <div className="space-y-2 max-h-80 overflow-y-auto text-white ">
        {filteredHours.map((t, i) => {
         const weatherCode = t.weatherCode;
         const weatherIcon = weatherIcons[weatherCode] || "☀️";
          // a) convert timestamp to a date object
          const date = new Date(t.time);

          // b) create the same day string format used in the dropdown
          const dayString = date.toLocaleDateString("en-US", {
            weekday: "long",
          });

          // c) skip hours not belonging to the selected day
          if (dayString !== selectedDay) return null;

          // d) formatted time (e.g., "2:00 PM")
          const timeLabel = date.toLocaleTimeString([], {
            hour: "numeric"
          });

          // e) get temperature for this hour (same index in temperature_2m)
          const temp = data[i].temperature;

           return (
            <div
              key={i}
              className="flex justify-between items-center  bg-[hsl(243,23%,30%)] p-2 rounded-lg border border-gray-700 lg:text-xl md:text-lg"
            >
              <div className="flex items-center">
              <img src={weatherIcon} alt="Weather Icon" className="w-16 h-16" />
              <span>{timeLabel}</span>
              </div>
              <span>{formatTemp(temp,units)}</span>
            </div>
          );
        })}
      </div>
    </div>
            </div>
        </div>
            );
};
 export default HourlyForecast;    