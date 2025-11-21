import {createContext,  useState} from 'react'
import axios from 'axios'
import BaseURL from '../URL/BaseURL'
import Userservice from '../Service/Userservice'
import { useNavigate } from 'react-router-dom'

interface SignUpFormValues{
    name:string,
    username:string,
    password:string,
    confirm_Password:string
}



const Signup = () => {
    const navigate=useNavigate()
    const [signUser,setSignupUser]=useState<SignUpFormValues>({
        name:'',
        username:'',
        password:'',
        confirm_Password:''
    })

    const GetinLogin=()=>{
        navigate('/Signin')
    }
    

    const handleSumit=async(e: React.FormEvent)=>{
        e.preventDefault()
        if(signUser.password!==signUser.confirm_Password){
            return alert('Passsword is mismatch')
        }
        try{
            const GetUser=await Userservice.getAllUser()

            let flagged=false
            GetUser.map((user:any)=>{
                if(user.username===signUser.username && user.password===signUser.password){
                    flagged=true
                }
            })
            if(flagged){
                alert('user already exist')
                 setSignupUser({
                    name:'',
                    username:'',
                    password:'',
                    confirm_Password:''
                })
                return;
            } 
            await axios.post(`${BaseURL}/users`, 
                {
                    name:signUser.name,
                    username:signUser.username,
                    password:signUser.password,
                })
                alert("Signup successful");
                
            
             setSignupUser({
             name:'',
             username:'',
             password:'',
             confirm_Password:''
        })
        
        navigate('/Signin')}

        catch(Error){
            console.log('Error')
        }

        
       
    }

    
   


  return (
   <div className="min-h-screen flex justify-center mt-4 rounded items-center bg-gray-100">
        <form 
            onSubmit={handleSumit} 
            className="bg-white p-8 rounded-xl shadow-lg w-full max-w-sm flex flex-col gap-4"
        >
            <h2 className="text-2xl font-bold text-center text-orange-600">Sign Up</h2>

            <input 
                type="text" 
                placeholder='Name' 
                required 
                value={signUser.name} 
                onChange={(e)=>setSignupUser({...signUser,name:e.target.value})}
                className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />

            <input 
                type="email" 
                placeholder='Email' 
                required 
                value={signUser.username} 
                onChange={(e)=>setSignupUser({...signUser,username:e.target.value})}
                className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />

            <input 
                type="password" 
                placeholder='Password' 
                required 
                value={signUser.password} 
                onChange={(e)=>setSignupUser({...signUser,password:e.target.value})}
                className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />

            <input 
                type="password" 
                placeholder='Confirm Password' 
                required 
                value={signUser.confirm_Password} 
                onChange={(e)=>setSignupUser({...signUser,confirm_Password:e.target.value})}
                className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />

            <button 
                type='submit'
                className="bg-orange-500 text-white py-2 rounded-lg font-semibold hover:bg-orange-600 transition"
            >
                Sign up
            </button>

            <button 
                onClick={GetinLogin}
                className="text-orange-600 font-semibold hover:underline"
            >
                Login
            </button>
        </form>
    </div>
  )
}

export default Signup