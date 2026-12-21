import React, { useState } from "react";
import Card from "../components/Card";
import { Link } from "react-router";
import initialproduct from "../components/Card";


const Home = () => {
  

  return (
    <>
      <div className="flex justify-center gap-4 p-2 text-xl font-bold">
        <Link to="/">Home</Link>
        <Link to="/addproducts">Add Product</Link>
      </div>
      <Card />
    </>
  );
};

export default Home;
