import {createContext,  useState} from 'react'
import axios from 'axios'
import BaseURL from '../URL/BaseURL'

interface SignUpFormValues{
    name:string,
    username:string,
    password:string,
    confirm_Password:string
}



const Signup = () => {
    const [signUser,setSignupUser]=useState<SignUpFormValues>({
        name:'',
        username:'',
        password:'',
        confirm_Password:''
    })

    export const SignupContext = createContext<SignUpFormValues|null>(null)

    const handleSumit=async(e: React.FormEvent)=>{
        e.preventDefault()
        if(signUser.password!=signUser.confirm_Password){
            alert('Passsword is mismatch')
        }
        try{
            const postData=await axios.post(`${BaseURL}/users`, 
                {
                    name:signUser.name,
                    username:signUser.username,
                    password:signUser.password,
                })
                console.log(postData.data)
        }
        catch(Error){
            console.log('Error')
        }
        
        
    }

    
   


  return (
    <div>
        <SignupContext.Provider value={signUser}>
            <form onSubmit={handleSumit}>
                <input type="text" placeholder='Name' value={signUser.name} onChange={(e)=>setSignupUser({...signUser,name:e.target.value})}/>
                <input type="email" placeholder='Email' value={signUser.username} onChange={(e)=>setSignupUser({...signUser,username:e.target.value})}/>
                <input type="password" placeholder='Password' value={signUser.password} onChange={(e)=>setSignupUser({...signUser,password:e.target.value})} />
                <input type="password" placeholder='Confirm Password ' value={signUser.confirm_Password} onChange={(e)=>setSignupUser({...signUser,confirm_Password:e.target.value})}/>
            </form>
        </SignupContext.Provider>
    </div>
  )
}

export default Signup