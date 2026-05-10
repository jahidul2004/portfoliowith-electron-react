import React from "react";
import {
  FaGraduationCap,
  FaLaptopCode,
  FaMapMarkerAlt,
  FaHeadphones,
  FaBicycle,
} from "react-icons/fa";
import {
  SiMongodb,
  SiExpress,
  SiReact,
  SiNodedotjs,
  SiTailwindcss,
  SiElectron,
  SiUbuntu,
  SiCodeigniter,
} from "react-icons/si";

function About() {
  return (
    <div className="max-w-4xl mx-auto animate-fade-in pb-8">
      {/* Page Title */}
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">About Me</h1>
        <div className="h-1.5 w-20 bg-[#eb2a2d] rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Bio Section */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <FaLaptopCode className="text-[#eb2a2d]" /> Who am I?
          </h2>
          <p className="text-gray-600 leading-relaxed">
            I am a passionate Full Stack Developer originally from Comilla,
            currently based in Dhaka, Bangladesh. I specialize in building
            scalable web and desktop applications. My core expertise lies in the
            MERN stack, and I love exploring new technologies like Electron for
            desktop app development. I am constantly learning and pushing myself
            to write clean, efficient code.
          </p>
          <div className="flex items-center gap-2 mt-4 text-gray-500 font-medium">
            <FaMapMarkerAlt className="text-[#eb2a2d]" /> Dhaka, Bangladesh
          </div>
        </div>

        {/* Education Section */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <FaGraduationCap className="text-[#eb2a2d]" /> Education
          </h2>
          <div className="space-y-4">
            <div className="border-l-2 border-[#eb2a2d] pl-4">
              <h3 className="font-bold text-gray-800 text-lg">
                Diploma in Computer Science
              </h3>
              <p className="text-gray-500">
                Shyamoli Ideal Polytechnic Institute
              </p>
              <p className="text-sm text-[#eb2a2d] font-medium mt-1">
                Currently Pursuing
              </p>
            </div>
            <div className="border-l-2 border-gray-300 pl-4">
              <h3 className="font-bold text-gray-800 text-lg">
                Secondary School Certificate (SSC)
              </h3>
              <p className="text-gray-500">Sreerayerchar S.I.M High School</p>
              <p className="text-sm text-gray-400 mt-1">Completed in 2022</p>
            </div>
          </div>
        </div>

        {/* Tech Stack Section */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow md:col-span-2">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <SiCodeigniter className="text-[#eb2a2d] hidden" /> /* Hidden icon,
            using text */
            <span className="text-[#eb2a2d]">{"</>"}</span> Tech Stack & Skills
          </h2>
          <div className="flex flex-wrap gap-4">
            {/* Tech Badges */}
            {[
              {
                name: "MongoDB",
                icon: <SiMongodb />,
                color: "text-green-600",
                bg: "bg-green-50",
              },
              {
                name: "Express.js",
                icon: <SiExpress />,
                color: "text-gray-700",
                bg: "bg-gray-100",
              },
              {
                name: "React",
                icon: <SiReact />,
                color: "text-blue-500",
                bg: "bg-blue-50",
              },
              {
                name: "Node.js",
                icon: <SiNodedotjs />,
                color: "text-green-500",
                bg: "bg-green-50",
              },
              {
                name: "Electron",
                icon: <SiElectron />,
                color: "text-blue-400",
                bg: "bg-blue-50",
              },
              {
                name: "Tailwind CSS",
                icon: <SiTailwindcss />,
                color: "text-cyan-500",
                bg: "bg-cyan-50",
              },
              {
                name: "Linux/Ubuntu",
                icon: <SiUbuntu />,
                color: "text-orange-500",
                bg: "bg-orange-50",
              },
            ].map((tech, index) => (
              <div
                key={index}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border border-white/50 shadow-sm ${tech.bg} ${tech.color} font-semibold transition-transform hover:-translate-y-1`}
              >
                {tech.icon} {tech.name}
              </div>
            ))}
          </div>
        </div>

        {/* Hobbies Section */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow md:col-span-2">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <FaBicycle className="text-[#eb2a2d]" /> Beyond Coding
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            When I'm not writing code or debugging, I love to keep myself active
            and refreshed. Here are a few things I enjoy doing in my free time:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="p-2 bg-red-100 text-[#eb2a2d] rounded-full">
                <FaMapMarkerAlt />
              </div>
              <span className="font-medium text-gray-700">
                Traveling & Exploring
              </span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="p-2 bg-red-100 text-[#eb2a2d] rounded-full">
                <FaBicycle />
              </div>
              <span className="font-medium text-gray-700">Cycling</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="p-2 bg-red-100 text-[#eb2a2d] rounded-full">
                <FaHeadphones />
              </div>
              <span className="font-medium text-gray-700">
                Relaxing Low-beat Music
              </span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="p-2 bg-red-100 text-[#eb2a2d] rounded-full">
                <SiUbuntu />
              </div>
              <span className="font-medium text-gray-700">
                Customizing Ubuntu Setups
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
