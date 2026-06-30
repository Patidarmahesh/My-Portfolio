/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

interface DeveloperSvgProps {
  theme: "dark" | "light";
}

export default function DeveloperSvg({ theme }: DeveloperSvgProps) {
  // Brand colors based on theme
  const accentColor = "#7C3AED"; // Purple
  const secondaryAccent = "#10B981"; // Emerald
  const textColor = theme === "dark" ? "#E5E7EB" : "#374151";
  const deskColor = theme === "dark" ? "#1F2937" : "#D1D5DB";
  const laptopColor = theme === "dark" ? "#4B5563" : "#9CA3AF";
  const screenGlow = theme === "dark" ? "rgba(124, 76, 237, 0.25)" : "rgba(124, 76, 237, 0.08)";

  return (
    <svg
      viewBox="0 0 500 500"
      className="w-full h-full max-w-[420px] select-none"
      xmlns="http://www.w3.org/2000/svg"
      id="dev-vector-svg"
    >
      <defs>
        {/* Glow Filters */}
        <filter id="glow-purple-svg" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <filter id="glow-emerald-svg" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        
        {/* Gradients */}
        <linearGradient id="purpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
        <linearGradient id="emeraldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#312E81" />
          <stop offset="100%" stopColor="#1E1B4B" />
        </linearGradient>
      </defs>

      {/* Background circular ambient glowing aura */}
      <motion.circle
        cx="250"
        cy="250"
        r="180"
        fill={theme === "dark" ? "rgba(124, 58, 237, 0.03)" : "rgba(124, 58, 237, 0.01)"}
        animate={{
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Desk surface */}
      <rect x="50" y="380" width="400" height="12" rx="6" fill={deskColor} />
      <path d="M100 392 L90 470" stroke={deskColor} strokeWidth="8" strokeLinecap="round" />
      <path d="M400 392 L410 470" stroke={deskColor} strokeWidth="8" strokeLinecap="round" />

      {/* --- DEVELOPER CHARACTER (On the Right, looking LEFT) --- */}
      {/* Developer Chair */}
      <path
        d="M370 290 L400 290 L400 390 M380 390 L380 460"
        stroke={theme === "dark" ? "#374151" : "#9CA3AF"}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <rect x="360" y="270" width="15" height="80" rx="4" fill="#4B5563" transform="rotate(-10 360 270)" />

      {/* Developer Body */}
      {/* Torso */}
      <path
        d="M340 280 C365 280, 385 300, 385 340 L375 390 L330 390 Z"
        fill="url(#purpleGrad)"
      />
      
      {/* Head & Face (Looking LEFT) */}
      <circle cx="345" cy="210" r="28" fill="#FBCFE8" /> {/* Skin */}
      {/* Hair (Facing Left, so back of hair is on right/top) */}
      <path
        d="M325 190 C325 175, 375 170, 370 210 C370 220, 360 225, 355 220 C350 215, 345 225, 335 220 Z"
        fill="#1F2937"
      />
      {/* Face features (Simple minimalistic style facing left) */}
      {/* Nose pointing left */}
      <path d="M316 210 L311 213 L317 217" stroke="#FBCFE8" strokeWidth="3" fill="#FBCFE8" strokeLinejoin="round" />
      {/* Eye looking left */}
      <circle cx="324" cy="204" r="2.5" fill="#1F2937" />
      {/* Glasses (Stylish, looking left) */}
      <rect x="316" y="198" width="14" height="12" rx="3" fill="none" stroke={accentColor} strokeWidth="2.5" />
      <line x1="330" y1="204" x2="340" y2="204" stroke={accentColor} strokeWidth="2" />

      {/* Developer Arms & Hands (Typing on laptop to the left) */}
      {/* Back arm */}
      <path
        d="M355 300 L300 325 L245 340"
        stroke="#E9D5FF"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.7"
      />
      {/* Front arm */}
      <path
        d="M340 305 L285 330 L235 342"
        stroke="#F472B6"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* --- LAPTOP (To the left of developer, facing right) --- */}
      {/* Screen glow cone */}
      <polygon
        points="220,260 220,345 320,340 320,220"
        fill={screenGlow}
        className="pointer-events-none"
      />
      
      {/* Laptop Base */}
      <rect x="180" y="342" width="70" height="6" rx="3" fill={laptopColor} />
      {/* Laptop Screen (angled open) */}
      <line x1="235" y1="342" x2="215" y2="270" stroke={laptopColor} strokeWidth="6" strokeLinecap="round" />
      {/* Laptop logo (Purple mini circle) */}
      <circle cx="223" cy="303" r="3" fill={accentColor} />

      {/* --- FLOATING TECH ELEMENTS & DECORATIONS (To the left / around) --- */}
      
      {/* Large React Logo Symbol */}
      <motion.g
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="cursor-pointer"
      >
        <ellipse cx="140" cy="180" rx="30" ry="10" fill="none" stroke="#61DAFB" strokeWidth="2" transform="rotate(30 140 180)" />
        <ellipse cx="140" cy="180" rx="30" ry="10" fill="none" stroke="#61DAFB" strokeWidth="2" transform="rotate(90 140 180)" />
        <ellipse cx="140" cy="180" rx="30" ry="10" fill="none" stroke="#61DAFB" strokeWidth="2" transform="rotate(150 140 180)" />
        <circle cx="140" cy="180" r="5" fill="#61DAFB" />
      </motion.g>

      {/* Floating Database Cylinders */}
      <motion.g
        animate={{
          y: [0, -8, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="cursor-pointer"
      >
        <rect x="90" y="270" width="36" height="40" rx="8" fill="url(#emeraldGrad)" />
        <ellipse cx="108" cy="270" rx="18" ry="6" fill="#A7F3D0" />
        <ellipse cx="108" cy="285" rx="18" ry="6" fill="none" stroke="#A7F3D0" strokeWidth="2" />
        <ellipse cx="108" cy="300" rx="18" ry="6" fill="none" stroke="#A7F3D0" strokeWidth="2" />
      </motion.g>

      {/* Coffee Mug on the desk */}
      <rect x="270" y="355" width="14" height="25" rx="3" fill="#EF4444" />
      {/* Handle */}
      <path d="M284 360 C290 360, 290 372, 284 372" stroke="#EF4444" strokeWidth="3" fill="none" />
      {/* Steam rising */}
      <motion.path
        d="M273 348 Q275 344 273 340 T273 332"
        stroke={textColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        animate={{
          y: [0, -4, 0],
          opacity: [0.3, 0.8, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
      />

      {/* Code syntax tags </ > floating around */}
      <motion.g
        animate={{
          y: [0, -10, 0],
          x: [0, 5, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      >
        <rect x="60" y="110" width="70" height="30" rx="15" fill={theme === "dark" ? "#1F2937" : "#E5E7EB"} stroke={accentColor} strokeWidth="1.5" />
        <text x="95" y="130" textAnchor="middle" fill={accentColor} fontSize="14" fontWeight="bold" fontFamily="monospace">
          &lt;/&gt;
        </text>
      </motion.g>

      {/* Interactive web box representation */}
      <motion.g
        animate={{
          y: [0, 8, 0],
          x: [0, -4, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      >
        <rect x="200" y="70" width="120" height="80" rx="12" fill={theme === "dark" ? "rgba(17, 24, 39, 0.9)" : "rgba(255, 255, 255, 0.9)"} stroke={accentColor} strokeWidth="2" filter="url(#glow-purple-svg)" />
        {/* Browser Header Bar */}
        <line x1="200" y1="90" x2="320" y2="90" stroke={theme === "dark" ? "#374151" : "#E5E7EB"} strokeWidth="1.5" />
        <circle cx="212" cy="80" r="3" fill="#EF4444" />
        <circle cx="220" cy="80" r="3" fill="#FBBF24" />
        <circle cx="228" cy="80" r="3" fill="#34D399" />
        {/* Mock content lines */}
        <rect x="210" y="100" width="80" height="6" rx="3" fill={accentColor} opacity="0.6" />
        <rect x="210" y="112" width="60" height="6" rx="3" fill={secondaryAccent} opacity="0.6" />
        <rect x="210" y="124" width="90" height="6" rx="3" fill={textColor} opacity="0.3" />
        {/* Mini Cursor */}
        <polygon points="280,130 286,140 282,141 280,130" fill="#F472B6" />
      </motion.g>

      {/* Sparkles / Light nodes */}
      <motion.circle
        cx="180"
        cy="230"
        r="4"
        fill="#FBBF24"
        animate={{ scale: [0.5, 1.2, 0.5], opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.circle
        cx="380"
        cy="150"
        r="3"
        fill={accentColor}
        animate={{ scale: [1, 0.4, 1], opacity: [1, 0.2, 1] }}
        transition={{ duration: 4, repeat: Infinity, delay: 1 }}
      />
      <motion.circle
        cx="100"
        cy="210"
        r="5"
        fill={secondaryAccent}
        animate={{ scale: [0.6, 1.3, 0.6], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 3.5, repeat: Infinity, delay: 1.5 }}
      />
    </svg>
  );
}
