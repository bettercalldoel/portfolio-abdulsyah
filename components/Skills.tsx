import Image from "next/image";

export default function Skills() {
  const skills = [
    { name: "Next.js", logo: "/skills/nextjslogo.png" },
    { name: "React", logo: "/skills/reactjslogo.png" },
    { name: "TypeScript", logo: "/skills/typescript.png" },
    { name: "Tailwind CSS", logo: "/skills/tailwindlogo.png" },
    { name: "Node.js", logo: "/skills/nodejslogo.png" },
    { name: "Framer Motion", logo: "/skills/framer.png" },
  ];

  return (
    <section id="skills" className="py-20 px-8 bg-zinc-950 text-gray-200">
      <h2 className="text-3xl font-bold text-center text-gold mb-10">Skills</h2>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-8 max-w-4xl mx-auto place-items-center">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="group flex flex-col items-center justify-center bg-zinc-900 p-5 rounded-xl border border-red-800 hover:border-gold hover:scale-110 transition duration-300 shadow-md shadow-red-900/20"
          >
            <div className="w-16 h-16 relative">
              <Image
                src={skill.logo}
                alt={skill.name}
                fill
                className="object-contain"
              />
            </div>
            <p className="mt-3 text-sm text-gray-400 group-hover:text-gold transition">
              {skill.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
