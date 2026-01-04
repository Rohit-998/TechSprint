import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className=" flex items-center justify-between px-8 py-4 bg-black/40 backdrop-blur-md z-20 container">
      {/* Logo */}
      <Link to="/" className="flex items-center ">
        <img src="/logo.png" alt="Logo" className="h-15 w-20" /> 
        <span className="text-white text-xl font-bold">VORTEX</span>
      </Link>

     
      <div className="flex gap-6">
        <Link to="/" className="text-white hover:text-blue-400">
          Home
        </Link>
        <Link to="/create" className="text-white hover:text-blue-400">
          Create Post
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
