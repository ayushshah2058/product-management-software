import React, { useState } from 'react'
import { Link } from 'react-router'

const AddProducts = () => {

  const [name, setName] = useState("")
  const [desctiption, setDesctiption] = useState("")
  const [price, setPrice] = useState("")
  const [image, setImage] = useState("")
  const [stock, setStock] = useState("")

  const handleSubmit = () =>{
    let singleProduct = {name, price, desctiption, image, stock};
    console.log(singleProduct)
  }

  return (
    <>
    <div className="flex justify-center gap-4 p-2 text-xl font-bold">
        <Link to="/">Home</Link>
        <h1>
          <Link to="/addproducts">Add Product</Link>
        </h1>
      </div>
      
      {/* <button onClick={()=> setCount((count) => count + 1)} className='border p-4'>count : {count} </button> */}
        
<form onClick={handleSubmit()} class="max-w-sm mx-auto my-4 border p-4">
  <div class="mb-5">
    <label for="name" class="block mb-2.5 text-sm font-medium text-heading">Name</label>
    <input type="text" id="name" onChange={(e) => setName(e.target.value)} class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="" required />
  </div>
  <div class="mb-5">
    <label for="description" class="block mb-2.5 text-sm font-medium text-heading">Description</label>
    <input type="text" id="description" onChange={(e) => setDesctiption(e.target.value)} class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="" required />
  </div>
  <div class="mb-5">
    <label for="price" class="block mb-2.5 text-sm font-medium text-heading">Price</label>
    <input type="number" id="price" onChange={(e) => setPrice(e.target.value)} class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="" required />
  </div>
  <div class="mb-5">
    <label for="stock" class="block mb-2.5 text-sm font-medium text-heading">Stock</label>
    <input type="number" id="stock" onChange={(e) => setStock(e.target.value)} class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="" required />
  </div>
  <div class="mb-5">
    <label for="image" class="block mb-2.5 text-sm font-medium text-heading">Image</label>
    <input type='text' id="image" onChange={(e) => setImage(e.target.value)} class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder=""  />
  </div>
 
  <button type="submit" class="text-white w-full bg-black  box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">Save</button>
  
</form>

    </>
  )
}

export default AddProducts