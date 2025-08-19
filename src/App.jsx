 import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import { Route,Routes } from 'react-router-dom'
import Home from './pages/Home'
import Courses from './pages/Courses'
import Register from './pages/Register'
import MyBooking from './pages/MyBooking'
import Coursedetail from './pages/Coursedetail'
import Login from './pages/Login'

 
 function App() {
   return (
     <div>
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/courses' element={<Courses/>} />
        <Route path='/register' element={<Register/>} />
        <Route path='/mybooking' element={<MyBooking/>} />
        <Route path='/coursedetail' element={<Coursedetail/>} />
        <Route path='/login' element={<Login/>} />
      </Routes>


      <Footer/>
       
     </div>
   )
 }
 
 export default App
 