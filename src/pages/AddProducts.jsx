import React, { useState } from "react";
import { Link } from "react-router";
import initialproduct from "../components/Card";

const AddProducts = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [stock, setStock] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault()
    let singleProduct = {name, price, description, image, stock };
    console.log(singleProduct);
  };

 

 

  return (
    <>
      <div className="flex justify-center gap-4 p-2 text-xl font-bold">
        <Link to="/">Home</Link>
        <h1>
          <Link to="/addproducts">Add Product</Link>
        </h1>
      </div>

      {/* <button onClick={()=> setCount((count) => count + 1)} className='border p-4'>count : {count} </button> */}

      <form onClick={handleSubmit} className="max-w-sm mx-auto my-4 border p-4">
        <div className="mb-5">
          <label
            htmlFor="name"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            onChange={(e) => setName(e.target.value)}
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
            placeholder=""
            required
          />
        </div>
        <div className="mb-5">
          <label
            htmlFor="description"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Description
          </label>
          <input
            type="text"
            id="description"
            onChange={(e) => setDescription(e.target.value)}
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
            placeholder=""
            required
          />
        </div>
        <div className="mb-5">
          <label
            htmlFor="price"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Price
          </label>
          <input
            type="number"
            id="price"
            onChange={(e) => setPrice(e.target.value)}
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
            placeholder=""
            required
          />
        </div>
        <div className="mb-5">
          <label
            htmlFor="stock"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Stock
          </label>
          <input
            type="number"
            id="stock"
            onChange={(e) => setStock(e.target.value)}
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
            placeholder=""
            required
          />
        </div>
        <div className="mb-5">
          <label
            htmlFor="image"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Image
          </label>
          <input
            type="text"
            id="image"
            onChange={(e) => setImage(e.target.value)}
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-4 focus:ring-brand-medium block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
            placeholder=""
          />
        </div>

        <button
          type="submit"
          className="text-white w-full bg-black  box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
        >
          Save
        </button>
      </form>
    </>
  );
};

export default AddProducts;
