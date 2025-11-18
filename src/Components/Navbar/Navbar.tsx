import { useState } from "react";
import { assets } from "../../assets/assets";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import {SignupContext} from 'Signup'

interface MenuItems {
  home: string;
  menu: string;
  mobile_app: string;
  contact_us: string;
}

const Navbar = () => {
  const [toggle, setToggle] = useState(false);
  const[open,setOpen]=useState(false)

  const ToggleSignup=()=>{
    setOpen(!open)
  }

  const [menu, setMenu] = useState<MenuItems>({
    home: "Home",
    menu: "Menu",
    mobile_app: "Mobile App",
    contact_us: "Contact Us",
  });

  const menuList = Object.values(menu);

  return (
    <div className="w-full px-20 py-4 shadow-md">
      <div className="flex justify-between items-center">

  
        <img src={assets.logo} alt="logo" />

        
        <ul className="hidden md:flex gap-10">
          {menuList.map((item) => (
            <li
              key={item}
              className="cursor-pointer hover:text-red-500 transition-colors duration-300"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="flex gap-10 items-center">
          <img src={assets.search_icon} alt="search"  />
          <img src={assets.basket_icon} alt="basket"  />
          <button className="w-20 h-18 border border-orange-600 rounded hover:bg-orange-400  text-black" onClick={ToggleSignup} >Sign In</button>

          <button className="md:hidden" onClick={() => setToggle(!toggle)}>
            <FontAwesomeIcon icon={faBars} size="xl" />
          </button>
        </div>
      </div>

      
      {toggle && (
        <ul className="md:hidden mt-4 w-1/2 bg-gray-100 p-4 flex flex-col gap-4 rounded">
          {menuList.map((item) => (
            <li
              key={item}
              className="cursor-pointer py-2 border-b border-gray-300"
            >
              {item}
            </li>
          ))}
        </ul>
      )}
      
    </div>
  );
};

export default Navbar;
