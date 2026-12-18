import React from "react";
import Card from "../components/Card";
import { Link } from "react-router";

const Home = () => {
  return (
    <>
      <div className="flex justify-center gap-4 p-2 text-xl font-bold">
        <Link to="/">Home</Link>
        <h1>
          <Link to="/addproducts">Add Product</Link>
        </h1>
      </div>
        <Card />
    </>
  );
};

export default Home;
