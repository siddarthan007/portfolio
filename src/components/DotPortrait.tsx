import { useEffect, useRef } from "react";

interface P {
  hx: number; // home
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  bright: number;
}

/**
 * Interactive dot-matrix portrait.
 * Samples a grayscale map of the portrait; every dot is a particle
 * with spring-back physics that flees the cursor — an 8-bit face
 * that ripples when you touch it.
 */
export default function DotPortrait({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: P[] = [];
    let raf = 0;
    let running = true;
    const mouse = { x: -9999, y: -9999 };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const img = new Image();
    img.src = "/assets/portrait_map.png";

    const build = () => {
      const W = wrap.clientWidth;
      const H = wrap.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;

      // sample map
      const mw = 96;
      const mh = 120;
      const off = document.createElement("canvas");
      off.width = mw;
      off.height = mh;
      const octx = off.getContext("2d");
      if (!octx) return;
      octx.drawImage(img, 0, 0, mw, mh);
      let data: Uint8ClampedArray;
      try {
        data = octx.getImageData(0, 0, mw, mh).data;
      } catch {
        return;
      }

      // grid step adapts to width — fewer dots on small screens
      const step = W < 420 ? 2 : 2;
      const scale = Math.min(W / mw, H / mh) * 0.94;
      const ox = (W - mw * scale) / 2;
      const oy = (H - mh * scale) / 2;

      particles = [];
      for (let y = 0; y < mh; y += step) {
        for (let x = 0; x < mw; x += step) {
          const idx = (y * mw + x) * 4;
          const b = data[idx] / 255;
          if (b < 0.16) continue; // skip background
          const hx = ox + x * scale;
          const hy = oy + y * scale;
          particles.push({
            hx, hy, x: hx, y: hy,
            vx: 0, vy: 0,
            size: Math.max(0.8, b * scale * step * 0.52),
            bright: b,
          });
        }
      }
    };

    const tick = () => {
      if (!running) return;
      const W = canvas.width / dpr;
      const H = canvas.height / dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const R = 72; // repulsion radius
      for (const p of particles) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < R * R) {
          const d = Math.sqrt(d2) || 1;
          const f = ((R - d) / R) * 3.2;
          p.vx += (dx / d) * f;
          p.vy += (dy / d) * f;
        }
        // spring home
        p.vx += (p.hx - p.x) * 0.045;
        p.vy += (p.hy - p.y) * 0.045;
        p.vx *= 0.86;
        p.vy *= 0.86;
        p.x += p.vx;
        p.y += p.vy;

        const disp = Math.min(1, Math.hypot(p.x - p.hx, p.y - p.hy) / 30);
        if (disp > 0.06) {
          ctx.fillStyle = `rgba(77,255,94,${0.35 + p.bright * 0.65})`;
        } else {
          const g = Math.round(120 + p.bright * 135);
          ctx.fillStyle = `rgba(${Math.round(g * 0.82)},${g},${Math.round(g * 0.8)},${0.28 + p.bright * 0.72})`;
        }
        const s = p.size * (1 + disp * 0.7);
        ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
      }
      raf = requestAnimationFrame(tick);
    };

    const onMove = (cx: number, cy: number) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = cx - r.left;
      mouse.y = cy - r.top;
    };
    const onPointer = (e: PointerEvent) => onMove(e.clientX, e.clientY);
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const start = () => {
      build();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };

    if (img.complete) start();
    else img.onload = start;

    const ro = new ResizeObserver(() => build());
    ro.observe(wrap);

    // listen on parent so the frame border doesn't block hover
    const host = wrap.parentElement ?? wrap;
    host.addEventListener("pointermove", onPointer as EventListener);
    host.addEventListener("pointerleave", onLeave);

    // pause when offscreen
    const io = new IntersectionObserver(([e]) => {
      running = e.isIntersecting;
      if (running) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(canvas);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onPointer as EventListener);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <canvas ref={canvasRef} className="block w-full h-full" aria-label="Interactive dot-matrix portrait of Siddartha Nepal" />
    </div>
  );
}
