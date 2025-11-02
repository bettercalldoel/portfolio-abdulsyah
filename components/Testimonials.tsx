"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Walter White",
      role: "Product Manager at Heisenberg Chemical",
      feedback:
        "Abdul was exceptional throughout the project. The website was delivered ahead of schedule with outstanding performance and design quality.",
      photo: "/testimonials/client1.jpg",
    },
    {
      name: "Gustavo Frings",
      role: "Founder of Los Polos Hermanos",
      feedback:
        "Highly professional and easy to communicate with. Abdul understood the requirements perfectly and brought my idea to life seamlessly.",
      photo: "/testimonials/client2.jpg",
    },
    {
      name: "Lalo Salamanca",
      role: "CTO at Don Eladio Ltd",
      feedback:
        "Abdul’s technical expertise and eye for detail made a huge difference. The final product exceeded our expectations in both usability and aesthetics.",
      photo: "/testimonials/client3.jpg",
    },
  ];

  return (
    <section
      id="testimonials"
      className="py-20 px-8 bg-black text-gray-200 border-t border-red-700"
    >
      <h2 className="text-3xl font-bold text-center text-gold mb-12">
        Testimonials
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            viewport={{ once: true }}
            className="bg-zinc-900 p-6 rounded-2xl border border-red-800 hover:border-gold hover:scale-105 transition shadow-md shadow-red-900/30 flex flex-col items-center text-center"
          >
            <div className="w-20 h-20 relative mb-4">
              <Image
                src={t.photo}
                alt={t.name}
                fill
                className="object-cover rounded-full border-2 border-gold"
              />
            </div>

            <p className="italic text-gray-300 mb-4">“{t.feedback}”</p>

            <h4 className="text-red-500 font-semibold">{t.name}</h4>
            <p className="text-sm text-gray-500">{t.role}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
