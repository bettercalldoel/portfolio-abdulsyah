import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 px-8 bg-black border-t border-red-800"
    >
      <h2 className="text-3xl font-bold text-center text-gold mb-12">
        About Me
      </h2>

      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10">
        {/* Profile Photo */}
        <div className="shrink-0">
          <Image
            src="/profile.jpg"
            alt="Abdul Syah"
            width={260}
            height={260}
            className="rounded-2xl object-cover border-4 border-red-700 shadow-lg shadow-red-900 hover:scale-105 transition"
          />
        </div>

        {/* Text Content */}
        <div className="text-gray-400 leading-relaxed max-w-2xl">
          <p>
            I’m{" "}
            <span className="text-red-500 font-semibold">Abdul Syah</span>, a
            passionate fullstack web developer who enjoys turning complex
            problems into simple, elegant, and intuitive digital solutions.
          </p>

          <p className="mt-4">
            I focus on building modern web applications using{" "}
            <span className="text-gold font-medium">
              Next.js, React, Node.js, and Tailwind CSS
            </span>
            . My passion lies in crafting smooth user experiences that balance
            creativity, performance, and functionality.
          </p>

          <p className="mt-4">
            When I’m not coding, I explore design principles, refine my workflow,
            and collaborate with others on exciting tech projects.
          </p>
        </div>
      </div>
    </section>
  );
}
