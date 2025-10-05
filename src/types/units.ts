export const SYSTEM_UNITS = ["metric" , "imperial"] as const;
export const TEMPERATURE_UNITS = ["celsius", "fahrenheit"] as const;
export const WIND_UNITS = ["kmh", "mph"] as const;
export const PRECIP_UNITS = ["mm", "in"] as const;

export type SystemUnit = typeof SYSTEM_UNITS[number]
export type TemperatureUnit = typeof TEMPERATURE_UNITS[number];
export type WindUnit = typeof WIND_UNITS[number];
export type PrecipUnit = typeof PRECIP_UNITS[number];

export type Units = {
  system: SystemUnit;
  temperature: TemperatureUnit;
  wind: WindUnit;
  precipitation: PrecipUnit;
};