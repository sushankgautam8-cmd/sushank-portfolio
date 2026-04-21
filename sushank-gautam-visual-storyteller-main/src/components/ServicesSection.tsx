import { Link } from "@tanstack/react-router";

const services = [
  {
    title: "Graphic Design",
    description: "Brand identities, social media graphics, posters, and visual systems that communicate your story.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
    color: "neon-mint",
    tab: "Poster Designs",
  },
  {
    title: "Video Editing",
    description: "Cinematic edits, color grading, and motion graphics for reels, music videos, and campaigns.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
      </svg>
    ),
    color: "neon-red",
    tab: "Videography",
  },
  {
    title: "Photography",
    description: "Professional shoots for events, portraits, products, and creative concepts.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
      </svg>
    ),
    color: "neon-purple",
    tab: "Photography",
  },
  {
    title: "Front-End Development",
    description: "Modern, responsive websites built with React, Tailwind CSS, and cutting-edge web technologies.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
    color: "neon-mint",
    tab: "Websites",
  },
];

const colorMap: Record<string, { border: string; bg: string; text: string; glow: string }> = {
  "neon-mint": {
    border: "border-neon-mint/20 group-hover:border-neon-mint/60",
    bg: "bg-neon-mint/5 group-hover:bg-neon-mint/10",
    text: "text-neon-mint",
    glow: "group-hover:shadow-[0_0_40px_oklch(0.82_0.19_163/12%)]",
  },
  "neon-red": {
    border: "border-neon-red/20 group-hover:border-neon-red/60",
    bg: "bg-neon-red/5 group-hover:bg-neon-red/10",
    text: "text-neon-red",
    glow: "group-hover:shadow-[0_0_40px_oklch(0.58_0.26_15/12%)]",
  },
  "neon-purple": {
    border: "border-neon-purple/20 group-hover:border-neon-purple/60",
    bg: "bg-neon-purple/5 group-hover:bg-neon-purple/10",
    text: "text-neon-purple",
    glow: "group-hover:shadow-[0_0_40px_oklch(0.5_0.28_290/12%)]",
  },
};

export function ServicesSection() {
  return (
    <section id="services" className="relative py-32 overflow-hidden">
      <div className="pointer-events-none absolute left-0 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-purple/3 blur-[150px]" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="section-fade mb-20 text-center space-y-4">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-neon-mint">What I Do</p>
          <h2 className="font-heading text-4xl font-bold md:text-6xl">
            My <span className="gradient-text">Services</span>
          </h2>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground">
            Crafting digital experiences that leave lasting impressions through design, code, and creativity.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {services.map((service, i) => {
            const c = colorMap[service.color];
            return (
              <Link
                key={i}
                to="/projects"
                search={{ tab: service.tab }}
                className={`group relative overflow-hidden rounded-2xl border ${c.border} ${c.bg} p-8 transition-all duration-500 ${c.glow}`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {/* Icon */}
                <div className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl border border-border/30 bg-background/40 ${c.text} transition-transform duration-300 group-hover:scale-110`}>
                  {service.icon}
                </div>

                <h3 className="font-heading text-xl font-semibold mb-2 transition-colors duration-300 group-hover:text-foreground">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground mb-6">
                  {service.description}
                </p>

                {/* Arrow */}
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground/50 transition-all duration-300 group-hover:text-foreground group-hover:gap-3">
                  <span>View Projects</span>
                  <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
