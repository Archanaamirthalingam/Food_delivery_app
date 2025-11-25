import axios from 'axios'
import BaseURL from '../URL/BaseURL'

const CartService = {

    async getCartDetails(){
        const Cartuserdetail = await axios.get(`${BaseURL}/cart`)
        if(Cartuserdetail.status.valueOf()!=200){
            throw new Error('badrequest')
        }
        const CartUser = await Cartuserdetail.data
        return CartUser
    },

    async Cart(name:string, price: number, image:string, _id:string){
        const CartDetails = { 
            name,
            price,
            image,
            _id
        }
        const CartRequest = await axios.post(`${BaseURL}/cart`, CartDetails)
        if(CartRequest.status.valueOf()!=200){
            throw new Error('badrequest')
        }

    }

  
}

export default CartService