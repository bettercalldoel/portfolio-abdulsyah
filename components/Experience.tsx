export default function Experience() {
  const experiences = [
    {
      role: "Production Engineer",
      company: "Pionir Beton Industri",
      period: "2019 - Present",
      desc: "Leading a production process from all the batching plants.",
    },
    {
      role: "Full Stack Developer",
      company: "Freelance",
      period: "2025",
      desc: "trying for my best as a newbie on this industry still and never stop growing for this chance.",
    },
  ];

  return (
    <section id="experience" className="py-20 px-8 bg-zinc-950 text-gray-200">
      <h2 className="text-3xl font-bold text-center text-gold mb-10">Experience</h2>
      <div className="max-w-4xl mx-auto space-y-8">
        {experiences.map((exp, i) => (
          <div key={i} className="border-l-4 border-red-700 pl-6">
            <h3 className="text-xl font-semibold text-red-500">{exp.role}</h3>
            <p className="text-gray-400">{exp.company} • {exp.period}</p>
            <p className="mt-2 text-gray-300">{exp.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
