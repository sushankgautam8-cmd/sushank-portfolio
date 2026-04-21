import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import sacar0km1 from "@/assets/sacar-0km-1.webp";
import mrAdCover from "@/assets/mr-ad-cover.avif";
import posing1 from "@/assets/posing-1.jpg";

const images = [
  { src: posing1, label: "Photography — GS3 Studio Artist Shoot" },
  { src: mrAdCover, label: "Videography — GS3 Studio Artist MV" },
  { src: sacar0km1, label: "Web & Branding — 0KM Restaurant" },
];

export function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      <div className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-neon-mint/5 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-[400px] w-[400px] rounded-full bg-neon-purple/8 blur-[100px]" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2">
        {/* Left */}
        <div className={`space-y-8 transition-all duration-1000 ease-out ${loaded ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
          <div className="inline-flex items-center gap-2 rounded-full border border-neon-mint/20 bg-neon-mint/5 px-4 py-1.5 text-sm text-neon-mint">
            <span className="inline-block h-2 w-2 rounded-full bg-neon-mint" style={{ animation: "pulse-glow 2s infinite" }} />
            Available for work
          </div>

          <h1 className="font-heading text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Hi, I'm{" "}
            <span className="gradient-text">Sushank Gautam</span>
          </h1>

          <p className="text-xl leading-relaxed text-muted-foreground md:text-2xl">
            Creative Designer & Social Media Handler
          </p>

          <p className="max-w-lg text-base leading-relaxed text-muted-foreground/80">
            I design visuals that make brands stand out. From social media campaigns to cinematic video production — crafting stories through pixels and motion.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Button variant="neon" size="lg" asChild>
              <Link to="/projects">View Projects</Link>
            </Button>
            <Button variant="neonOutline" size="lg" asChild>
              <a href="#contact">Hire Me</a>
            </Button>
          </div>
        </div>

        {/* Right — smooth fade showcase */}
        <div className={`relative hidden lg:flex items-center justify-center transition-all duration-1000 delay-300 ease-out ${loaded ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`}>
          <div className="relative h-[480px] w-full max-w-[520px]" style={{ perspective: "1200px" }}>
            {images.map((img, i) => {
              const offset = (i - current + images.length) % images.length;
              const isActive = offset === 0;
              const isNext = offset === 1;
              const isPrev = offset === images.length - 1;
              return (
                <div
                  key={i}
                  className="absolute inset-0 transition-all duration-[900ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
                  style={{
                    opacity: isActive ? 1 : isNext ? 0.4 : isPrev ? 0.4 : 0,
                    transform: isActive
                      ? "rotateY(0deg) translateX(0) scale(1)"
                      : isNext
                        ? "rotateY(35deg) translateX(60%) scale(0.85)"
                        : isPrev
                          ? "rotateY(-35deg) translateX(-60%) scale(0.85)"
                          : "rotateY(0deg) translateX(0) scale(0.7)",
                    zIndex: isActive ? 3 : isNext || isPrev ? 2 : 1,
                    transformStyle: "preserve-3d",
                  }}
                >
                  <div className={`h-full w-full overflow-hidden rounded-2xl border transition-all duration-700 ${isActive ? "border-neon-mint/30 shadow-[0_0_50px_oklch(0.82_0.19_163/15%)]" : "border-border/30"}`}>
                    <img
                      src={img.src}
                      alt={img.label}
                      width={800}
                      height={600}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className={`absolute bottom-4 left-4 right-4 rounded-xl bg-background/60 backdrop-blur-md px-4 py-3 transition-all duration-500 ${isActive ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
                    <p className="text-sm font-medium text-foreground">{img.label}</p>
                  </div>
                </div>
              );
            })}

            {/* Dots */}
            <div className="absolute -bottom-10 left-1/2 flex -translate-x-1/2 gap-2 z-10">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-500 ${i === current ? "w-8 bg-neon-mint" : "w-2 bg-muted-foreground/30"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
