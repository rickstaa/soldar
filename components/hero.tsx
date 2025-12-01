"use client";

import React, { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { HeaderBar } from "@/components/header";

const GRID_TOP_OFFSET = 46; // header center alignment across breakpoints
type Vec2 = { x: number; y: number };

export function HeroSection() {
  const [parallax, setParallax] = useState<Vec2>({ x: 0, y: 0 });
  const [mouse, setMouse] = useState<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });
  const [isDragging, setIsDragging] = useState(false);
  const parallaxTargetRef = useRef<Vec2>({ x: 0, y: 0 });
  const parallaxCurrentRef = useRef<Vec2>({ x: 0, y: 0 });
  const parallaxFrameRef = useRef<number | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });

  const updatePointerRef = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width;
    const normY = (e.clientY - rect.top - GRID_TOP_OFFSET) / Math.max(1, rect.height - GRID_TOP_OFFSET);
    const inBounds = normX >= 0 && normX <= 1 && normY >= 0 && normY <= 1;
    pointerRef.current = { x: normX, y: normY, active: inBounds };
  };

  const handlePointerPosition = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    parallaxTargetRef.current = {
      x: normX * 10,
      y: normY * 6,
    };
    setMouse({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
      active: true,
    });
  };

  const handlePointerUp = () => {
    parallaxTargetRef.current = { x: 0, y: 0 };
    setMouse((prev) => ({ ...prev, active: false }));
    setIsDragging(false);
    pointerRef.current = { x: 0.5, y: 0.5, active: false };
  };

  useEffect(() => {
    const tick = () => {
      const current = parallaxCurrentRef.current;
      const target = parallaxTargetRef.current;
      const lerpFactor = 0.06;

      const next = {
        x: current.x + (target.x - current.x) * lerpFactor,
        y: current.y + (target.y - current.y) * lerpFactor,
      };

      parallaxCurrentRef.current = next;

      setParallax((prev) => {
        if (Math.abs(next.x - prev.x) < 0.01 && Math.abs(next.y - prev.y) < 0.01) {
          return prev;
        }
        return next;
      });

      parallaxFrameRef.current = requestAnimationFrame(tick);
    };

    parallaxFrameRef.current = requestAnimationFrame(tick);
    return () => {
      if (parallaxFrameRef.current) cancelAnimationFrame(parallaxFrameRef.current);
    };
  }, []);

  return (
    <section
      className="relative isolate min-h-screen overflow-hidden pb-32 pt-16 sm:pt-18 md:pt-20"
      onPointerDown={(e) => {
        setIsDragging(true);
        updatePointerRef(e);
        handlePointerPosition(e);
      }}
      onPointerMove={(e) => {
        updatePointerRef(e);
        if (isDragging) {
          handlePointerPosition(e);
        }
      }}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      <HeroBackground
        parallax={parallax}
        mouse={mouse}
        pointerRef={pointerRef}
      />

      <div className="relative z-20">
        <HeaderBar />
      </div>

      <div
        className="relative z-10 mx-auto mt-14 sm:mt-18 md:mt-22 flex max-w-6xl flex-col items-center gap-10 px-4 text-center will-change-transform"
        style={{
          transform: `translate3d(${parallax.x * 0.35}px, ${parallax.y * 0.35}px, 0)`,
        }}
      >
        <div className="space-y-4 sm:space-y-5">
          <h1 className="text-[44px] font-semibold leading-tight text-white sm:text-[52px] md:text-[64px] lg:text-[68px]">
          <span className="block">Composable AI blocks</span>
            <span className="block text-sky-100">
              for{" "}
              <span className="font-bold text-sky-300">real-time media</span>
            </span>
          </h1>
          <p className="mx-auto max-w-3xl text-lg text-slate-300 sm:text-xl">
            Solder ready-to-use video and audio blocks into real-time applications that auto-scale on a resilient decentralized network.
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
  pointerRef,
}: {
  parallax: { x: number; y: number };
  mouse: { x: number; y: number; active: boolean };
  pointerRef: React.MutableRefObject<{ x: number; y: number; active: boolean }>;
}) {

  const parallaxRef = useRef(parallax);
  const mouseRef = useRef(mouse);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const capabilities = [
    { key: "transcoding", name: "Transcoding" },
    { key: "audio-transcription", name: "Audio transcription" },
    { key: "video-understanding", name: "Video understanding" },
    { key: "audio-understanding", name: "Audio understanding" },
    { key: "video-augmentation", name: "Video augmentation" },
    { key: "video-enhancement", name: "Video enhancement" },
    { key: "content-moderation", name: "Content moderation" },
    { key: "streaming-qos", name: "Streaming QoS" },
  ];
  const hueFor = (idx: number) => (210 + idx * 24) % 360;
  const colorWithAlpha = (idx: number, alpha: number) =>
    `hsla(${hueFor(idx)}, 80%, 65%, ${alpha})`;
  const initials = capabilities.map((c) =>
    c.name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase(),
  );
  const minBlockSize = 0.05;
  const maxBlockSize = 0.14;
  const hoverIndexRef = useRef<number | null>(null);
  const labelAlphaRef = useRef(0);
  const blocksRef = useRef<
    Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      angle: number;
      spin: number;
      baseSpeed: number;
      capabilityIdx: number;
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

    const resize = () => {
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };

    const initBlocks = () => {
      blocksRef.current = capabilities.map((_, capIdx) => ({
        x: Math.random(),
        y: Math.random(),
        ...(() => {
          const dir = Math.random() * Math.PI * 2;
          const speed = 0.001 + Math.random() * 0.0012;
          return {
            vx: Math.cos(dir) * speed,
            vy: Math.sin(dir) * speed,
            baseSpeed: speed,
          };
        })(),
        size: minBlockSize + Math.random() * (maxBlockSize - minBlockSize),
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.004,
        capabilityIdx: capIdx,
      }));
      hoverIndexRef.current = null;
    };

    resize();
    initBlocks();
    let raf: number;

    const draw = (ts: number) => {
      const { width, height } = canvas;
      const topOffset = GRID_TOP_OFFSET;
      ctx.clearRect(0, 0, width, height);

      // base gradient wash
      const g = ctx.createLinearGradient(0, 0, width, height);
      g.addColorStop(0, "rgba(10, 14, 22, 0.7)");
      g.addColorStop(1, "rgba(6, 8, 14, 0.95)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);

      // Determine hovered block and animate
      const hoverIdx: number | null = (() => {
        const ptr = pointerRef.current;
        if (!ptr.active) return null;
        type HoverCandidate = { idx: number; dist: number };
        let candidate: HoverCandidate | null = null;
        blocksRef.current.forEach((b, idx) => {
          const dx = ptr.x - b.x;
          const dy = ptr.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const radius = b.size * 1.6;
          if (dist < radius && (!candidate || dist < candidate.dist)) {
            candidate = { idx, dist };
          }
        });
        if (candidate === null) return null;
        return (candidate as HoverCandidate).idx;
      })();
      hoverIndexRef.current = hoverIdx;
      const targetLabelAlpha = hoverIdx != null ? 1 : 0;
      labelAlphaRef.current += (targetLabelAlpha - labelAlphaRef.current) * 0.08;

      blocksRef.current.forEach((b, idx) => {
        const mag = Math.max(0.00001, Math.sqrt(b.vx * b.vx + b.vy * b.vy));
        const targetMag = hoverIdx === idx ? 0 : b.baseSpeed;
        const lerpFactor = hoverIdx === idx ? 0.08 : 0.04;
        const newMag = mag + (targetMag - mag) * lerpFactor;
        const scale = newMag / mag;
        b.vx *= scale;
        b.vy *= scale;

        b.x += b.vx;
        b.y += b.vy;
        b.angle += b.spin;
        const buffer = 0.12;
        if (b.x < -buffer) b.x += 1 + buffer * 2;
        if (b.x > 1 + buffer) b.x -= 1 + buffer * 2;
        if (b.y < -buffer) b.y += 1 + buffer * 2;
        if (b.y > 1 + buffer) b.y -= 1 + buffer * 2;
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

      // Draw connections between nearby cubes
      ctx.save();
      ctx.strokeStyle = "rgba(120, 195, 255, 0.18)";
      ctx.lineWidth = 1.3;
      for (let i = 0; i < blocksRef.current.length; i++) {
        const a = blocksRef.current[i];
        const ax = a.x * width;
        const ay = topOffset + a.y * (height - topOffset);

        const neighbors = blocksRef.current
          .map((b, idx) => {
            if (idx === i) return null;
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            return { b, dist };
          })
          .filter((v): v is { b: (typeof blocksRef.current)[number]; dist: number } => !!v)
          .sort((p, q) => p.dist - q.dist)
          .slice(0, 3);

        neighbors.forEach(({ b, dist }) => {
          const maxDist = 0.45;
          if (dist > maxDist) return;
          const alpha = Math.max(0, 1 - dist / maxDist) * 0.22;
          ctx.strokeStyle = `rgba(120, 195, 255, ${alpha})`;
          const bx = b.x * width;
          const by = topOffset + b.y * (height - topOffset);
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          ctx.stroke();
        });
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

        const capIdx = b.capabilityIdx;
        // simple painter's algorithm: sort faces by average Y in pseudo-depth space
        const faces: Array<{ poly: { x: number; y: number }[]; fill: string; depth: number; name: string }> = [
          { name: "left", poly: left, fill: colorWithAlpha(capIdx, 0.36), depth: 0 },
          { name: "right", poly: right, fill: colorWithAlpha(capIdx, 0.32), depth: 0 },
          { name: "top", poly: topFace, fill: colorWithAlpha(capIdx, 0.28), depth: 0 },
          { name: "front", poly: frontFace, fill: colorWithAlpha(capIdx, 0.46), depth: 0 },
          { name: "back", poly: back, fill: "rgba(60, 120, 175, 0.16)", depth: 0 },
        ].map((f) => ({
          ...f,
          depth: f.poly.reduce((acc, p) => acc + p.y, 0) / f.poly.length,
        }));

        faces
          .sort((a, b) => a.depth - b.depth)
          .forEach((f) => {
            drawPoly(f.poly, f.fill);
          });

        // initials on front face
        const frontFaceCenter = frontFace.reduce(
          (acc, p) => ({ x: acc.x + p.x / frontFace.length, y: acc.y + p.y / frontFace.length }),
          { x: 0, y: 0 },
        );
        ctx.save();
        ctx.fillStyle = "rgba(245, 250, 255, 0.9)";
        ctx.font = "600 10px 'Inter', system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(initials[capIdx] || "", frontFaceCenter.x, frontFaceCenter.y);
        ctx.restore();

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

      if (hoverIndexRef.current != null && labelAlphaRef.current > 0.01) {
        const target = blocksRef.current[hoverIndexRef.current];
        if (target) {
          const labelX = target.x * width;
          const labelY =
            topOffset + target.y * (height - topOffset) - 60;
          const alpha = labelAlphaRef.current;
          const text = (capabilities[target.capabilityIdx] || capabilities[0]).name;
          ctx.save();
          ctx.font = "600 14px 'Inter', system-ui, -apple-system, sans-serif";
          ctx.fillStyle = `rgba(173, 216, 255, ${0.9 * alpha})`;
          ctx.strokeStyle = `rgba(10, 20, 35, ${0.7 * alpha})`;
          ctx.lineWidth = 3;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.strokeText(text, labelX, labelY);
          ctx.fillText(text, labelX, labelY);
          ctx.restore();
        }
      }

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
    <div
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden will-change-transform"
      style={{ transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)` }}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
