// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import { Route, BrowserRouter, Routes } from "react-router-dom"
import Register from "./Authentication/register"
import Login from "./Authentication/login"
import Dashboard from './Dashboard/dashboard'

function App() {
  return (
    <>
        <BrowserRouter>
            <Routes>
                <Route path='/dashboard' element={<Dashboard/>}/>
                <Route path="/register" element={<Register/>}/>
                <Route path="/login" element={<Login/>}/>
            </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
