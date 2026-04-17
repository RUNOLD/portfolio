"use client";

import { motion } from "framer-motion";
import { Home, FolderGit2, User, Mail } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const NAV_ITEMS = [
  { icon: Home, label: "Home", href: "#" },
  { icon: FolderGit2, label: "Projects", href: "#projects" },
  { icon: User, label: "About", href: "#about" },
  { icon: Mail, label: "Contact", href: "#contact" },
];

export function FloatingDock() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      <motion.nav
        className="flex items-center gap-4 px-6 py-4 rounded-full bg-[#020617]/70 backdrop-blur-xl border border-white/10 shadow-2xl"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
      >
        {NAV_ITEMS.map((item, index) => {
          const Icon = item.icon;
          const isHovered = hoveredIndex === index;

          return (
            <Link
              key={index}
              href={item.href}
              className="relative group p-3 rounded-full transition-colors hover:bg-white/5"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <Icon
                strokeWidth={1.5}
                className={`w-6 h-6 transition-all duration-300 ${
                  isHovered ? "text-[#00f0ff] scale-110" : "text-slate-400 group-hover:text-white"
                }`}
              />
              {isHovered && (
                <motion.div
                  layoutId="dock-glow"
                  className="absolute inset-0 rounded-full border border-[#00f0ff]/50 shadow-[0_0_20px_-3px_rgba(0,240,255,0.4)] pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                />
              )}
            </Link>
          );
        })}
      </motion.nav>
    </div>
  );
}
