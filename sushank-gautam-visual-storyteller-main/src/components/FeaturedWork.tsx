const projects = [
  {
    title: "Social Media Campaign",
    category: "Branding",
    description: "Complete visual identity and social media strategy for a consultancy firm.",
    gradient: "from-neon-mint/20 to-neon-purple/10",
  },
  {
    title: "Music Video Production",
    category: "Video",
    description: "Full production including shooting, lighting, and color grading.",
    gradient: "from-neon-red/20 to-neon-mint/10",
  },
  {
    title: "Brand Identity Design",
    category: "Design",
    description: "Logo, typography system, and visual guidelines for emerging brands.",
    gradient: "from-neon-purple/20 to-neon-red/10",
  },
  {
    title: "Event Photography",
    category: "Photography",
    description: "Professional event coverage with cinematic post-processing.",
    gradient: "from-neon-mint/15 to-neon-purple/15",
  },
];

export function FeaturedWork() {
  return (
    <section id="work" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="section-fade mb-16 space-y-4">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-neon-mint">Portfolio</p>
          <h2 className="font-heading text-4xl font-bold md:text-5xl">
            Selected <span className="gradient-text">Work</span>
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <div
              key={i}
              className="glass-card group relative cursor-pointer overflow-hidden p-8"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Gradient bg */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />

              <div className="relative z-10 space-y-4">
                <span className="inline-block rounded-full border border-neon-mint/30 bg-neon-mint/10 px-3 py-1 text-xs font-medium text-neon-mint">
                  {project.category}
                </span>
                <h3 className="font-heading text-2xl font-bold">{project.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>

                <div className="flex items-center gap-2 pt-2 text-sm text-neon-mint opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span>View Project</span>
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              </div>

              {/* Large number */}
              <div className="absolute -bottom-6 -right-4 font-heading text-[120px] font-bold leading-none text-foreground/3">
                0{i + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
