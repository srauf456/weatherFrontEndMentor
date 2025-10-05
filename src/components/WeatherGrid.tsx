import { convertTemp, convertWind } from "../utils/conversion";
import type { Units} from "../types/units"
import { convertPrecip } from "../utils/conversion";

type WeatherGridProps = {
  feelsLike: number;
  humidity: number;
  wind: number;
  precipitation: number;
  units: Units;
};

const WeatherGrid: React.FC<WeatherGridProps> = ({ feelsLike, humidity, wind, precipitation, units }) => {
  const windSpeed = convertWind(wind, units.wind);
  const precip = convertPrecip(precipitation, units.precipitation);
  const temp = convertTemp(feelsLike, units.temperature);
  
  
  const stats = [
    { label: "Feels Like", value: `${temp}°` },
    { label: "Humidity", value: `${humidity}%` },
    { label: "Wind", value: `${windSpeed} ${units.wind === "kmh" ? "km/h" : "mph"}` },
    { label: "Precipitation", value: `${precip} ${units.precipitation=== "mm"? "mm" : "in"}` },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
      {stats.map((s, i) => (
        <div
          key={i}
          className="bg-[hsl(243,23%,24%)] text-white p-4 rounded-lg text-center break-words min-w-0"
        >
          <p className="font-semibold">{s.label}</p>
          <p className="text-3xl md:text-2xl">{s.value}</p>
        </div>
      ))}
    </div>
  );
};

export default WeatherGrid;