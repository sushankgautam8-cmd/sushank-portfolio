export function GS3Section() {
  return (
    <section className="relative py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-neon-purple/5 blur-[150px]" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="section-fade mb-16 space-y-4 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-neon-mint">Experience</p>
          <h2 className="font-heading text-4xl font-bold md:text-5xl">
            Studio Work & <span className="gradient-text">Collaborations</span>
          </h2>
          <p className="mx-auto max-w-xl text-muted-foreground">
            Professional photography & video production at GS3 Studio, Hetauda
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left — Logo area */}
          <div className="flex items-center justify-center">
            <div className="relative flex h-72 w-72 items-center justify-center rounded-3xl border border-border bg-surface">
              <div className="absolute inset-0 rounded-3xl" style={{ boxShadow: "0 0 80px oklch(0.82 0.19 163 / 8%)" }} />
              <div className="text-center">
                <div className="font-heading text-5xl font-bold gradient-text">GS3</div>
                <div className="mt-2 text-sm tracking-[0.15em] text-muted-foreground uppercase">Studio</div>
                <div className="mt-1 text-xs text-muted-foreground/60">Hetauda, Nepal</div>
              </div>
            </div>
          </div>

          {/* Right — Info */}
          <div className="space-y-6">
            <h3 className="font-heading text-2xl font-bold">
              GS3 Studio — <span className="text-neon-mint">Hetauda</span>
            </h3>
            <p className="text-sm font-medium text-muted-foreground">Photographer & Photo Editor</p>
            <p className="leading-relaxed text-muted-foreground/80">
              Worked on professional shoots including:
            </p>
            <ul className="space-y-3">
              {["Music Videos", "Artist Shoots", "Creative Photography", "Social Media Content"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-surface-foreground">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-neon-mint" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-sm leading-relaxed text-muted-foreground/70">
              Handled shooting, lighting, and post-editing to deliver high-quality visuals.
            </p>

            <div className="flex gap-3 pt-2">
              <a
                href="https://instagram.com/gs3studiohtd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition-all hover:border-neon-mint/40 hover:text-neon-mint hover:shadow-[0_0_15px_oklch(0.82_0.19_163/15%)]"
              >
                Instagram
              </a>
              <a
                href="https://tiktok.com/@gs3studiohetauda"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition-all hover:border-neon-mint/40 hover:text-neon-mint hover:shadow-[0_0_15px_oklch(0.82_0.19_163/15%)]"
              >
                TikTok
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
