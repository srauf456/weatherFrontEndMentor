import { Menu, MenuButton, MenuItem, MenuItems, MenuSection, MenuHeading } from '@headlessui/react'
import { ChevronDownIcon } from '@heroicons/react/20/solid'
import unitsLogo from '../assets/images/icon-units.svg';
import type React from 'react';
import type { Units } from '../types/units';
 interface DropdownProps {
  units: Units;
  onUpdateUnits: React.Dispatch<React.SetStateAction<Units>>;
} 

const Dropdown: React.FC<DropdownProps> = ({ onUpdateUnits }) => {
  
const handleUnits = (type: string, value: string) => {
  onUpdateUnits((prev) => {
      if (type === "system") {
      if (value === "imperial") {
        return {
          ...prev,
          
          system: "imperial",
          temperature: "fahrenheit",
          wind: "mph",
          precipitation: "in",
        };
      } else {
        return {
          ...prev,
          system: "metric",
          temperature: "celsius",
          wind: "kmh",
          precipitation: "mm",
        };
      }
    }
    return{
    ...prev,
    [type]: value,
    };
});
  //  console.log(value);
};


  return (

    <Menu as="div" className="relative inline-block bg-[hsl(243,27%,20%)] " id="units">    
    
      <MenuButton className="inline-flex w-full justify-center gap-x-1.5 rounded-md text-white bg-[hsl(243,27%,20%)] px-3 py-2 text-sm font-semibold  shadow-xs inset-ring-1 hover:bg-gray-900">
        <img src={unitsLogo} alt="Units"/>
        Units
        <ChevronDownIcon aria-hidden="true" className="-mr-1 size-5 text-white" />
      </MenuButton>
      <MenuItems
        transition
        className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-[hsl(243,27%,20%)] shadow-lg outline-1 outline-black/5 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
      >
        
        <div className="py-1">
          <MenuSection>
            <MenuHeading className="text-white">Switch to Imperial/Metric</MenuHeading>
          </MenuSection>
          <MenuItem>
          {({ close }) => (
            <button

              onClick={() =>{
                handleUnits("system", "imperial");
                close();
              }}
              className="block px-4 py-2 text-sm text-white data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden"
            >
              Imperial
            </button>
          )}
          </MenuItem>
          <MenuItem>
          {({ close }) => (
            <button
             onClick={() =>{
                handleUnits("system", "metric");
                close();
              }}
              className="block px-4 py-2 text-sm text-white data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden"
            >
              Metric
            </button>
          )}
          </MenuItem>
        </div>

         <div className="py-1">
          <MenuSection>
            <MenuHeading className="text-white">Temperature</MenuHeading>
          </MenuSection>
          <MenuItem>
           {({ close }) => (
            <button
               onClick={() =>{
                handleUnits("temperature", "celsius");
                close();
              }}
              className="block px-4 py-2 text-sm text-white data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden"
            >
              Celsius (°C)
            </button>
           )}
          </MenuItem>
          <MenuItem>
           {({ close }) => (
            <button 
               onClick={() =>{
                handleUnits("temperature", "fahrenheit");
                close();
              }}
              className="block px-4 py-2 text-sm text-white data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden"
            >
              Fahrenheit (°F)
            </button>
           )}
          </MenuItem>
        </div>

         <div className="py-1">
          <MenuSection>
            <MenuHeading className="text-white">Wind Speed</MenuHeading>
          </MenuSection>
          <MenuItem>
          {({ close }) => (
            <button
               onClick={() =>{
                handleUnits("wind", "kmh");
                close();
              }}
              className="block px-4 py-2 text-sm text-white data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden"
            >
              km/h
            </button>
          )}
          </MenuItem>
          <MenuItem>
          {({ close }) => (
            <button
               onClick={() =>{
                handleUnits("wind", "mph");
                close();
              }}
              className="block px-4 py-2 text-sm text-white data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden"
            >
              mph
            </button>
          )}
          </MenuItem>
        </div>
         <div className="py-1">
          <MenuSection>
            <MenuHeading className="text-white">Precipitation</MenuHeading>
          </MenuSection>
          <MenuItem>
          {({ close }) => (
            <button
               onClick={() =>{
                handleUnits("precipitation", "mm");
                close();
              }}
              className="block px-4 py-2 text-sm text-white data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden"
            >
              Millimeters (mm)
            </button>
          )}
          </MenuItem>
          <MenuItem>
          {({ close }) => (
            <button
               onClick={() =>{
                handleUnits("precipitation", "in");
                close();
              }}
              className="block px-4 py-2 text-sm text-white data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden"
            >
              Inches (in)
            </button>
          )}
          </MenuItem>
        </div>
      </MenuItems>
    </Menu>
  )
}
export default Dropdown;