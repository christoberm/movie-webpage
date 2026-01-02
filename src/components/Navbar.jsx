// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex justify-between px-10 py-3 bg-black text-white font-mono font-bold text-xl">
      <div>
        <Link to="/">Movie App</Link>
      </div>
      <div className="flex space-x-4">
        <Link to="/">Home</Link>
        <Link to="/favorites">Favorites</Link>
      </div>
    </nav>
  );
}

export default Navbar;
