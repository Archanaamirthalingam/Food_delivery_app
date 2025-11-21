import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import { Routes,Route } from 'react-router-dom'
import Products from './Pages/Products'
import Signin from './Pages/Signin'
import Signup from './Pages/Signup'
import AuthContextProvider from './Pages/AuthContext'
const App = () => {
  return (
    <div>
      <AuthContextProvider>
      <Navbar/>
      <Routes>
        <Route path='Products' element={<Products/>}/>
        <Route path='Signin' element={<Signin/>}/>
        <Route path='Signup' element={<Signup/>}/>
      </Routes>
      </AuthContextProvider>
    </div>
  )
}

export default App