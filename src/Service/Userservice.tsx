import axios from 'axios'
import BaseURL from '../URL/BaseURL'


const Userservice={

    async getAllUser(){
        const response=await axios.get(`${BaseURL}/users`)
        if(response.status.valueOf()!=200){
            throw new Error('badrequest')
        }
        const getData=await response.data
        return getData
    },

    async user(name:string,username:string,password:string){
        const UserData={
        Name:name,
        UserName:username,
        Password:password,
    }
    const request=await axios.post(`${BaseURL}/users`,UserData)
    if(request.status.valueOf()!=200){
        throw new Error("badrequest");
        
    }
}
    
}
export default Userservice