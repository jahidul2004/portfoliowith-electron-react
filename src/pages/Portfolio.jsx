import React from "react";
import { FaGithub, FaExternalLinkAlt, FaFolderOpen } from "react-icons/fa";

function Portfolio() {
  // তোমার প্রজেক্টের ডামি ডেটা
  const projects = [
    {
      title: "TuneJ",
      description:
        "An offline desktop music player with a beautiful full-screen UI and functional offline audio loading.",
      techStack: ["Electron", "React", "Tailwind CSS"],
      github: "#",
      live: "#",
    },
    {
      title: "One Result",
      description:
        "A comprehensive platform for searching and displaying technical education results with custom result extraction.",
      techStack: ["React", "Node.js", "Express", "MongoDB"],
      github: "#",
      live: "#",
    },
    {
      title: "Turex Studio",
      description:
        "A dedicated platform intended for managing developer links and domains with an intuitive dashboard.",
      techStack: ["MERN Stack", "Tailwind CSS"],
      github: "#",
      live: "#",
    },
    {
      title: "Roktargho",
      description:
        "A blood donation platform designed to connect donors with receivers quickly, featuring registration and user dashboards.",
      techStack: ["React", "Express.js", "MongoDB"],
      github: "#",
      live: "#",
    },
    {
      title: "OneSkill",
      description:
        "An engaging e-learning platform featuring structured database models, custom logos, and interactive UI layouts.",
      techStack: ["React", "Node.js", "Tailwind CSS"],
      github: "#",
      live: "#",
    },
    {
      title: "Sumu",
      description:
        "A beautifully designed Bengali-themed age calculator application with accurate date-time calculations.",
      techStack: ["React", "Vite", "Tailwind CSS"],
      github: "#",
      live: "#",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto animate-fade-in pb-8">
      {/* Page Title */}
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
          My Projects
        </h1>
        <div className="h-1.5 w-24 bg-[#eb2a2d] rounded-full"></div>
        <p className="text-gray-500 mt-4 max-w-2xl">
          Here are some of the projects I've worked on. Ranging from web
          applications to desktop software, these showcase my journey and skills
          as a Full Stack Developer.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:border-red-100 transition-all duration-300 transform hover:-translate-y-1 flex flex-col h-full"
          >
            {/* Card Header */}
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-red-50 text-[#eb2a2d] rounded-xl">
                <FaFolderOpen size={24} />
              </div>
              <div className="flex gap-3 text-gray-400">
                <a
                  href={project.github}
                  className="hover:text-[#eb2a2d] transition-colors"
                  title="View Source Code"
                >
                  <FaGithub size={20} />
                </a>
                <a
                  href={project.live}
                  className="hover:text-[#eb2a2d] transition-colors"
                  title="Live Preview"
                >
                  <FaExternalLinkAlt size={18} />
                </a>
              </div>
            </div>

            {/* Project Details */}
            <h2 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-[#eb2a2d] transition-colors">
              {project.title}
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">
              {project.description}
            </p>

            {/* Tech Stack Tags */}
            <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-gray-50">
              {project.techStack.map((tech, techIndex) => (
                <span
                  key={techIndex}
                  className="px-3 py-1 bg-gray-50 text-gray-600 text-xs font-semibold rounded-lg border border-gray-100"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Portfolio;
