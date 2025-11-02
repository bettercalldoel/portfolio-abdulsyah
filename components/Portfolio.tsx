"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    title: "Personal Portfolio Website",
    technologies: ["Next.js", "Tailwind CSS", "TypeScript", "Framer Motion", "Vercel"],
    image: "/projects/portfolio.png",
    situation:
      "Got this task for my second code challange as a Purwadhika student,since i didn't have any experience in real life project as full stack developer so this is become my first.",
    task:
      "My goal was to design and develop a single-page portfolio with elegant animations, responsive layout, and clear project presentations.",
    action:
      "Using Next.js and Tailwind CSS, I built each section modularly (Hero, About, Skills, Portfolio, Experience, Testimonials, Contact). Framer Motion was integrated for smooth animations, while Vercel handled deployment and CI/CD setup.",
    result:
      "Who doesn't love Breaking Bad? yes this is a portfolio web that inspired from Saul charcater from that Tv series,but still keeping the efficiency,responsive and simple design",
  },
  {
    title: "Todo List Web App",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    image: "/projects/todo.png",
    situation:
      "I built this project as a practice to strengthen my React fundamentals and component-based design skills.",
    task:
      "The goal was to create a responsive, functional Todo App that allows users to add, mark, and delete tasks using local state management.",
    action:
      "I implemented the app using React Hooks (useState, useEffect), styled with Tailwind, and separated logic for better reusability. The UI was built to resemble a clean.",
    result:
      "Successfully demonstrated modular state handling and reusable components. The app loads instantly and maintains data during the session, offering a smooth UX.",
  },
  {
    title: "Testimonials Grid Section",
    technologies: ["HTML", "CSS", "Figma"],
    image: "/projects/testimonial-grid.png",
    situation:
      "This project was inspired by a Figma challenge to convert a design into a pixel-perfect layout.",
    task:
      "The objective was to build a responsive testimonials section that looks professional on both desktop and mobile devices.",
    action:
      "I used semantic HTML and CSS Grid to precisely position each testimonial card, maintaining perfect spacing and alignment as per the Figma mockup.",
    result:
      "The final layout matched the design 1:1 and was praised for its responsiveness and clean grid composition.",
  },
];

export default function Portfolio() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="portfolio" className="py-20 px-8 bg-black text-gray-100">
      <h2 className="text-3xl font-bold text-center text-gold mb-12">
        Portfolio
      </h2>

      <div className="grid gap-10 md:grid-cols-2 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            layout
            className={`cursor-pointer border rounded-2xl bg-zinc-950 overflow-hidden transition-all duration-500 ${
              activeIndex === index
                ? "border-gold scale-105"
                : "border-red-800 hover:border-gold hover:scale-105"
            }`}
            onClick={() =>
              setActiveIndex(activeIndex === index ? null : index)
            }
          >
            <Image
              src={project.image}
              alt={project.title}
              width={800}
              height={400}
              className="w-full h-56 object-cover border-b border-red-800"
            />

            <div className="p-6">
              <h3 className="text-2xl font-semibold text-red-500">
                {project.title}
              </h3>
              <p className="text-sm text-gray-400 mt-2">
                {project.technologies.join(", ")}
              </p>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    key="details"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.5 }}
                    className="mt-5 space-y-4 text-gray-300"
                  >
                    <div>
                      <span className="text-gold font-semibold">Situation:</span>
                      <p>{project.situation}</p>
                    </div>

                    <div>
                      <span className="text-gold font-semibold">Task:</span>
                      <p>{project.task}</p>
                    </div>

                    <div>
                      <span className="text-gold font-semibold">Action:</span>
                      <p>{project.action}</p>
                    </div>

                    <div>
                      <span className="text-gold font-semibold">Result:</span>
                      <p>{project.result}</p>
                    </div>

                    <div>
                      <span className="text-gold font-semibold">
                        Technologies:
                      </span>
                      <p>{project.technologies.join(", ")}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
