
import {  Route, Routes } from 'react-router'
import './App.css'
import Home from './pages/Home'
import AddProducts from './pages/AddProducts'
import Props from './pages/Props'
import Child from './pages/Child'

function App() {
  

  return (
    <>
    <Routes>
      <Route path ='/' element = {<Home/>} />
      <Route path ='/addproducts' element = {<AddProducts />} />
      <Route path ='/child' element = {<Child />} />
    </Routes>
    
    </>
  )
}

export default App
