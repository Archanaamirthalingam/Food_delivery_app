import {useState}from 'react'
import Userservice from '../Service/Userservice'
import {useNavigate} from 'react-router-dom'
import { useAuth } from './AuthContext'


interface Signitems{
    Email:string,
    Password:string
}

const Signin = () => {
    const {Login}=useAuth()
    const navigate=useNavigate()
    const [formdata,setFormdata]=useState<Signitems>({
        Email:'',
        Password:''
    })

    const handleSubmit=async(e:any)=>{
        e.preventDefault()
        try{
            const users=await Userservice.getAllUser()
            let matched=false
            users.map((user:any)=>{
                if(
                    user.username===formdata.Email && user.password===formdata.Password
                )
                {
                    matched=true
                }
            })
            if(matched){
                Login()
                alert('Login Successful')
                navigate('/Products')
            }
            else{
                alert('Invalid Credentials')
            }
            
        }
        catch(error){
            console.log('error')
        }

        setFormdata({
            Email: '',
            Password: ''
        })
        
    }

    
  return (
    <div className="min-h-screen flex justify-center items-center mt-4 rounded bg-gray-100">
        <form 
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-xl shadow-lg w-full max-w-sm flex flex-col gap-4"
        >
            <h2 className="text-2xl font-bold text-center text-orange-600">Sign In</h2>

            <input 
                type="email" 
                placeholder='UserName' 
                onChange={(e)=>setFormdata({...formdata,Email:e.target.value})} 
                required 
                value={formdata.Email}
                className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />

            <input 
                type="password" 
                placeholder='Password' 
                required 
                onChange={(e)=>setFormdata({...formdata,Password:e.target.value})} 
                value={formdata.Password}
                className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />

            <button 
                type='submit'
                className="bg-orange-500 text-white py-2 rounded-lg font-semibold hover:bg-orange-600 transition"
            >
                Sign in
            </button>
        </form>
    </div>
  )
}

export default Signin