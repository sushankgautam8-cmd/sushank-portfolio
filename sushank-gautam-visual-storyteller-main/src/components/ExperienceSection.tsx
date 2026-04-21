const experiences = [
  {
    role: "Photographer & Photo Editor",
    company: "GS3 Studio, Hetauda",
    points: [
      "Worked on music videos and artist shoots",
      "Managed photography and editing workflow",
      "Delivered professional visual content",
    ],
  },
  {
    role: "Social Media Handler & Designer",
    company: "KTM Consultancy",
    points: [
      "Created social media campaigns and visual content",
      "Developed brand guidelines and marketing material",
    ],
  },
  {
    role: "Creative Designer",
    company: "Hetauda Consultancy",
    points: [
      "Designed promotional graphics and branding assets",
      "Managed digital presence and content strategy",
    ],
  },
  {
    role: "Front-End Developer",
    company: "Freelance / Personal Projects",
    points: [
      "Built modern responsive websites using React & Tailwind CSS",
      "Developed portfolio and business websites for clients",
      "Focused on clean UI/UX and performance optimization",
    ],
  },
];

export function ExperienceSection() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="section-fade mb-16 space-y-4 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-neon-mint">Journey</p>
          <h2 className="font-heading text-4xl font-bold md:text-5xl">
            <span className="gradient-text">Experience</span>
          </h2>
        </div>

        <div className="relative mx-auto max-w-2xl">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-neon-mint/40 via-neon-purple/20 to-transparent md:left-1/2" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <div key={i} className="relative pl-12 md:pl-0">
                {/* Dot */}
                <div className="absolute left-2.5 top-1 h-3 w-3 rounded-full border-2 border-neon-mint bg-background md:left-[calc(50%-6px)]" />

                <div className={`glass-card p-6 md:w-[calc(50%-30px)] ${i % 2 === 0 ? "md:mr-auto" : "md:ml-auto"}`}>
                  <h3 className="font-heading text-lg font-semibold">{exp.role}</h3>
                  <p className="mt-1 text-sm text-neon-mint">{exp.company}</p>
                  <ul className="mt-4 space-y-2">
                    {exp.points.map((point, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="mt-1.5 inline-block h-1 w-1 shrink-0 rounded-full bg-neon-mint/60" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
