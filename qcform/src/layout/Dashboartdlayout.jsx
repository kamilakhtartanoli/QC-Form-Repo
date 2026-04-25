import React, { useState } from "react";
import { Outlet, Link } from "react-router-dom";
import {
  FaBars,
  FaUserCircle,
  FaClipboardList,
  FaTimes,
  FaChevronDown,
} from "react-icons/fa";

const DashboardLayout = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [qcOpen, setQcOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">

      {/* SIDEBAR */}
      <div
        className={`
          bg-[#021A54] text-white h-full transition-all duration-300
          fixed top-0 left-0 z-50 md:static
          ${isOpen ? "w-64" : "w-0"}
          overflow-hidden
        `}
      >

        {/* HEADER */}
        <div className="flex justify-between items-center p-4 font-bold">
          <Link to="/" className={`${!isOpen && "md:hidden"}`}>
            ADMIN PANEL
          </Link>

          <button className="md:hidden" onClick={() => setIsOpen(false)}>
            <FaTimes />
          </button>
        </div>

        {/* MENU */}
        <div className="p-2 space-y-2 text-sm">

          {/* QC FORM */}
          <Link
            to="/qcform"
            className="flex items-center gap-2 p-2 hover:bg-white hover:text-[#021A54] rounded"
          >
            <FaClipboardList />
            <span className={`${!isOpen && "md:hidden"}`}>QC Form</span>
          </Link>

          {/* REAL QC FORM (PARENT) */}
          <div>

            <button
              onClick={() => setQcOpen(!qcOpen)}
              className="w-full flex items-center justify-between p-2 hover:bg-white hover:text-[#021A54] rounded"
            >
              <div className="flex items-center gap-2">
                <FaClipboardList />
                <span className={`${!isOpen && "md:hidden"}`}>
                  Real QC Form
                </span>
              </div>

              <FaChevronDown
                className={`${qcOpen ? "rotate-180" : ""} transition`}
              />
            </button>

            {/* SUBMENU */}
            {qcOpen && (
              <div className="ml-6 mt-1 space-y-1 text-xs">

                <Link
                  to="/masterdata"
                  className="block p-2 hover:bg-white hover:text-[#021A54] rounded"
                >
                  Master Data
                </Link>

                <Link
                  to="/parametermapping"
                  className="block p-2 hover:bg-white hover:text-[#021A54] rounded"
                >
                  Parameter Mapping
                </Link>

                <Link
                  to="/qcreceipt"
                  className="block p-2 hover:bg-white hover:text-[#021A54] rounded"
                >
                  QC Receipt
                </Link>

              </div>
            )}

          </div>

        </div>

        {/* LOGOUT */}
        <div className="absolute bottom-0 w-full p-4">
          <button className="px-4 py-2 rounded bg-red-500 hover:bg-red-600">
            {isOpen ? "Logout" : "⎋"}
          </button>
        </div>

      </div>

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col">

        {/* NAVBAR */}
        <div className="flex items-center justify-between bg-[#021a54] text-white p-4 shadow">
          <button onClick={() => setIsOpen(!isOpen)}>
            <FaBars />
          </button>

          <FaUserCircle size={30} />
        </div>

        {/* PAGE CONTENT */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-100">
          <Outlet />
        </div>

      </div>
    </div>
  );
};

export default DashboardLayout;