import logo from '../assets/images/logo.svg';
import Dropdown from './Dropdown';
import type { Units } from '../types/units';

interface HeaderProps {
  units: Units;
   onUpdateUnits: React.Dispatch<React.SetStateAction<Units>>;
}
const Header: React.FC<HeaderProps> = ({units, onUpdateUnits}) => {
    
  return (
    <div className='flex flex-row justify-between w-full text-white p-[1rem]'>
      
      <img src={logo} alt="Weather App Logo" />
      <Dropdown units={units} onUpdateUnits={onUpdateUnits} />
  
      </div>

      
  );
}

export default Header;
