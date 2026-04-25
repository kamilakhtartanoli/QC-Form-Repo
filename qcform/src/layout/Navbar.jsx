import React from "react";
import { FaBars, FaUserCircle } from "react-icons/fa";

const Navbar = ({ isOpen, setIsOpen }) => {
  return (
    <div className="flex items-center justify-between bg-[#021a54] text-white shadow p-4">

      {/* TOGGLE BUTTON */}
      <button
        className="cursor-pointer text-xl"
        onClick={() => setIsOpen(!isOpen)}
      >
        <FaBars />
      </button>

      {/* USER ICON */}
      <div>
        <FaUserCircle size={30} />
      </div>

    </div>
  );
};

export default Navbar;