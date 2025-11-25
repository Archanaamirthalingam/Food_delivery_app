import { useState } from "react";
import { assets } from "../../assets/assets";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import {useAuth} from "../../Pages/AuthContext";

interface MenuItems {
  home: string;
  menu: string;
  mobile_app: string;
  contact_us: string;
}

const Navbar = () => {
  const {isLoggedIn,Logout}=useAuth()
  const navigate=useNavigate()
  const [toggle, setToggle] = useState(false);
  const [profiletoggle,setProfileToggle]=useState(false)
  const toggleSignup=()=>{
    navigate('/Signup')
  }
  const handleBasket=()=>{
    navigate('/Cart')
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
              className="cursor-pointer font-medium hover:text-orange-500 transition-colors duration-300"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="flex gap-10 items-center">
          <img src={assets.search_icon} alt="search"  />
          <button onClick={handleBasket}><img src={assets.basket_icon} alt="basket"  /></button>


          <div className="relative">
                <button onClick={() => setProfileToggle(!profiletoggle)}>
                  <img src={assets.profile_icon} alt="profile" />
                </button>

                {profiletoggle && (
                  <div className="absolute right-0 mt-2 flex items-center">
                    {isLoggedIn ? (
                      
                      <button
                        className="w-24 py-2 bg-white border hover:text-white font-medium border-orange-600 rounded hover:bg-orange-400 text-black shadow-md"
                        onClick={() => {
                          Logout();
                          navigate("/Signin");
                        }}>  <img src={assets.logout_icon} alt="logout" className="w-5 h-5 " />   Sign Out</button>
                    ) : (
                      <button
                        className="w-24 py-2 bg-white border font-medium hover:text-white border-orange-600 rounded hover:bg-orange-400 text-black shadow-md"
                        onClick={toggleSignup}
                      >
                        Sign In
                      </button>
                    )}
                  </div>
                )}
              </div>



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
