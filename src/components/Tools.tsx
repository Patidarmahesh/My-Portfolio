/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

interface ToolsProps {
  theme: "dark" | "light";
}

export default function Tools({ theme }: ToolsProps) {
  // Brand color based glows
  const toolsList = [
    {
      name: "VS Code",
      glowColor: "rgba(0, 122, 255, 0.4)",
      borderColor: "group-hover:border-blue-500/40",
      id: "tool-vscode",
      svg: (
        <svg viewBox="0 0 24 24" className="w-12 h-12" xmlns="http://www.w3.org/2000/svg">
          <path d="M23.984 6.742a.485.485 0 00-.495-.034l-9.824 5.04-3.155-2.482a.48.48 0 00-.518-.047L.677 14.398a.482.482 0 000 .848l9.315 5.174a.482.482 0 00.518-.047l3.155-2.482 9.824 5.04c.147.076.324.062.457-.034a.483.483 0 00.239-.416V7.158a.483.483 0 00-.239-.416zM15.42 16.71l-2.435-1.916 2.435-1.25v3.166zm-11.83-3.084L11.4 9.176l2.138 1.682-9.948 2.768zm7.842 6.002L3.59 15.651l9.948-2.768-2.138 1.682zm3.988-5.556l-2.435-1.25 2.435-1.916v3.166z" fill="#007ACC"/>
        </svg>
      ),
    },
    {
      name: "Postman",
      glowColor: "rgba(255, 108, 55, 0.4)",
      borderColor: "group-hover:border-orange-500/40",
      id: "tool-postman",
      svg: (
        <svg viewBox="0 0 24 24" className="w-12 h-12" xmlns="http://www.w3.org/2000/svg">
          <rect width="24" height="24" rx="5" fill="#FF6C37"/>
          <path d="M19.122 4.878a1 1 0 00-1.414 0l-4.243 4.243-1.414-1.414a1 1 0 00-1.414 0L6.427 11.92a4 4 0 105.656 5.656l4.243-4.243-1.414-1.414 4.21-4.21a1 1 0 000-1.414v-.017zM9.255 16.159a2.003 2.003 0 11-2.833-2.833 2.003 2.003 0 012.833 2.833zm7.071-7.071l-1.414 1.414-1.414-1.414 1.414-1.414 1.414 1.414z" fill="#FFFFFF"/>
        </svg>
      ),
    },
    {
      name: "MongoDB Compass",
      glowColor: "rgba(71, 162, 72, 0.4)",
      borderColor: "group-hover:border-emerald-500/40",
      id: "tool-compass",
      svg: (
        <svg viewBox="0 0 24 24" className="w-12 h-12" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="11" fill="#111827" stroke="#47A248" strokeWidth="1.5" />
          <circle cx="12" cy="12" r="8" fill="none" stroke="#374151" strokeWidth="1" strokeDasharray="2 2" />
          <path d="M12 5.5C12 5.5 14 9.5 14 11.5C14 13.5 12 17.5 12 18.5C12 17.5 10 13.5 10 11.5C10 9.5 12 5.5 12 5.5Z" fill="#47A248" />
          <path d="M12 5.5C12 5.5 11.5 9.5 12 11.5C12.5 13.5 12 18.5 12 18.5" stroke="#111827" strokeWidth="0.5" />
        </svg>
      ),
    },
    {
      name: "Git",
      glowColor: "rgba(240, 80, 50, 0.4)",
      borderColor: "group-hover:border-red-500/40",
      id: "tool-git",
      svg: (
        <svg viewBox="0 0 24 24" className="w-12 h-12" xmlns="http://www.w3.org/2000/svg">
          <rect width="16" height="16" rx="3" transform="rotate(45 12 12)" fill="#F05032" x="4" y="4" />
          <path d="M12 7v10M12 12l3 3" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="7" r="2.5" fill="#FFFFFF" />
          <circle cx="12" cy="17" r="2.5" fill="#FFFFFF" />
          <circle cx="15" cy="15" r="2.5" fill="#FFFFFF" />
        </svg>
      ),
    },
    {
      name: "Figma",
      glowColor: "rgba(162, 93, 255, 0.4)",
      borderColor: "group-hover:border-purple-500/40",
      id: "tool-figma",
      svg: (
        <svg viewBox="0 0 24 24" className="w-12 h-12" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 5a3 3 0 0 0 3 3V2a3 3 0 0 0-3 3z" fill="#F24E1E" />
          <circle cx="15" cy="5" r="3" fill="#FF7262" />
          <path d="M8 12a3 3 0 0 0 3 3v-6a3 3 0 0 0-3 3z" fill="#A259FF" />
          <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
          <path d="M8 19a3 3 0 0 0 3-3h-3a3 3 0 0 0 0 3z" fill="#0ACF83" />
        </svg>
      ),
    },
    {
      name: "Chrome DevTools",
      glowColor: "rgba(66, 133, 244, 0.4)",
      borderColor: "group-hover:border-[#FBBC05]/40",
      id: "tool-devtools",
      svg: (
        <svg viewBox="0 0 24 24" className="w-12 h-12" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10.5" fill="#374151" stroke="#4B5563" strokeWidth="1" />
          <path d="M12 2a10 10 0 0 0-8.66 15l4.33-7.5a4 4 0 0 1 5.33-1.5L12 2z" fill="#EA4335" />
          <path d="M12 22a10 10 0 0 0 8.66-15l-4.33 7.5a4 4 0 0 1-5.33 1.5L12 22z" fill="#34A853" />
          <path d="M2 12a10 10 0 0 0 15 8.66l-7.5-4.33a4 4 0 0 1-1.5-5.33L2 12z" fill="#FBBC05" />
          <circle cx="12" cy="12" r="3.5" fill="#4285F4" stroke="#374151" strokeWidth="1.5" />
        </svg>
      ),
    },
    {
      name: "Vercel",
      glowColor: "rgba(255, 255, 255, 0.25)",
      borderColor: "group-hover:border-white/40",
      id: "tool-vercel",
      svg: (
        <svg viewBox="0 0 24 24" className="w-12 h-12" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L2 22h20L12 2z" fill={theme === "dark" ? "#FFFFFF" : "#111827"} />
        </svg>
      ),
    },
    {
      name: "Netlify",
      glowColor: "rgba(32, 192, 194, 0.4)",
      borderColor: "group-hover:border-teal-500/40",
      id: "tool-netlify",
      svg: (
        <svg viewBox="0 0 24 24" className="w-12 h-12" xmlns="http://www.w3.org/2000/svg">
          <path d="M11.66 2.18a.5.5 0 01.68 0l9.48 9.1a.5.5 0 010 .72l-9.48 9.1a.5.5 0 01-.68 0L2.18 12a.5.5 0 010-.72l9.48-9.1z" fill="#00C7B7" opacity="0.15" />
          <path d="M12 5.5l5 4.8-5 4.8-5-4.8 5-4.8z" fill="#00C7B7" />
          <path d="M12 11.5l3.2 3.1-3.2 3.1-3.2-3.1 3.2-3.1z" fill="#24B3A7" />
          <path d="M12 15l1.6 1.5-1.6 1.5-1.6-1.5 1.6-1.5z" fill="#148F85" />
        </svg>
      ),
    },
  ];

  // Minor tools/services for the horizontal infinite sliding marquee
  const marqueeItems = [
    { name: "Docker", icon: "🐳" },
    { name: "AWS", icon: "☁️" },
    { name: "Firebase", icon: "🔥" },
    { name: "Supabase", icon: "⚡" },
    { name: "Tailwind CSS", icon: "🎨" },
    { name: "npm", icon: "📦" },
    { name: "Vite", icon: "⚡" },
    { name: "Redux", icon: "🔄" },
    { name: "GraphQL", icon: "🕸️" },
    { name: "Heroku", icon: "🟣" },
  ];

  return (
    <section
      id="tools"
      className={`relative py-24 border-t transition-colors duration-300 ${
        theme === "dark"
          ? "bg-[#0B0F19] border-gray-800/50"
          : "bg-white border-gray-200"
      }`}
    >
      {/* Background ambient lighting */}
      {theme === "dark" && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[30%] right-[15%] w-[350px] h-[350px] rounded-full bg-emerald-600/5 blur-[120px] bg-gradient-radial" />
          <div className="absolute bottom-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-violet-600/5 blur-[100px] bg-gradient-radial" />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="mb-4">
          <span className="text-sm font-mono uppercase tracking-widest text-emerald-500 font-semibold">
            TOOLS I USE
          </span>
        </div>

        <div className="mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className={`text-4xl md:text-5xl font-extrabold tracking-tight ${
              theme === "dark" ? "text-white" : "text-gray-900"
            }`}
          >
            Tools & Technologies
          </motion.h2>
        </div>

        {/* 2x4 Clean Responsive Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20" id="tools-main-grid">
          {toolsList.map((tool, idx) => (
            <motion.div
              key={tool.id}
              id={tool.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{
                y: -8,
                scale: 1.05,
                boxShadow: `0 10px 25px -5px ${tool.glowColor}, 0 8px 10px -6px ${tool.glowColor}`,
                transition: { type: "spring", stiffness: 400, damping: 15 },
              }}
              className={`group p-8 rounded-2xl border flex flex-col items-center justify-center text-center transition-all cursor-pointer ${
                theme === "dark"
                  ? `bg-[#111827]/40 border-gray-800/80 ${tool.borderColor}`
                  : `bg-slate-50 border-gray-200/80 hover:bg-white ${tool.borderColor} shadow-sm`
              }`}
            >
              {/* Brand Logo Container */}
              <div className="mb-4 flex items-center justify-center w-16 h-16 rounded-xl bg-slate-900/5 dark:bg-black/20 transition-transform group-hover:scale-110 duration-300">
                {tool.svg}
              </div>
              <span className={`text-base font-bold tracking-tight ${
                theme === "dark" ? "text-white" : "text-gray-800"
              }`}>
                {tool.name}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Infinite Horizontal Logo Marquee */}
        <div className="relative mt-16 overflow-hidden py-4 border-t border-b border-dashed border-gray-800/20 dark:border-gray-800/40">
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#0B0F19] to-transparent pointer-events-none z-10 hidden dark:block" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#0B0F19] to-transparent pointer-events-none z-10 hidden dark:block" />
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-white to-transparent pointer-events-none z-10 block dark:hidden" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white to-transparent pointer-events-none z-10 block dark:hidden" />
          
          <div className="flex w-max" id="tools-infinite-marquee">
            {/* Sliding Track 1 */}
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                ease: "linear",
                duration: 25,
                repeat: Infinity,
              }}
              className="flex space-x-12 pr-12 items-center"
            >
              {marqueeItems.concat(marqueeItems).map((item, index) => (
                <div
                  key={`${item.name}-${index}`}
                  className={`flex items-center space-x-2.5 px-4 py-2 rounded-xl border text-sm font-semibold whitespace-nowrap cursor-pointer ${
                    theme === "dark"
                      ? "bg-gray-900/40 border-gray-800/60 text-gray-400 hover:text-white hover:border-violet-500/20"
                      : "bg-slate-50 border-gray-200 text-gray-600 hover:text-violet-600 hover:border-violet-200"
                  }`}
                >
                  <span className="text-base">{item.icon}</span>
                  <span>{item.name}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
