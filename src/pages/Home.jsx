import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCode } from "react-icons/fa";

function Home() {
  return (
    <div className="flex flex-col justify-center h-full max-w-3xl mx-auto animate-fade-in">
      <div className="space-y-6">
        {/* Greeting Badge */}
        <div className="inline-block px-4 py-2 bg-red-50 rounded-full border border-red-100 mb-2">
          <span className="text-[#eb2a2d] font-semibold tracking-wide flex items-center gap-2">
            <FaCode /> Hello World!
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
          I am <br />
          <span className="text-[#eb2a2d]">Jahidul Islam Jihad</span>
        </h1>

        {/* Role & Bio */}
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-gray-700">
            A Passionate Full-stack Developer
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed max-w-2xl">
            I specialize in building exceptional, responsive, and scalable
            digital experiences. Currently focused on crafting user-centric
            desktop and web applications using modern technologies.
          </p>
        </div>

        {/* Call to Action Buttons */}
        <div className="flex flex-wrap gap-4 pt-6">
          <Link
            to="/portfolio"
            className="flex items-center gap-2 bg-[#eb2a2d] text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-red-700 transition-all shadow-lg hover:shadow-red-500/30 transform hover:-translate-y-1"
          >
            View Portfolio
            <FaArrowRight size={14} />
          </Link>
          <Link
            to="/about"
            className="flex items-center gap-2 bg-white text-gray-700 border-2 border-gray-200 px-8 py-3.5 rounded-xl font-semibold hover:border-[#eb2a2d] hover:text-[#eb2a2d] transition-all transform hover:-translate-y-1"
          >
            More About Me
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
