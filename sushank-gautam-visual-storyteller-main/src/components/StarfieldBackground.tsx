import { useEffect, useRef } from "react";

interface Meteor {
  x: number;
  y: number;
  length: number;
  speed: number;
  opacity: number;
  angle: number;
  thickness: number;
  life: number;
  maxLife: number;
}

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
}

export function StarfieldBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let stars: Star[] = [];
    let meteors: Meteor[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = document.documentElement.scrollHeight;
      initStars();
    };

    const initStars = () => {
      const count = Math.floor((canvas.width * canvas.height) / 8000);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2.8 + 0.5,
        opacity: Math.random() * 0.7 + 0.15,
        twinkleSpeed: Math.random() * 0.015 + 0.003,
        twinkleOffset: Math.random() * Math.PI * 2,
      }));
    };

    const spawnMeteor = () => {
      const angle = Math.PI * 0.15 + Math.random() * 0.3;
      meteors.push({
        x: Math.random() * canvas.width * 1.4 - canvas.width * 0.2,
        y: -50 + Math.random() * canvas.height * 0.5,
        length: 80 + Math.random() * 180,
        speed: 3 + Math.random() * 5,
        opacity: 0.4 + Math.random() * 0.6,
        angle,
        thickness: 0.8 + Math.random() * 1.5,
        life: 0,
        maxLife: 60 + Math.random() * 80,
      });
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const time = Date.now() * 0.001;

      // Stars
      for (const star of stars) {
        const twinkle = Math.sin(time * star.twinkleSpeed * 10 + star.twinkleOffset) * 0.5 + 0.5;
        const alpha = star.opacity * twinkle;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();

        if (star.size > 1.2) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size * 2.5, 0, Math.PI * 2);
          const g = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.size * 2.5);
          g.addColorStop(0, `rgba(200, 220, 255, ${alpha * 0.12})`);
          g.addColorStop(1, "transparent");
          ctx.fillStyle = g;
          ctx.fill();
        }
      }

      // Spawn meteors randomly
      if (Math.random() < 0.025) spawnMeteor();

      // Meteors
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += Math.cos(m.angle) * m.speed;
        m.y += Math.sin(m.angle) * m.speed;
        m.life++;

        const fadeIn = Math.min(m.life / 10, 1);
        const fadeOut = Math.max(1 - (m.life - m.maxLife * 0.7) / (m.maxLife * 0.3), 0);
        const alpha = m.opacity * fadeIn * fadeOut;

        if (m.life > m.maxLife || m.y > canvas.height + 100) {
          meteors.splice(i, 1);
          continue;
        }

        // Meteor trail
        const tailX = m.x - Math.cos(m.angle) * m.length;
        const tailY = m.y - Math.sin(m.angle) * m.length;

        const gradient = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
        gradient.addColorStop(0, "transparent");
        gradient.addColorStop(0.6, `rgba(200, 220, 255, ${alpha * 0.3})`);
        gradient.addColorStop(1, `rgba(255, 255, 255, ${alpha})`);

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(m.x, m.y);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = m.thickness;
        ctx.lineCap = "round";
        ctx.stroke();

        // Meteor head glow
        const headGlow = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, 8);
        headGlow.addColorStop(0, `rgba(255, 255, 255, ${alpha * 0.8})`);
        headGlow.addColorStop(0.5, `rgba(180, 220, 255, ${alpha * 0.2})`);
        headGlow.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.arc(m.x, m.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = headGlow;
        ctx.fill();
      }

      animationId = requestAnimationFrame(animate);
    };

    resize();
    animate();

    // Spawn a few initial meteors
    for (let i = 0; i < 3; i++) spawnMeteor();

    window.addEventListener("resize", resize);
    const observer = new ResizeObserver(resize);
    observer.observe(document.body);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%" }}
    />
  );
}
