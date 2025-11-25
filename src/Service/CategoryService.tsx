import BaseURL from "../URL/BaseURL"
import axios from 'axios'

const CategoryService = {
    

    async getAllmenu(){
        const getMenu=await axios.get(`${BaseURL}/menu_list`)
        if(getMenu.status.valueOf()!=200){
            throw new Error('badrequest')
        }
        const MenuItems=await getMenu.data
        return MenuItems
    }
    
}  

export default CategoryService