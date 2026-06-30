/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react";
import ecommerceImg from "../assets/images/project_ecommerce_1782672820620.jpg";
import pragyaImg from "../assets/images/pragya_associates_mockup_1782761315392.jpg";
import taskmanagerImg from "../assets/images/project_taskmanager_1782672835586.jpg";
import chatappImg from "../assets/images/project_chatapp_1782672852420.jpg";
import hotstarImg from "../assets/images/hotstar_clone_mockup_1782708403363.jpg";
import tradingImg from "../assets/images/trading_software_mockup_1782708422641.jpg";
import fitnessImg from "../assets/images/fusion_fitness_mockup_1782708438179.jpg";

interface ProjectsProps {
  theme: "dark" | "light";
}

export default function Projects({ theme }: ProjectsProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  const projectsList = [
    {
      id: "proj-ecommerce",
      title: "E-Commerce Web App",
      description: "A full-featured premium e-commerce platform featuring dynamic product grids, seamless cart state, secure user checkout, and payment gateways.",
      image: ecommerceImg,
      techStack: ["MERN", "Redux", "Tailwind"],
      githubUrl: "https://github.com",
      liveUrl: "https://www.frouteclothing.com/",
    },
    {
      id: "proj-pragya",
      title: "Pragya Associates (Tender Management System)",
      description: "A production-ready commercial Tender Management platform featuring real-time live tender tracking data tables, advanced location/department filtering, and a multi-tier premium membership subscription system.",
      image: pragyaImg,
      techStack: ["React.js", "Tailwind CSS", "Node.js", "RESTful APIs", "Dynamic Data Tables"],
      githubUrl: "https://github.com",
      liveUrl: "https://pragyasolution.shop/",
    },
    {
      id: "proj-taskmanager",
      title: "Task Management App",
      description: "A highly productive drag-and-drop Kanban workspace enabling users to schedule, catalog, organize, and assign team development milestones.",
      image: taskmanagerImg,
      techStack: ["MERN", "JWT", "Tailwind"],
      githubUrl: "https://github.com",
      liveUrl: "https://your-task-demo.vercel.app",
    },
    {
      id: "proj-chatapp",
      title: "Real-time Chat App",
      description: "A secure, instant messaging web client integrating private audio-visual rooms, customizable channel lists, and interactive reactions.",
      image: chatappImg,
      techStack: ["MERN", "Socket.io", "Tailwind"],
      githubUrl: "https://github.com",
      liveUrl: "https://your-chat-demo.vercel.app",
    },
    {
      id: "proj-hotstar",
      title: "Hotstar Clone",
      description: "A high-fidelity video streaming platform clone integrating secure user authentication, dynamic movie sliders, category-based filtering, and seamless video streaming preview playback using React.js and Tailwind CSS.",
      image: hotstarImg,
      techStack: ["React.js", "Tailwind CSS", "RESTful APIs", "TMDB API"],
      githubUrl: "https://github.com",
      liveUrl: "https://your-hotstar-clone.vercel.app",
    },
    {
      id: "proj-trading",
      title: "OD-Trading-Software",
      description: "An advanced financial trading interface featuring live candlestick chart visualization, real-time portfolio tracking, simulated trade actions, and an optimized light/dark data-heavy dashboard design.",
      image: tradingImg,
      techStack: ["Next.js", "Redux Toolkit", "TanStack Query", "Recharts"],
      githubUrl: "https://github.com",
      liveUrl: "https://your-trading-demo.vercel.app",
    },
    {
      id: "proj-fitness",
      title: "Fusion Fitness Gym",
      description: "A premium elite fitness and gym web platform featuring a dynamic membership tier showcase, interactive franchise opportunity layout, expert trainer cataloging, and an integrated product explorer dashboard.",
      image: fitnessImg,
      techStack: ["React.js", "Tailwind CSS", "Framer Motion", "UI/UX Responsive Layout"],
      githubUrl: "https://github.com",
      liveUrl: "https://fusionfitnessgym.in/",
    },
  ];

  const handleCardClick = (e: React.MouseEvent, url: string) => {
    // If user clicked directly on any anchor link, allow it natively
    const target = e.target as HTMLElement;
    if (target.closest("a")) {
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const totalPages = Math.ceil(projectsList.length / itemsPerPage);
  const indexOfLastProject = currentPage * itemsPerPage;
  const indexOfFirstProject = indexOfLastProject - itemsPerPage;
  const currentProjects = projectsList.slice(indexOfFirstProject, indexOfLastProject);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
    exit: { opacity: 0, y: -25, transition: { duration: 0.3, ease: "easeIn" } },
  };

  return (
    <section
      id="projects"
      className={`relative py-24 border-t transition-colors duration-300 ${
        theme === "dark"
          ? "bg-[#0B0F19] border-gray-800/50"
          : "bg-white border-gray-200"
      }`}
    >
      {/* Background ambient lighting */}
      {theme === "dark" && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[40%] left-[10%] w-[350px] h-[350px] rounded-full bg-violet-600/5 blur-[100px] bg-gradient-radial" />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header with "View All Projects" at top right */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="mb-4">
              <span className="text-sm font-mono uppercase tracking-widest text-violet-500 font-semibold">
                Projects
              </span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`text-4xl md:text-5xl font-extrabold tracking-tight ${
                theme === "dark" ? "text-white" : "text-gray-900"
              }`}
            >
              My Recent Work
            </motion.h2>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center space-x-2 px-5 py-2.5 border rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                theme === "dark"
                  ? "border-gray-800 bg-gray-900/50 hover:bg-gray-800 hover:border-gray-700 text-gray-300 hover:text-white"
                  : "border-gray-300 bg-white hover:bg-gray-100 text-gray-700 hover:text-violet-600"
              }`}
              id="view-all-projects-btn"
            >
              <span>View All Projects</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        {/* Projects Grid Container with AnimatePresence */}
        <div className="min-h-[500px] relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {currentProjects.map((project) => (
                <motion.div
                  key={project.id}
                  id={project.id}
                  variants={cardVariants}
                  whileHover={{ y: -8, scale: 1.015, transition: { duration: 0.2 } }}
                  onClick={(e) => handleCardClick(e, project.liveUrl)}
                  className={`group flex flex-col h-full rounded-2xl border overflow-hidden transition-all duration-300 cursor-pointer ${
                    theme === "dark"
                      ? "bg-gray-900/40 border-gray-800/80 hover:border-violet-500/50 hover:bg-gray-900/50 glow-purple"
                      : "bg-slate-50 border-gray-200/80 hover:border-violet-500/50 hover:bg-white shadow-sm hover:shadow-md"
                  }`}
                >
                  {/* Image Container with Zoom effect */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      id={`img-${project.id}`}
                    />
                    
                    {/* Visual purple/violet hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-violet-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <div className="flex space-x-3">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 rounded-lg bg-black/60 hover:bg-black/80 text-white backdrop-blur-sm transition-all hover:scale-110"
                          title="View GitHub Repository"
                        >
                          <Github className="w-5 h-5" />
                        </a>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white backdrop-blur-sm transition-all hover:scale-110"
                          title="View Live Site"
                        >
                          <ExternalLink className="w-5 h-5" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Text details container */}
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className={`text-xl font-bold tracking-tight group-hover:text-violet-500 transition-colors ${
                        theme === "dark" ? "text-white" : "text-gray-900"
                      }`}>
                        {project.title}
                      </h3>
                      <span className="text-[11px] font-mono font-bold text-violet-500 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                        Live Preview <ExternalLink className="w-3 h-3" />
                      </span>
                    </div>
                    
                    <p className={`text-sm leading-relaxed mb-6 flex-grow h-[72px] overflow-hidden line-clamp-3 ${
                      theme === "dark" ? "text-gray-400" : "text-gray-600"
                    }`}>
                      {project.description}
                    </p>

                    {/* Tech Pills & Actions Row */}
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-800/10 dark:border-gray-800/50">
                      <div className="flex flex-wrap gap-1.5 max-w-[70%]">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                              theme === "dark"
                                ? "bg-violet-500/10 text-violet-400 border border-violet-500/20"
                                : "bg-violet-50 text-violet-700 border border-violet-100"
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Desktop small buttons for quick view */}
                      <div className="flex items-center space-x-1.5">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`p-1.5 rounded-lg transition-colors ${
                            theme === "dark"
                              ? "text-gray-400 hover:text-white hover:bg-gray-800"
                              : "text-gray-500 hover:text-violet-600 hover:bg-gray-100"
                          }`}
                        >
                          <Github className="w-4 h-4" />
                        </a>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`p-1.5 rounded-lg transition-colors ${
                            theme === "dark"
                              ? "text-gray-400 hover:text-white hover:bg-gray-800"
                              : "text-gray-500 hover:text-violet-600 hover:bg-gray-100"
                          }`}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </div>

                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dynamic SaaS-style Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center space-x-4 mt-16" id="pagination-controls">
            {/* Prev button */}
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className={`p-2.5 rounded-xl border transition-all ${
                currentPage === 1
                  ? "opacity-40 cursor-not-allowed border-transparent text-gray-500"
                  : theme === "dark"
                  ? "border-gray-800 text-gray-300 hover:bg-gray-800 hover:text-white"
                  : "border-gray-200 text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
              aria-label="Previous Page"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Page number buttons */}
            <div className="flex items-center space-x-2">
              {Array.from({ length: totalPages }).map((_, i) => {
                const pageNum = i + 1;
                const isActive = pageNum === currentPage;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`relative px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "text-white"
                        : theme === "dark"
                        ? "text-gray-400 hover:text-white hover:bg-gray-800/40"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                    }`}
                  >
                    {/* Active Page sliding pill background */}
                    {isActive && (
                      <motion.div
                        layoutId="activeCircle"
                        className="absolute inset-0 bg-violet-600 rounded-xl -z-10 shadow-lg shadow-violet-600/30"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{pageNum}</span>
                  </button>
                );
              })}
            </div>

            {/* Next button */}
            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className={`p-2.5 rounded-xl border transition-all ${
                currentPage === totalPages
                  ? "opacity-40 cursor-not-allowed border-transparent text-gray-500"
                  : theme === "dark"
                  ? "border-gray-800 text-gray-300 hover:bg-gray-800 hover:text-white"
                  : "border-gray-200 text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
              aria-label="Next Page"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
