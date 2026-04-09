"use client";
import { useEffect, useRef } from "react";

type Dot = {
  x: number; y: number;
  vx: number; vy: number;
  size: number; opacity: number;
  color: string; decay: number;
  gravity: number;
};

const TRAIL_COLORS = ["#a855f7", "#06b6d4", "#ec4899", "#ffffff"];
const BURST_COLORS = ["#a855f7", "#06b6d4", "#ec4899", "#facc15", "#4ade80", "#ffffff"];

function spawnBurst(x: number, y: number): Dot[] {
  return Array.from({ length: 20 }, () => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 5;
    return {
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: Math.random() < 0.4 ? 4 : 2,
      opacity: 1,
      color: BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)],
      decay: 0.025 + Math.random() * 0.025,
      gravity: 0.12,
    };
  });
}

export default function PixelCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -999, y: -999 });
  const dots = useRef<Dot[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      for (let i = 0; i < 2; i++) {
        dots.current.push({
          x: e.clientX + (Math.random() - 0.5) * 6,
          y: e.clientY + (Math.random() - 0.5) * 6,
          vx: 0, vy: 0, gravity: 0,
          size: Math.random() < 0.3 ? 4 : 2,
          opacity: 0.9,
          color: TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)],
          decay: 0.04 + Math.random() * 0.04,
        });
      }
    };

    const onClick = (e: MouseEvent) => {
      dots.current.push(...spawnBurst(e.clientX, e.clientY));
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("click", onClick);

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      dots.current = dots.current.filter((d) => d.opacity > 0);
      for (const d of dots.current) {
        ctx.globalAlpha = d.opacity;
        ctx.fillStyle = d.color;
        ctx.fillRect(Math.floor(d.x), Math.floor(d.y), d.size, d.size);
        d.x += d.vx;
        d.y += d.vy;
        d.vy += d.gravity;
        d.opacity -= d.decay;
      }

      // Crosshair cursor
      const { x, y } = mouse.current;
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x - 1, y - 7, 2, 4);
      ctx.fillRect(x - 1, y + 3, 2, 4);
      ctx.fillRect(x - 7, y - 1, 4, 2);
      ctx.fillRect(x + 3, y - 1, 4, 2);
      ctx.fillStyle = "#a855f7";
      ctx.fillRect(x - 1, y - 1, 2, 2);

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 9999, imageRendering: "pixelated" }}
    />
  );
}
