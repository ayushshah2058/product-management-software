
import {  Route, Routes } from 'react-router'
import './App.css'
import Home from './pages/Home'
import AddProducts from './pages/AddProducts'

function App() {
  

  return (
    <>
    
    <Routes>
      <Route path ='/' element = {<Home/>} />
      <Route path ='/addproducts' element = {<AddProducts/>} />
    </Routes>
    
    </>
  )
}

export default App
