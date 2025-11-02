"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = ["About", "Skills", "Portfolio", "Experience", "Testimonials", "Contact"];

  return (
    <nav className="fixed w-full z-50 bg-black/80 backdrop-blur-sm border-b border-red-700 text-gray-200">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <motion.div whileHover={{ scale: 1.05 }}>
          <Image src="/logo-doel.png" alt="Doel Logo" width={60} height={60} />
        </motion.div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="hover:text-gold transition-colors"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-red-500 text-2xl"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <motion.ul
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-black border-t border-red-700 text-center py-4"
        >
          {links.map((link) => (
            <li key={link} className="py-2">
              <a
                href={`#${link.toLowerCase()}`}
                className="hover:text-gold transition-colors"
                onClick={() => setOpen(false)}
              >
                {link}
              </a>
            </li>
          ))}
        </motion.ul>
      )}
    </nav>
  );
}
