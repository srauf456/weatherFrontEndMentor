import React from "react";
import { convertTemp} from "../utils/conversion"
import type { TemperatureUnit } from "../types/units";
// import bigWeatherBg from '../assets/images/bg-today-large.svg'

type WeatherCardProps = {
    city: string;
    date: string |Date;
    temperature: number;
    unit: TemperatureUnit;
    // icon: string;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ city, date, temperature, unit }) => {
     const temp = convertTemp(
        temperature,
        unit
    );
   const formatDate = new Date(date).toLocaleDateString("en-US",
     { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' });
   
    
    return (
        <div className="bg-[url('assets/images/bg-today-large.svg')] bg-cover bg-center bg-no-repeat text-white p-8 rounded-lg">
            <div className="flex justify-between mb-4">
            <div className="flex flex-col">
            <p className="text-xl font-bold">{city}</p>
            {/* <img src={icon} alt={city} /> */}
            <h3 className="text-lg">{formatDate}</h3>
            </div>
          
            <p className="text-5xl">{temp}°{unit === "celsius" ? "C" : "F"}</p>
           
            </div>
        </div>
    );
};
 
export default WeatherCard;
