"use client";
import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  size: number;
  speed: number;
  color: string;
  opacity: number;
};

const COLORS = ["#a855f7", "#06b6d4", "#ec4899", "#8b5cf6", "#a855f7"];

function spawnParticle(w: number, h: number, randomY = false): Particle {
  return {
    x: Math.random() * w,
    y: randomY ? Math.random() * h : h + 4,
    size: [2, 2, 2, 4][Math.floor(Math.random() * 4)],
    speed: 0.3 + Math.random() * 0.6,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    opacity: 0.08 + Math.random() * 0.22,
  };
}

export default function PixelParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let w = window.innerWidth;
    let h = window.innerHeight;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
    };
    resize();
    window.addEventListener("resize", resize);

    const COUNT = 55;
    const particles: Particle[] = Array.from({ length: COUNT }, () =>
      spawnParticle(w, h, true)
    );

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        // crisp pixel squares — floor to avoid sub-pixel blur
        ctx.fillRect(Math.floor(p.x), Math.floor(p.y), p.size, p.size);

        p.y -= p.speed;
        if (p.y + p.size < 0) {
          Object.assign(p, spawnParticle(w, h, false));
        }
      }

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
}
