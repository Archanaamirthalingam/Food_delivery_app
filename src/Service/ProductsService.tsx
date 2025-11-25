import BaseURL from "../URL/BaseURL"
import axios from 'axios'


const ProductsService={
    async getAllProducts(){
        const getProduct= await axios.get(`${BaseURL}/food_list`)
        if(getProduct.status.valueOf()!=200){
            throw new Error('Badrequest')
        }
        const getProductdata=await getProduct.data
        return getProductdata
    },

    


}

export default ProductsService