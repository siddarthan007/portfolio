import { useEffect, useRef, useState } from "react";
import { useSystem } from "../lib/system";
import { useUptime, useScrollProgress } from "../hooks/fx";
import { blip } from "../lib/sound";

/* ---------------- custom crosshair cursor ---------------- */
export function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let x = -100, y = -100;
    let tx = -100, ty = -100;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      const hot = (e.target as HTMLElement).closest("a,button,[data-hot]");
      el.classList.toggle("is-hot", !!hot);
    };
    const loop = () => {
      x += (tx - x) * 0.35;
      y += (ty - y) * 0.35;
      el.style.transform = `translate3d(${x - 14}px, ${y - 14}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div ref={ref} className="sys-cursor" aria-hidden>
      <span className="ch" />
      <span className="cv" />
      <span className="cdot" />
    </div>
  );
}

/* ---------------- top status bar ---------------- */
export function StatusBar() {
  const { crt, sound, toggleCrt, toggleSound } = useSystem();
  const uptime = useUptime();
  const progress = useScrollProgress();

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-[80] h-7 bg-[#040604] hairline-b flex items-center justify-between px-4 md:px-8 text-[9px] md:text-[10px] font-mono tracking-[0.14em] uppercase select-none">
        <div className="flex items-center gap-4 md:gap-6 min-w-0">
          <span className="flex items-center gap-2 text-[#4dff5e]">
            <span className="w-1.5 h-1.5 bg-[#4dff5e] blink" />
            <span className="hidden sm:inline">SYS.ONLINE</span>
            <span className="sm:hidden">ON</span>
          </span>
          <span className="text-[rgba(234,246,230,0.4)] hidden md:inline">
            27.1467°N 87.7500°E — PHIDIM_NP
          </span>
          <span className="text-[rgba(234,246,230,0.4)] hidden lg:inline">UPTIME {uptime}</span>
        </div>
        <div className="flex items-center gap-4 md:gap-5">
          <button
            onClick={() => { toggleSound(); blip(660, 0.05); }}
            className="hover:text-[#4dff5e] transition-colors text-[rgba(234,246,230,0.6)]"
            data-hot
          >
            SND:{sound ? "ON" : "OFF"}
          </button>
          <button
            onClick={() => { toggleCrt(); blip(520, 0.05); }}
            className="hover:text-[#4dff5e] transition-colors text-[rgba(234,246,230,0.6)]"
            data-hot
          >
            CRT:{crt ? "ON" : "OFF"}
          </button>
          <span className="text-[#ffb000] hidden sm:inline">v2.7</span>
        </div>
      </div>
      {/* scroll progress — 4px phosphor line */}
      <div
        className="fixed top-7 left-0 h-[2px] bg-[#4dff5e] z-[80] transition-[width] duration-100"
        style={{ width: `${progress * 100}%`, boxShadow: "0 0 8px rgba(77,255,94,0.6)" }}
      />
    </>
  );
}

/* ---------------- main nav ---------------- */
const LINKS = [
  { label: "INDEX", href: "#index" },
  { label: "SYSTEM", href: "#system" },
  { label: "MEMORY", href: "#memory" },
  { label: "CARTS", href: "#carts" },
  { label: "BONUS", href: "#bonus" },
  { label: "CONTACT", href: "#contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const go = (href: string) => {
    setOpen(false);
    blip(740, 0.05);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-7 z-[70] bg-[rgba(6,8,6,0.82)] backdrop-blur-md hairline-b">
      <div className="mx-auto max-w-[1440px] px-5 md:px-16 h-14 flex items-center justify-between">
        <button onClick={() => go("#index")} className="flex items-center gap-3 group" data-hot>
          <span className="w-2.5 h-2.5 bg-[#eaf6e6] group-hover:bg-[#4dff5e] transition-colors" />
          <span className="font-pixel text-[10px] tracking-wide text-[#eaf6e6] group-hover:text-[#4dff5e] transition-colors">
            SN_007
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-8">
          {LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="nav-link mono-label !text-[10px]"
              data-hot
            >
              {l.label}
            </button>
          ))}
          <a
            href="https://github.com/siddarthan007"
            target="_blank"
            rel="noopener noreferrer"
            className="font-pixel text-[9px] px-3 py-2 border border-[rgba(234,246,230,0.22)] hover:bg-[#4dff5e] hover:text-[#04140a] hover:border-[#4dff5e] transition-all"
            data-hot
          >
            GITHUB ↗
          </a>
        </nav>

        <button
          className="md:hidden font-pixel text-[10px] text-[#eaf6e6]"
          onClick={() => setOpen((v) => !v)}
          data-hot
          aria-label="Menu"
        >
          {open ? "[X]" : "[≡]"}
        </button>
      </div>

      {open && (
        <nav className="md:hidden hairline-t bg-[#060806] px-5 py-4 flex flex-col gap-4">
          {LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="text-left mono-label !text-[11px] flex items-center gap-3"
            >
              <span className="w-1.5 h-1.5 bg-[#4dff5e]" />
              {l.label}
            </button>
          ))}
          <a
            href="https://github.com/siddarthan007"
            target="_blank"
            rel="noopener noreferrer"
            className="font-pixel text-[9px] text-[#4dff5e]"
          >
            GITHUB ↗
          </a>
        </nav>
      )}
    </header>
  );
}

/* ---------------- CRT overlay ---------------- */
export function CrtOverlay() {
  const { crt } = useSystem();
  if (!crt) return null;
  return (
    <>
      <div className="crt-scanlines" />
      <div className="crt-vignette" />
      <div className="crt-flicker" />
    </>
  );
}
