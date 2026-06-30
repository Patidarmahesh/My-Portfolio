/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface FooterProps {
  theme: "dark" | "light";
}

export default function Footer({ theme }: FooterProps) {
  const quickLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Experience", id: "experience" },
    { name: "Contact", id: "contact" },
  ];

  const handleLinkClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer
      id="footer"
      className={`border-t py-12 transition-colors duration-300 ${
        theme === "dark"
          ? "bg-[#0A0C10] border-gray-800/60"
          : "bg-white border-gray-200"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand Logo */}
        <div>
          <button
            onClick={() => handleLinkClick("home")}
            className="text-xl font-bold tracking-tight cursor-pointer"
            id="footer-logo-btn"
          >
            <span className={theme === "dark" ? "text-white" : "text-gray-900"}>
              Mahesh
            </span>
            <span className="text-violet-500">.</span>
          </button>
        </div>

        {/* Copyright notice */}
        <div className={`text-sm ${
          theme === "dark" ? "text-gray-500" : "text-gray-400"
        }`}>
          <span>&copy; {new Date().getFullYear()} Mahesh Patidar. All rights reserved.</span>
        </div>

        {/* Quick links */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {quickLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                theme === "dark"
                  ? "text-gray-500 hover:text-white"
                  : "text-gray-400 hover:text-violet-600"
              }`}
              id={`footer-link-${link.id}`}
            >
              {link.name}
            </button>
          ))}
        </div>

      </div>
    </footer>
  );
}
