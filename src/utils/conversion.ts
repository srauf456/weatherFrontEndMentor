import type {  TemperatureUnit } from "../types/units";
import type { WindUnit } from "../types/units";
import type { PrecipUnit } from "../types/units";
export function convertTemp(value : number, to: TemperatureUnit) : number {
    if (to === "celsius") {
    return Math.round(value); // no conversion
  } else if(to === "fahrenheit"){
  return Math.round((value * 9) / 5 + 32); // C → F
} 
return value;
}


export function convertWind(value : number, to: WindUnit) : number{
   

    if (to === "kmh") {
    return value; // no conversion
  } else if(to === "mph"){
  return Math.round((value / 1.609)); // kmh → mph
} 
return value;
};

export function convertPrecip(value : number, to: PrecipUnit) : number{
if(to === "mm"){
  return value;
} else if(to === "in"){
  return (value / 25.4);
}
return value;
}