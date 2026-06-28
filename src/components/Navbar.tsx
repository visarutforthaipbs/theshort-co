"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full border-b border-neutral-900 bg-[#121212]/80 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-1 group">
          <span className="font-prompt text-xl font-extrabold tracking-wider text-[#FAFAFA] transition-colors duration-300 group-hover:text-neutral-300">
            THE SHORT CO
          </span>
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF4B3E] animate-pulse"></span>
        </a>

        {/* Action Button */}
        <div>
          <a
            href="#pricing"
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-neutral-800 bg-[#121212] px-6 py-2.5 text-sm font-medium text-[#FAFAFA] transition-all hover:border-[#FF4B3E]/50"
          >
            {/* Glowing background on hover */}
            <span className="absolute inset-0 -z-10 bg-gradient-to-r from-[#FF4B3E]/0 via-[#FF4B3E]/10 to-[#FF4B3E]/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            
            <span className="font-sarabun flex items-center gap-2">
              ปรึกษาแผนแคมเปญ
              <svg
                className="h-4.5 w-4.5 transform transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </motion.header>
  );
}
