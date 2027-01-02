
import { Link } from "react-router";
import AddProducts from "../pages/AddProducts";
import { FiDelete, FiEdit } from "react-icons/fi";
import { useState } from "react";


const Home = () => {
  const initialproduct =[
    {
      name: "Apple",
      price: 455,
      description: "Healthy Fruit",
      image: "data:image/jpeg;base64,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"
    }
  ]
    const [product,setProduct] = useState(initialproduct)
  
    const addProduct = (singleProduct) => {

      const updatedProduct = [...product,singleProduct]
    }

  
  

  return (
    <>
    
      {/* <div className="flex justify-center gap-4 p-2 text-xl font-bold">
        <Link to="/">Home</Link>
        <Link to="/addproducts">Add Product</Link>
      </div> */}
      <AddProducts addproduct = {addProduct} />
      
       <div className="flex flex-wrap justify-around ">
        {product?.map((data) => (
          <div  class="relative m-10 w-full max-w-xs overflow-hidden rounded-lg bg-white shadow-md">
            <a href="#">
              <img
                class="h-60 rounded-t-lg  w-full"
                src={data?.image}
                alt="product image"
              />
            </a>
            <span class="absolute top-0 left-0 w-28 translate-y-4 -translate-x-6 -rotate-45 bg-black text-center text-sm text-white">
              Sale
            </span>
            <div class="mt-2 px-5 pb-5">
              <a href="#">
                <h5 class="text-xl font-semibold tracking-tight text-slate-900">
                  {data?.name}
                </h5>
              </a>
              <div class="mt-1.5 mb-1.5 flex items-center">
                <span class="mr-2 rounded bg-yellow-200 px-2.5 py-0.5 text-xs font-semibold">
                  5.0
                </span>
                <svg
                  aria-hidden="true"
                  class="h-5 w-5 text-yellow-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                </svg>
                <svg
                  aria-hidden="true"
                  class="h-5 w-5 text-yellow-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                </svg>
                <svg
                  aria-hidden="true"
                  class="h-5 w-5 text-yellow-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                </svg>
                <svg
                  aria-hidden="true"
                  class="h-5 w-5 text-yellow-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                </svg>
                <svg
                  aria-hidden="true"
                  class="h-5 w-5 text-yellow-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                </svg>
              </div>
              <span class="text-xs/4  text-slate-900 ">{data?.description}</span>
              <div className="flex justify-end text-2xl gap-4 my-2"><FiDelete className="text-red-500"/><FiEdit className="text-green-500"/></div>
              <div class="flex items-center justify-between mt-2">
                <p>
                  <span class="text-3xl font-bold text-slate-900">
                    Rs. {data?.price}
                  </span>
                </p>
                <a
                  href="#"
                  class="flex items-center rounded-md bg-slate-900 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-300"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="mr-2 h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  Add to cart
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

    </>
  );
};

export default Home;
