import { useEffect, useState } from 'react';
import CategoryService from '../Service/CategoryService';

interface UserMenu {
  menu_name: string;
  menu_image: string;
}

const CategoryItems = () => {
  const [listItems, setListItems] = useState<UserMenu[]>([]);

  const fetchMenu = async () => {
    try {
      const data = await CategoryService.getAllmenu();
      setListItems(data);
    } catch (Error) {
      console.log(Error);
    }
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  return (
    <div>

      
      <div className="hidden w-full sm:flex flex-col mt-5 px-4 md:px-10 lg:px-20 xl:px-40">

        <h1 className="text-3xl md:text-4xl font-semibold text-gray-800">
          Explore our menu
        </h1>

        <p className="text-gray-600 font-medium mt-4 max-w-[600px] leading-relaxed mb-5">
          Choose from a diverse menu featuring a delectable array of dishes.
          Our mission is to satisfy your cravings and elevate your dining experience,
          one delicious meal at a time.
        </p>

      </div>

      
      <div className="hidden sm:block w-full h-0.5 m-10 bg-gray-400"></div>

      
      <div className="w-full flex justify-center mt-10">
        <div className="max-w-[1200px] w-full overflow-x-scroll no-scrollbar">

          <div className="flex gap-8 items-center px-4 sm:px-4 lg:px-40">
            {listItems.map((item) => (
              <div key={item.menu_name} className="min-w-fit text-center">
                <img
                  src={item.menu_image}
                  alt={item.menu_name}
                  className="w-12 h-11 sm:w-20 sm:h-20 object-cover mx-auto"
                />
                <p className="mt-2 text-gray-700 font-medium">
                  {item.menu_name}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>

    </div>
  );
};

export default CategoryItems;
