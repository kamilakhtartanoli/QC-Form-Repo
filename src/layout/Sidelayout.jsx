import React from "react";
import { Link } from "react-router-dom";
import { FaClipboardList } from "react-icons/fa";

const Sidelayout = ({ isOpen }) => {
  return (
    <div
      className={`bg-[#021A54] h-screen fixed top-0 left-0 text-white
      transition-all duration-300 overflow-hidden
      ${isOpen ? "w-72 lg:w-80" : "w-0"}`}
    >
      {/* HEADER */}
      <Link to="/">
        <div className="p-6 font-bold whitespace-nowrap">
          ADMIN PANEL
        </div>
      </Link>

      {/* MENU */}
      <div className="p-4 space-y-2">
        <Link
          to="/qcform"
          className="flex items-center gap-2 p-2 rounded hover:bg-white hover:text-[#021A54]"
        >
          <FaClipboardList />
          QC Form
        </Link>
        <h1>dsfdsfdsfdsf</h1>
      </div> 

      {/* LOGOUT */}
      <div className="absolute bottom-0 w-full p-4 border-t border-blue-700">
        <button className="w-full bg-red-500 py-2 rounded">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidelayout;