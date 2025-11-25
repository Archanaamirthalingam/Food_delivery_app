import ProductsService from "../Service/ProductsService";
import {  useEffect, useState } from "react";
import { assets } from "../assets/assets";
import CategoryItems from "./CategoryItems";

import CartService from "../Service/CartService";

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

  const [addhide, setAddhide]=useState<{[key:string]:boolean}>({})

  const [selectedQuantity, setSelectedQuantity]=useState<{[key:string]:number}>({})

  

  // {"1":2,"2":1}
  

  function updateQuantity(updatedData: {[key: string]: number}){
     localStorage.setItem('selectedQuantity', JSON.stringify(updatedData))
  }

  useEffect(()=>{
      const storeData = localStorage.getItem('selectedQuantity') 
      if(storeData){
        const getData = JSON.parse(storeData)
        setSelectedQuantity(getData)
      }

  },[])

 const handleCart = async (item: ProductItem) => {
  try {
    await CartService.Cart(item.name, item.price, item.image, item._id);
    console.log('Added to Cart')
  } catch (error) {
    console.log(error);
  }
};

  


  

  const handleShow=(id:string)=>{
    setAddhide(prev=>({...prev,[id]:!prev[id]}))
    increment(id)
  }
  
  const increment=(id:string)=>{
    const data = selectedQuantity
    const updatedData = {...data, [id] : (data[id] || 0)+1}
    console.log(updatedData)
    setSelectedQuantity(updatedData)
    updateQuantity(updatedData)
  }

  const decrement=(id:string)=>{
    const data = selectedQuantity
    const updatedData = {...data, [id]: data[id]>0 ? data[id]-1:0}
    console.log(updatedData)
    setSelectedQuantity(updatedData)
    updateQuantity(updatedData)
  }

  const FetchProducts = async () => {
    try {
      const StoredItems = await ProductsService.getAllProducts();
      setItems(StoredItems);
    } 
    catch (Error) {
      console.log(Error);
    }
  };

  useEffect(() => {
    FetchProducts();
  }, []);

  return (
        <>
          <div >
            <CategoryItems />
          </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-4 py-6 sm:px-10 sm:py-10 md:px-16 md:py-16 lg:px-20 lg:py-20">

        
        {items.map((item) => (
          <div key={item._id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">

            <div className="relative">
              <img src={item.image} alt={item.name} className="w-full h-40 sm:h-44 md:h-48 lg:h-56 object-cover"/>


              <button className="absolute top-3 right-3 bg-white rounded-full shadow-md hover:shadow-lg transition " onClick={()=>handleShow(item._id)}>
                    <img src={assets.add_icon_white} alt="add" className="relative" />
              </button>

              
              {(addhide[item._id] || selectedQuantity[item._id]>0) && 
                    <div className="flex items-center gap-3 absolute top-3 right-30 w-30 h-12 border border-white rounded bg-white m-1 p-3" >
                        <button><img src={assets.remove_icon_red} alt="iconred"  onClick={()=>decrement(item._id)}/></button>
                        <p className="text-orange-600 font-medium">{selectedQuantity[item._id] || 0}</p>
                        <button ><img src={assets.add_icon_green} alt="icongreen" onClick={()=>increment(item._id)}/></button>
                    </div>
              }
            </div>

            <div className="p-4">

              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold">{item.name}</h2>
                <img src={assets.rating_starts} alt="rating" className="w-16" />
              </div>

              <p className="text-gray-600 text-sm mt-2">
                {item.description}
              </p>

              <div className="flex items-center justify-between mt-3">
                <p className="text-lg font-bold text-gray-900">₹ {item.price}</p>

                
                <button className="w-20 h-10 bg-orange-600 rounded text-white font-medium" onClick={()=>handleCart(item)}>Add Item</button>
                
               
              </div>

            </div>

          </div>
        ))}

      </div>
    </>
  );
};

export default Products;
