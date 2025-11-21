import ProductsService from "../Service/ProductsService";
import { useEffect, useState } from "react";
import { assets } from "../assets/assets";

interface ProductItem {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

const Products = () => {
  const [items, setItems] = useState<ProductItem[]>([]);

  const FetchProducts = async () => {
    try {
      const StoredItems = await ProductsService.getAllProducts();
      setItems(StoredItems);
    } catch (Error) {
      console.log(Error);
    }
  };

  useEffect(() => {
    FetchProducts();
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 p-6">
      
      {items.map((item) => (
        <div
          key={item._id}
          className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
        >

          
          <div className="relative">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-48 object-cover"
            />

            <button className="absolute top-4 right-8 bg-white rounded-full hover:shadow-xl-black shadow-md transition">

              <img src={assets.add_icon_white} alt="add" className="w-10" />
            </button>
          </div>

          
          <div className="p-4">

            
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">{item.name}</h2>
              <img src={assets.rating_starts} alt="rating" className="w-16" />
            </div>

            
            <p className="text-gray-600 text-sm mt-2">
              {item.description}
            </p>
            

            <div className="flex items-center justify-between">
              <p className="text-lg font-bold text-gray-900 mt-3">₹ {item.price}</p>
              
              <button className="w-20 h-10 bg-orange-600 rounded text-white font-medium">Cart</button>
            </div>

          </div>
        </div>
      ))}

    </div>
  );
};

export default Products;
