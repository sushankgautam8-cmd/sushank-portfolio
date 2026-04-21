import { useEffect, useRef, useState } from "react";
import portraitImg from "@/assets/sushank-portrait.jpg";

export function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="relative py-32" ref={sectionRef}>
      <div className="pointer-events-none absolute right-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-neon-mint/3 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Visual — cinematic reveal */}
          <div className="flex items-center justify-center">
            <div className="relative">
              {/* Animated frame */}
              <div
                className={`h-80 w-80 overflow-hidden rounded-3xl border border-border bg-surface transition-all duration-1000 ease-out ${visible ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-8"}`}
              >
                {/* Image with clip reveal */}
                <div
                  className="h-full w-full transition-all duration-1200 ease-out"
                  style={{
                    clipPath: visible ? "inset(0 0 0 0)" : "inset(0 0 100% 0)",
                    transitionDuration: "1.2s",
                    transitionDelay: "0.3s",
                  }}
                >
                  <img
                    src={portraitImg}
                    alt="Sushank Gautam"
                    loading="lazy"
                    width={512}
                    height={640}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Floating accents */}
              <div
                className={`absolute -right-3 -top-3 h-6 w-6 rounded-full bg-neon-mint/20 neon-border transition-all duration-700 delay-500 ${visible ? "opacity-100 scale-100" : "opacity-0 scale-0"}`}
                style={{ animation: visible ? "float 3s ease-in-out infinite" : "none" }}
              />
              <div
                className={`absolute -bottom-3 -left-3 h-4 w-4 rounded-full bg-neon-purple/30 transition-all duration-700 delay-700 ${visible ? "opacity-100 scale-100" : "opacity-0 scale-0"}`}
                style={{ animation: visible ? "float 4s ease-in-out infinite 1s" : "none" }}
              />

              {/* Side line accent */}
              <div
                className={`absolute -left-6 top-8 h-24 w-px bg-gradient-to-b from-neon-mint/40 to-transparent transition-all duration-1000 delay-500 ${visible ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0"}`}
                style={{ transformOrigin: "top" }}
              />
            </div>
          </div>

          {/* Text */}
          <div className={`space-y-6 transition-all duration-1000 delay-200 ease-out ${visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-neon-mint">About Me</p>
            <h2 className="font-heading text-4xl font-bold md:text-5xl">
              Creative <span className="gradient-text">Designer</span>
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              I'm Sushank Gautam, a creative designer from Nepal focused on building visually strong and engaging content through design, social media, photography, and video editing.
            </p>

            <div className="flex flex-wrap gap-4">
              <div className="glass-card px-5 py-3 text-center">
                <p className="text-xs text-muted-foreground">Born</p>
                <p className="font-heading text-sm font-bold text-neon-mint">2008/10/08</p>
              </div>
              <div className="glass-card px-5 py-3 text-center">
                <p className="text-xs text-muted-foreground">From</p>
                <p className="font-heading text-sm font-bold text-neon-mint">Nepal</p>
              </div>
              <div className="glass-card px-5 py-3 text-center">
                <p className="text-xs text-muted-foreground">Education</p>
                <p className="font-heading text-sm font-bold text-neon-mint">12th Passed (2025)</p>
              </div>
            </div>

            <p className="leading-relaxed text-muted-foreground/70">
              With experience at GS3 Studio, KTM Consultancy, and Hetauda Consultancy, I bring a blend of artistic vision and strategic thinking to every project. My goal is to create visuals that don't just look good — they tell stories and drive results.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
