import React,{useState}from 'react'

interface Signitems{
    Email:string,
    Password:string
}

const Signin = () => {

    const [formdata,setFormdata]=useState<Signitems>({
        Email:'',
        Password:''
    })

    const handleSubmit=(e:any)=>{
        e.preventDefault()
    }

    
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input type="email" placeholder='UserName' onChange={(e)=>setFormdata({...formdata,Email:e.target.value})} value={formdata.Email}/>
            <input type="password" placeholder='Password' onChange={(e)=>setFormdata({...formdata,Password:e.target.value})} value={formdata.Password}/>
            <button type='submit'>Sign in</button>
        </form>
    </div>
  )
}

export default Signin