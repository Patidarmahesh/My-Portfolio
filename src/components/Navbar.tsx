/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sun, Moon, Menu, X } from "lucide-react";

interface NavbarProps {
  theme: "dark" | "light";
  toggleTheme: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Navbar({
  theme,
  toggleTheme,
  activeSection,
  setActiveSection,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    const id = href.replace("#", "");
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? theme === "dark"
            ? "bg-[#0A0C10]/80 backdrop-blur-md border-b border-gray-800/50 py-3 shadow-lg"
            : "bg-white/80 backdrop-blur-md border-b border-gray-200/50 py-3 shadow-md"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center"
        >
          <button
            onClick={() => handleLinkClick("#home")}
            className="text-2xl font-bold font-sans tracking-tight cursor-pointer"
            id="logo-button"
          >
            <span className={theme === "dark" ? "text-white" : "text-gray-900"}>
              Mahesh
            </span>
            <span className="text-violet-500">.</span>
          </button>
        </motion.div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-8" id="desktop-nav">
          {navLinks.map((link, idx) => {
            const id = link.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <motion.button
                key={link.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={() => handleLinkClick(link.href)}
                className={`relative py-1 text-sm font-medium tracking-wide transition-colors cursor-pointer ${
                  isActive
                    ? theme === "dark"
                      ? "text-white"
                      : "text-violet-600"
                    : theme === "dark"
                    ? "text-gray-400 hover:text-white"
                    : "text-gray-600 hover:text-violet-600"
                }`}
                id={`nav-link-${id}`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-violet-500 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.button>
            );
          })}
        </nav>

        {/* Right Actions: Theme Toggle + Menu Button */}
        <div className="flex items-center space-x-4">
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-colors cursor-pointer ${
              theme === "dark"
                ? "bg-gray-900 hover:bg-gray-800 text-yellow-400 border border-gray-800"
                : "bg-gray-100 hover:bg-gray-200 text-violet-600 border border-gray-200"
            }`}
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            id="theme-toggle"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </motion.button>

          {/* Mobile Hamburguer */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                theme === "dark"
                  ? "text-gray-300 hover:text-white hover:bg-gray-800"
                  : "text-gray-700 hover:text-violet-600 hover:bg-gray-100"
              }`}
              id="mobile-menu-toggle"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className={`md:hidden border-b transition-colors ${
              theme === "dark"
                ? "bg-[#0A0C10] border-gray-800"
                : "bg-white border-gray-200"
            }`}
            id="mobile-nav-container"
          >
            <div className="px-6 py-4 space-y-3 flex flex-col">
              {navLinks.map((link) => {
                const id = link.href.replace("#", "");
                const isActive = activeSection === id;
                return (
                  <button
                    key={link.name}
                    onClick={() => handleLinkClick(link.href)}
                    className={`py-2 text-left text-base font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? "text-violet-500 font-bold"
                        : theme === "dark"
                        ? "text-gray-400 hover:text-white"
                        : "text-gray-600 hover:text-violet-600"
                    }`}
                    id={`mobile-nav-link-${id}`}
                  >
                    {link.name}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
