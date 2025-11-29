"use client";

import React, { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { HeaderBar } from "@/components/header";

export function HeroSection() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [mouse, setMouse] = useState<{ x: number; y: number; active: boolean }>(
    {
      x: 0.5,
      y: 0.5,
      active: false,
    }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({
      x: normX * 14,
      y: normY * 10,
    });
    setMouse({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
    setMouse((prev) => ({ ...prev, active: false }));
  };

  return (
    <section
      className="relative isolate min-h-screen overflow-hidden pb-32 pt-3 sm:pt-6"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <HeroBackground parallax={parallax} mouse={mouse} />

      <div className="relative z-20">
        <HeaderBar />
      </div>

      <div className="relative z-10 mx-auto mt-12 flex max-w-6xl flex-col items-center gap-10 px-4 text-center sm:mt-16">
        <div className="space-y-4 sm:space-y-5">
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl lg:text-6xl">
            <span className="block">AI infrastructure built</span>
            <span className="block text-sky-100">
              for{" "}
              <span className="font-bold text-sky-300">real-time media</span>
            </span>
          </h1>
          <p className="mx-auto max-w-3xl text-base text-slate-300 sm:text-lg">
            Real-time, ready-to-use and extensible media building blocks—deployable on a resilient,
            decentralized auto-scaling network.
          </p>
        </div>

        <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
          <Button className="group h-10 rounded-full bg-sky-500 px-5 text-white shadow-md shadow-sky-500/20 transition-all duration-200 hover:scale-[1.01] hover:bg-slate-100 hover:text-slate-900 hover:shadow-lg hover:shadow-sky-400/20 focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070f]">
            Get started
          </Button>
          <Button
            variant="ghost"
            className="h-10 rounded-full border border-white/12 bg-white/5 px-5 text-slate-100 shadow-sm transition hover:border-white/25 hover:bg-white/10 hover:text-white"
          >
            Talk to us
          </Button>
        </div>
      </div>
    </section>
  );
}

function HeroBackground({
  parallax,
  mouse,
}: {
  parallax: { x: number; y: number };
  mouse: { x: number; y: number; active: boolean };
}) {

  const parallaxRef = useRef(parallax);
  const mouseRef = useRef(mouse);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const blocksRef = useRef<
    Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
    }>
  >([]);

  useEffect(() => {
    parallaxRef.current = parallax;
  }, [parallax]);

  useEffect(() => {
    mouseRef.current = mouse;
  }, [mouse]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const gridX = 32;
    const gridY = 18;
    const blockCount = 8;

    const resize = () => {
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };

    const initBlocks = () => {
      blocksRef.current = Array.from({ length: blockCount }).map(() => ({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.002,
        vy: (Math.random() - 0.5) * 0.002,
        size: 0.02 + Math.random() * 0.05,
      }));
    };

    resize();
    initBlocks();
    let raf: number;

    const draw = (ts: number) => {
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      // base gradient wash
      const g = ctx.createLinearGradient(0, 0, width, height);
      g.addColorStop(0, "rgba(10, 14, 22, 0.7)");
      g.addColorStop(1, "rgba(6, 8, 14, 0.95)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);

      // Animate blocks
      blocksRef.current.forEach((b) => {
        b.x += b.vx;
        b.y += b.vy;
        if (b.x < 0) b.x += 1;
        if (b.x > 1) b.x -= 1;
        if (b.y < 0) b.y += 1;
        if (b.y > 1) b.y -= 1;
      });

      // Draw grid
      for (let i = 0; i <= gridX; i++) {
        for (let j = 0; j <= gridY; j++) {
          // Grid point
          let gx = i / gridX;
          let gy = j / gridY;

          // Parallax
          gx += (parallaxRef.current.x / 100) * (gx - 0.5);
          gy += (parallaxRef.current.y / 100) * (gy - 0.5);

          // Only deform points not on the first two or last two rows/columns
          if (i > 1 && i < gridX - 1 && j > 1 && j < gridY - 1) {
            let deformX = 0;
            let deformY = 0;
            blocksRef.current.forEach((b) => {
              const dx = gx - b.x;
              const dy = gy - b.y;
              const dist = Math.sqrt(dx * dx + dy * dy) + 0.001;
              if (dist < 0.18) {
                const force = (0.18 - dist) * 0.12;
                deformX += (dx / dist) * force;
                deformY += (dy / dist) * force;
              }
            });
            gx += deformX;
            gy += deformY;
          }

          // Save deformed grid point
          (window as any)._grid = (window as any)._grid || [];
          (window as any)._grid[i + "," + j] = { x: gx, y: gy };
        }
      }

      // Draw grid lines
      ctx.save();
      ctx.strokeStyle = "rgba(120, 195, 255, 0.13)";
      ctx.lineWidth = 1.2;
      for (let i = 0; i <= gridX; i++) {
        ctx.beginPath();
        for (let j = 0; j <= gridY; j++) {
          const pt = (window as any)._grid[i + "," + j];
          const px = pt.x * width;
          const py = pt.y * height;
          if (j === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      for (let j = 0; j <= gridY; j++) {
        ctx.beginPath();
        for (let i = 0; i <= gridX; i++) {
          const pt = (window as any)._grid[i + "," + j];
          const px = pt.x * width;
          const py = pt.y * height;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.restore();

      // Draw blocks
      blocksRef.current.forEach((b) => {
        ctx.save();
        ctx.shadowColor = "rgba(94, 188, 255, 0.18)";
        ctx.shadowBlur = 16;
        ctx.fillStyle = "rgba(120, 195, 255, 0.22)";
        ctx.translate(b.x * width, b.y * height);
        ctx.rotate((b.x + b.y) * 0.3);
        const size = b.size * Math.min(width, height);
        ctx.fillRect(-size / 2, -size / 2, size, size);
        ctx.restore();
      });

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    const handleResize = () => {
      resize();
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
