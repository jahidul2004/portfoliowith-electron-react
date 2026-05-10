import React from "react";
import { FaGithub, FaGlobe, FaHome, FaUser, FaBriefcase } from "react-icons/fa";
import { MdOutlineAlternateEmail } from "react-icons/md";
import { NavLink, Outlet } from "react-router-dom";

function MainLayout() {
  const navLinkStyles = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
      isActive
        ? "bg-white text-[#eb2a2d] shadow-md transform scale-105"
        : "text-white/80 hover:bg-white/20 hover:text-white"
    }`;

  return (
    <div className="flex w-full h-screen bg-gray-50 overflow-hidden font-sans">
      {/* Sidebar */}
      <div className="bg-[#eb2a2d] p-6 flex flex-col w-72 h-full shadow-2xl z-10 shrink-0">
        {/* Profile Header (Glassmorphism Effect) */}
        <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-md border border-white/20 mb-8 flex flex-col items-center shadow-inner">
          {/* Avatar Placeholder */}
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-4 shadow-lg border-4 border-white/30 overflow-hidden">
            <img
              src="https://avatars.githubusercontent.com/u/157139419?v=4"
              alt=""
            />
          </div>

          <h1 className="text-white font-bold text-xl text-center tracking-wide">
            Jahidul Islam Jihad
          </h1>
          <p className="text-red-100 text-sm font-medium mt-1">
            Full-stack Developer
          </p>

          {/* Social Links */}
          <div className="flex justify-center gap-3 mt-5">
            <a
              href="#"
              className="bg-white/20 text-white p-2.5 rounded-full hover:bg-white hover:text-[#eb2a2d] transition-colors shadow-sm"
            >
              <FaGlobe size={18} />
            </a>
            <a
              href="#"
              className="bg-white/20 text-white p-2.5 rounded-full hover:bg-white hover:text-[#eb2a2d] transition-colors shadow-sm"
            >
              <MdOutlineAlternateEmail size={18} />
            </a>
            <a
              href="#"
              className="bg-white/20 text-white p-2.5 rounded-full hover:bg-white hover:text-[#eb2a2d] transition-colors shadow-sm"
            >
              <FaGithub size={18} />
            </a>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-2 flex-1">
          <NavLink to="/" className={navLinkStyles}>
            <FaHome size={20} />
            <span>Home</span>
          </NavLink>
          <NavLink to="/about" className={navLinkStyles}>
            <FaUser size={20} />
            <span>About</span>
          </NavLink>
          <NavLink to="/portfolio" className={navLinkStyles}>
            <FaBriefcase size={20} />
            <span>Portfolio</span>
          </NavLink>
        </nav>

        {/* Message */}
        <p className="text-center text-white">Happy Coding!</p>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-8 overflow-y-auto bg-gray-50">
        <Outlet />
      </div>
    </div>
  );
}

export default MainLayout;
