import { useState, useEffect, useRef } from "react";
import portraitImg from "@/assets/sushank-portrait.jpg";

export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  const [reveal, setReveal] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Mini starfield canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let animId: number;
    const stars: { x: number; y: number; s: number; o: number }[] = [];
    for (let i = 0; i < 120; i++) {
      stars.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, s: Math.random() * 1.5 + 0.3, o: Math.random() * 0.5 + 0.1 });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = Date.now() * 0.001;
      for (const s of stars) {
        const tw = Math.sin(t * 2 + s.x) * 0.3 + 0.7;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.s, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.o * tw})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  // Trigger reveal animation
  useEffect(() => {
    const t = setTimeout(() => setReveal(true), 100);
    return () => clearTimeout(t);
  }, []);

  // Progress
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + Math.random() * 6 + 2;
      });
    }, 80);
    return () => clearInterval(interval);
  }, []);

  // Fade out
  useEffect(() => {
    if (progress >= 100) {
      const t = setTimeout(() => setFadeOut(true), 500);
      const t2 = setTimeout(() => setVisible(false), 1300);
      return () => { clearTimeout(t); clearTimeout(t2); };
    }
  }, [progress]);

  if (!visible) return null;

  return (
    <div className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-700 ${fadeOut ? "opacity-0" : "opacity-100"}`}>
      <canvas ref={canvasRef} className="absolute inset-0" />

      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* Photo with scale reveal */}
        <div className={`h-28 w-28 overflow-hidden rounded-full border-2 border-neon-mint/30 shadow-lg shadow-neon-mint/10 transition-all duration-1000 ease-out ${reveal ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}>
          <img src={portraitImg} alt="Sushank Gautam" className="h-full w-full object-cover" />
        </div>

        {/* Name with slide up */}
        <div className={`transition-all duration-1000 delay-200 ease-out ${reveal ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
          <h1 className="font-heading text-3xl font-bold tracking-tight md:text-4xl text-center">
            <span className="gradient-text">Sushank Gautam</span>
          </h1>
        </div>

        <p className={`text-sm tracking-[0.25em] uppercase text-muted-foreground transition-all duration-1000 delay-400 ease-out ${reveal ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
          Designer • Creator • Developer
        </p>

        {/* Progress bar */}
        <div className={`mt-4 h-[2px] w-48 overflow-hidden rounded-full bg-border transition-all duration-700 delay-500 ${reveal ? "opacity-100" : "opacity-0"}`}>
          <div
            className="h-full rounded-full bg-gradient-to-r from-neon-mint to-neon-purple transition-all duration-200"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
