"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="flex flex-col items-center justify-center text-center min-h-screen bg-linear-to-b from-black via-zinc-900 to-black px-6"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <Image
          src="/logo-doel.png"
          alt="Doel Logo"
          width={260}
          height={130}
          className="drop-shadow-[0_0_15px_rgba(255,0,0,0.7)]"
        />
      </motion.div>

      <motion.h2
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6 text-xl text-red-500 tracking-widest uppercase"
      >
        Fullstack Developer
      </motion.h2>

      <motion.p
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-4 max-w-xl text-gray-400"
      >
        I build fast, elegant, and powerful web experiences — blending creativity with functionality.
      </motion.p>

      <motion.a
        href="#portfolio"
        whileHover={{ scale: 1.05 }}
        className="mt-8 px-6 py-3 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 shadow-lg shadow-red-900 transition"
      >
        View My Work
      </motion.a>
    </section>
  );
}
