/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Github, Linkedin, Twitter, Instagram, ArrowRight, PhoneCall } from "lucide-react";
import DeveloperSvg from "./DeveloperSvg";

interface HeroProps {
  theme: "dark" | "light";
  onViewProjects: () => void;
  onContactMe: () => void;
}

export default function Hero({ theme, onViewProjects, onContactMe }: HeroProps) {
  // Social link actions
  const socialLinks = [
    { name: "GitHub", icon: <Github className="w-5 h-5" />, href: "https://github.com", id: "hero-github" },
    { name: "LinkedIn", icon: <Linkedin className="w-5 h-5" />, href: "https://linkedin.com", id: "hero-linkedin" },
    { name: "Twitter", icon: <Twitter className="w-5 h-5" />, href: "https://twitter.com", id: "hero-twitter" },
    { name: "Instagram", icon: <Instagram className="w-5 h-5" />, href: "https://instagram.com", id: "hero-instagram" },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  const imageContainerVariants = {
    hidden: { opacity: 0, scale: 0.9, rotate: -2 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { type: "spring", stiffness: 80, damping: 20, delay: 0.4 },
    },
  };

  return (
    <section
      id="home"
      className={`relative min-h-screen pt-32 pb-16 flex items-center justify-center overflow-hidden transition-colors duration-300 ${
        theme === "dark"
          ? "bg-[#0A0C10]"
          : "bg-slate-50"
      }`}
    >
      {/* Background Radial Gradients for Dark Theme depth */}
      {theme === "dark" && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[20%] right-[10%] w-[400px] h-[400px] rounded-full bg-violet-600/10 blur-[120px] bg-gradient-radial" />
          <div className="absolute bottom-[10%] left-[5%] w-[350px] h-[350px] rounded-full bg-emerald-600/5 blur-[100px] bg-gradient-radial" />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side: Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col justify-center"
        >
          {/* Greeting */}
          <motion.div variants={itemVariants} className="flex items-center space-x-2 mb-4">
            <span className={`text-base font-semibold tracking-wider uppercase px-3 py-1 rounded-full ${
              theme === "dark" ? "bg-violet-500/10 text-violet-400" : "bg-violet-100 text-violet-700"
            }`}>
              Hi, I'm Mahesh 👋
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className={`text-4xl md:text-5xl xl:text-6xl font-extrabold font-sans tracking-tight leading-[1.15] mb-6 ${
              theme === "dark" ? "text-white" : "text-gray-900"
            }`}
            id="hero-heading"
          >
            MERN Stack & <br />
            <span className="text-gradient-purple">React Native Developer</span>
          </motion.h1>

          {/* Short Bio */}
          <motion.p
            variants={itemVariants}
            className={`text-base md:text-lg font-sans font-light leading-relaxed mb-8 max-w-xl ${
              theme === "dark" ? "text-gray-400" : "text-gray-600"
            }`}
            id="hero-bio"
          >
            I specialize in building scalable web and mobile applications that help startups and businesses turn their ideas into real, high-performing products. I don't just focus on code — I focus on solving business problems, improving performance, and creating smooth user experiences.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mb-12">
            <button
              onClick={onViewProjects}
              className="flex items-center justify-center space-x-2 px-8 py-4 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-xl shadow-lg shadow-violet-500/20 hover:shadow-violet-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
              id="hero-view-projects-btn"
            >
              <span>View Projects</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={onContactMe}
              className={`flex items-center justify-center space-x-2 px-8 py-4 font-semibold rounded-xl border hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer ${
                theme === "dark"
                  ? "border-gray-700 hover:bg-gray-900 text-white"
                  : "border-gray-300 hover:bg-gray-100 text-gray-800"
              }`}
              id="hero-contact-btn"
            >
              <span>Contact Me</span>
              <PhoneCall className="w-5 h-5" />
            </button>
          </motion.div>

          {/* Connect With Me (Socials) */}
          <motion.div variants={itemVariants} className="flex flex-col space-y-3">
            <span className={`text-xs font-mono uppercase tracking-widest ${
              theme === "dark" ? "text-gray-500" : "text-gray-400"
            }`}>
              Connect with me
            </span>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  id={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-xl border transition-all hover:scale-110 ${
                    theme === "dark"
                      ? "border-gray-800 bg-gray-900/50 hover:bg-gray-800 hover:border-violet-500 text-gray-400 hover:text-white glow-purple"
                      : "border-gray-200 bg-white hover:bg-gray-100 hover:border-violet-500 text-gray-600 hover:text-violet-600 shadow-sm"
                  }`}
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side: Floating Tech Illustration */}
        <motion.div
          variants={imageContainerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-5 flex justify-center items-center relative"
        >
          {/* Main Illustration container with infinite gentle floating animation */}
          <motion.div
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative w-full max-w-[420px] aspect-square flex items-center justify-center"
          >
            {/* The high-quality responsive SVG illustration */}
            <DeveloperSvg theme={theme} />
          </motion.div>

          {/* Soft backlighting */}
          <div className="absolute w-[80%] h-[80%] -z-10 rounded-full bg-violet-500/10 blur-[80px]" />
        </motion.div>
      </div>
    </section>
  );
}
