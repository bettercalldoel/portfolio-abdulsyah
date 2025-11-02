"use client";
import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSent(true);

    // Reset form after sending (optional)
    setTimeout(() => setSent(false), 3000);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="py-20 px-8 bg-black text-gray-200 border-t border-red-700"
    >
      <h2 className="text-3xl font-bold text-center text-yellow-500 mb-12">
        Contact Me
      </h2>

      <div className="max-w-3xl mx-auto">
        <form
          onSubmit={handleSubmit}
          className="bg-zinc-900 p-8 rounded-2xl border border-red-800 shadow-md shadow-red-900/30 space-y-6"
        >
          <div>
            <label htmlFor="name" className="block text-yellow-500 mb-2 font-medium">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-lg bg-black border border-red-700 text-gray-200 focus:outline-none focus:border-yellow-500"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-yellow-500 mb-2 font-medium">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-lg bg-black border border-red-700 text-gray-200 focus:outline-none focus:border-yellow-500"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-yellow-500 mb-2 font-medium">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full p-3 rounded-lg bg-black border border-red-700 text-gray-200 focus:outline-none focus:border-yellow-500"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-red-700 hover:bg-yellow-500 hover:text-black text-white font-semibold py-3 rounded-lg transition-all shadow-lg shadow-red-800/40"
          >
            Send It
          </button>
        </form>

        {sent && (
          <p className="text-center text-green-400 mt-4">
            ✅ Message sent successfully (dummy)!
          </p>
        )}

        {/* LinkedIn CTA */}
        <div className="mt-10 text-center">
          <a
            href="https://www.linkedin.com/in/abdulsyah"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-yellow-500 text-black font-semibold py-3 px-6 rounded-lg hover:bg-red-700 hover:text-white transition-all shadow-md shadow-yellow-400/40"
          >
            {/* LinkedIn SVG */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5"
            >
              <path
                d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM0 8h5v16H0V8zm7.5 0h4.7v2.17h.07c.65-1.24 2.25-2.55 4.63-2.55 4.95 0 5.86 3.25 5.86 7.48V24h-5v-7.47c0-1.78-.03-4.07-2.48-4.07-2.49 0-2.87 1.94-2.87 3.94V24h-5V8z"
              />
            </svg>
            Connect on LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
