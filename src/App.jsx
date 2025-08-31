import { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import Sucess from './pages/Sucess'
import Fail from './pages/Fail'
import Signup from './pages/Signup'
import { BrowserRouter, Routes, Route } from "react-router"


function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>  
         <Route path='/' element={<Home />}></Route> 
         <Route path='/signup' element={<Signup />}></Route>
          <Route path='/sucess' element={<Sucess />}></Route>
          <Route path='/fail' element={<Fail />}></Route>
          </Routes>
          </BrowserRouter>
    </>
  )
}

export default App
