import React from 'react'
import { BrowserRouter, Routes,Route } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import ErrorPage from './Pages/ErrorPage'
import Item from './Pages/Item'
import Navbar from './Components/Navbar'
import Details from './Pages/Details'


const App = () => {
  return (
  
      <BrowserRouter>
      <Navbar />
          <Routes>
            <Route path='/' element={<Home/>}></Route>
            <Route path='/About' element={<About/>}>About</Route>
            <Route path='/Contact' element={<Contact/>}>Contact</Route>
            <Route path="/items" element={<Item />}/>
            <Route path="/items/:carItems" element={<Details />}/>
            <Route path='*' element={<ErrorPage/>}>Error Page</Route>
          </Routes>
      </BrowserRouter>

    
  
  )
}

export default App
