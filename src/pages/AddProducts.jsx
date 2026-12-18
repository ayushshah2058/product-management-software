import React from 'react'
import { Link } from 'react-router'

const AddProducts = () => {
  return (
    <>
    <div className="flex justify-center gap-4 p-2 text-xl font-bold">
        <Link to="/">Home</Link>
        <h1>
          <Link to="/addproducts">Add Product</Link>
        </h1>
      </div>
    </>
  )
}

export default AddProducts