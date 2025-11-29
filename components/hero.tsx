"use client";

import React, { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { HeaderBar } from "@/components/header";

export function HeroSection() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [mouse, setMouse] = useState<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });
  const [isDragging, setIsDragging] = useState(false);

  const handlePointerPosition = (e: React.PointerEvent<HTMLElement>) => {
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

  const handlePointerUp = () => {
    setParallax({ x: 0, y: 0 });
    setMouse((prev) => ({ ...prev, active: false }));
    setIsDragging(false);
  };

  return (
    <section
      className="relative isolate min-h-screen overflow-hidden pb-32 pt-3 sm:pt-6"
      onPointerDown={(e) => {
        setIsDragging(true);
        handlePointerPosition(e);
      }}
      onPointerMove={(e) => {
        if (!isDragging) return;
        handlePointerPosition(e);
      }}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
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
  const minBlockSize = 0.05;
  const maxBlockSize = 0.20;
  const blockCount = 10;
  const blocksRef = useRef<
    Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      angle: number;
      spin: number;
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
    const topOffset = 55;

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
        size: minBlockSize + Math.random() * (maxBlockSize - minBlockSize),
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.004,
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
        b.angle += b.spin;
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
          const py = topOffset + pt.y * (height - topOffset);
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
          const py = topOffset + pt.y * (height - topOffset);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.restore();

      // Draw blocks
      blocksRef.current.forEach((b) => {
        ctx.save();
        ctx.translate(b.x * width, topOffset + b.y * (height - topOffset));
        ctx.rotate(b.angle);

        const size = b.size * Math.min(width, height);

        const front = [
          { x: -size / 2, y: size / 2 }, // bottom-left
          { x: size / 2, y: size / 2 }, // bottom-right
          { x: size / 2, y: -size / 2 }, // top-right
          { x: -size / 2, y: -size / 2 }, // top-left
        ];

        // single depth vector to keep proportions cube-like
        const depth = { x: size * 0.38, y: -size * 0.38 };
        const back = front.map((p) => ({ x: p.x + depth.x, y: p.y + depth.y }));

        const left = [front[3], front[0], back[0], back[3]];
        const right = [front[1], front[2], back[2], back[1]];
        const topFace = [front[3], front[2], back[2], back[3]];
        const frontFace = front;

        const drawPoly = (points: { x: number; y: number }[], fill: string) => {
          ctx.beginPath();
          points.forEach((p, idx) => {
            if (idx === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          });
          ctx.closePath();
          ctx.fillStyle = fill;
          ctx.fill();
        };

        // subtle lift shadow
        ctx.shadowColor = "rgba(38, 140, 240, 0.16)";
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = depth.y * 0.35;

        // simple painter's algorithm: sort faces by average Y in pseudo-depth space
        const faces: Array<{ poly: { x: number; y: number }[]; fill: string; depth: number }> = [
          { poly: left, fill: "rgba(68, 140, 195, 0.3)", depth: 0 },
          { poly: right, fill: "rgba(88, 170, 220, 0.26)", depth: 0 },
          { poly: topFace, fill: "rgba(120, 195, 255, 0.17)", depth: 0 },
          { poly: frontFace, fill: "rgba(90, 148, 205, 0.28)", depth: 0 },
          { poly: back, fill: "rgba(60, 120, 175, 0.14)", depth: 0 },
        ].map((f) => ({
          ...f,
          depth: f.poly.reduce((acc, p) => acc + p.y, 0) / f.poly.length,
        }));

        faces
          .sort((a, b) => a.depth - b.depth)
          .forEach((f) => {
            drawPoly(f.poly, f.fill);
          });

        // edge accents
        ctx.lineWidth = 1;
        ctx.strokeStyle = "rgba(150, 210, 255, 0.12)";
        faces.forEach((f) => {
          ctx.beginPath();
          f.poly.forEach((p, idx) => {
            if (idx === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          });
          ctx.closePath();
          ctx.stroke();
        });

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
