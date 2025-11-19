import { createContext,useState,ReactNode, useContext } from "react"

interface LoginUserType{
    isLoggedIn:boolean,
    Login:()=>void,
    Logout:()=>void
}

export const LoginContext=createContext<LoginUserType>({
    isLoggedIn:false,
    Login:()=>{},
    Logout:()=>{}
})


export const AuthContextProvider=({children}:{children:ReactNode})=>{
    const [isLoggedIn,setIsLoggedIn]=useState(false)

    function Login(){
        setIsLoggedIn(true)
    }

    function Logout(){
        setIsLoggedIn(false)
    }

    return(
        <LoginContext.Provider value={{isLoggedIn,Login,Logout}}>
            {children}
        </LoginContext.Provider>
    )

}

export const useAuth=()=>useContext(LoginContext)
export default AuthContextProvider