const skills = [
  "Photoshop", "Premiere Pro", "Lightroom", "After Effects", "Canva",
  "Figma", "Branding", "Content Strategy", "Color Grading", "Photography",
  "Video Editing", "Social Media", "Motion Graphics", "Reels Production",
];

export function SkillsSection() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="section-fade mb-16 space-y-4 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-neon-mint">Expertise</p>
          <h2 className="font-heading text-4xl font-bold md:text-5xl">
            Skills & <span className="gradient-text">Tools</span>
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {skills.map((skill, i) => (
            <span
              key={skill}
              className="rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-surface-foreground transition-all duration-300 hover:border-neon-mint/40 hover:text-neon-mint hover:shadow-[0_0_15px_oklch(0.82_0.19_163/10%)]"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
