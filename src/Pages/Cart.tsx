import Navbar from "../Components/Navbar/Navbar"
import CartService from "../Service/CartService"
import { useEffect, useState } from "react"

interface CartContainer {
  _id:string,
  name:string,
  image:string,
  price:number
}

const Cart = () => {

  useEffect(()=>{
    fetchCartitems()
  },[])

  const [cartList, setCartList] = useState<CartContainer[]>([])

  const fetchCartitems = async() =>{
    try{
      const CartItems = await CartService.getCartDetails()
      setCartList(CartItems)
    }
    catch(error){
      console.log(error)
    }
  }

 


  return (
    <div>
        <Navbar/>
        <div>
          {cartList.map((item)=>(
            <div key={item._id}>
              <p>{item.image}</p>
              <p>{item.name}</p>
              <p>{item.price}</p>
            </div>
          ))}
        </div>
    </div>
  )
}

export default Cart