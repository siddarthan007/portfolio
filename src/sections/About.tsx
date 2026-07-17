import { useEffect, useRef, useState } from "react";
import { useRevealRoot } from "../hooks/fx";
import { blip } from "../lib/sound";
import { useSystem } from "../lib/system";

/* ---------------- ticker ---------------- */
const TICKER = [
  "AI / ML", "WEB DESIGN", "FLUTTER", "REACT NATIVE", "RUST",
  "TYPE SAFETY", "PIXEL PERFECT", "OPEN SOURCE", "TERMINAL LIFE", "8-BIT SOUL",
];

export function Marquee() {
  return (
    <div className="hairline-t hairline-b bg-[#0b0e0a] overflow-hidden py-3 select-none" aria-hidden>
      <div className="marquee-track">
        {[0, 1].map((n) => (
          <div key={n} className="flex items-center shrink-0">
            {TICKER.map((t, i) => (
              <span key={i} className="flex items-center font-pixel text-[10px] text-[rgba(234,246,230,0.55)] whitespace-nowrap">
                <span className="px-6">{t}</span>
                <span className="text-[#4dff5e]">◆</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- about / system info ---------------- */
const STATS = [
  { n: "23", l: "REPOSITORIES" },
  { n: "04", l: "DOMAINS" },
  { n: "27", l: "GRAD YEAR" },
  { n: "∞", l: "CURIOSITY" },
];

export function About() {
  const { booted } = useSystem();
  const root = useRevealRoot<HTMLElement>(booted);
  const [swap, setSwap] = useState(false);

  return (
    <section id="system" ref={root} className="relative">
      <div className="mx-auto max-w-[1440px] px-5 md:px-16 py-20 md:py-32">
        <div className="reveal mono-label mb-12 flex items-center gap-3">
          <span className="text-[#ffb000]">[02]</span> SYSTEM_INFO — WHO IS THIS HUMAN
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] gap-12 lg:gap-20 items-start">
          {/* portrait with hover swap */}
          <div className="reveal">
            <div
              className="pixel-frame bg-[#0b0e0a] relative overflow-hidden max-w-[420px]"
              onMouseEnter={() => { setSwap(true); blip(700, 0.04); }}
              onMouseLeave={() => setSwap(false)}
              data-hot
            >
              <img
                src="/assets/portrait_dither.png"
                alt="Siddartha Nepal — 1-bit dithered portrait"
                className="block w-full transition-opacity duration-300"
                style={{ opacity: swap ? 0 : 1, imageRendering: "pixelated" }}
              />
              <img
                src="/assets/portrait_halftone.png"
                alt=""
                aria-hidden
                className="block w-full absolute inset-0 transition-opacity duration-300"
                style={{ opacity: swap ? 1 : 0, filter: "grayscale(1) contrast(1.1)" }}
              />
              <div className="absolute bottom-0 left-0 right-0 px-4 py-2 bg-[rgba(4,6,4,0.85)] hairline-t flex justify-between">
                <span className="mono-label !text-[9px]">{swap ? "MODE: HALFTONE" : "MODE: 1-BIT DITHER"}</span>
                <span className="mono-label !text-[9px] text-[#4dff5e]">{swap ? "HI-RES" : "LO-RES"}</span>
              </div>
            </div>
            <p className="mono-label !text-[9px] mt-4 opacity-60">HOVER TO SWITCH RENDER MODES</p>
          </div>

          {/* copy */}
          <div>
            <h2 className="reveal display-xl text-[9.5vw] sm:text-5xl md:text-6xl text-[#eaf6e6]">
              AN 8-BIT SOUL IN A{" "}
              <span className="font-serif-i font-normal text-[#4dff5e] glow-phos">64-bit world.</span>
            </h2>

            <div className="reveal mt-8 space-y-5 text-[15px] leading-[1.9] text-[rgba(234,246,230,0.72)] max-w-[560px]">
              <p>
                I'm Siddartha — <span className="text-[#eaf6e6]">Phidim-1, Panchthar</span> is home
                base; a town in the eastern hills of Nepal where the internet arrived
                later than the monsoon but just as forcefully. I grew up ROM-hacking
                my curiosity on whatever hardware I could find.
              </p>
              <p>
                Now I'm a <span className="text-[#eaf6e6]">B.E. Computer Science</span> undergrad
                at <span className="text-[#eaf6e6]">Thapar Institute</span> (class of 2027),
                splitting time between training models, designing interfaces, and
                shipping Flutter & React Native apps. My current obsession:{" "}
                <span className="text-[#4dff5e]">Rust tooling for AI agents</span>.
              </p>
              <p className="font-serif-i text-[17px] text-[rgba(234,246,230,0.85)]">
                "Constraints are not the enemy of craft — they're the level design."
              </p>
            </div>

            {/* stats */}
            <div className="reveal mt-12 grid grid-cols-2 sm:grid-cols-4 border border-[rgba(234,246,230,0.1)]">
              {STATS.map((s, i) => (
                <div
                  key={s.l}
                  className={`px-5 py-6 ${i !== 0 ? "border-l border-[rgba(234,246,230,0.1)]" : ""} ${i >= 2 ? "border-t sm:border-t-0 border-[rgba(234,246,230,0.1)]" : ""}`}
                >
                  <div className="font-pixel text-xl md:text-2xl text-[#4dff5e]">{s.n}</div>
                  <div className="mono-label !text-[9px] mt-3">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- parallax himalaya banner ---------------- */
export function HimalayaBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const [y, setY] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const center = r.top + r.height / 2 - window.innerHeight / 2;
        setY(center * -0.12);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="relative hairline-t hairline-b overflow-hidden h-[240px] md:h-[320px] bg-[#070a07]">
      <img
        src="/assets/px_himalaya.png"
        alt="Pixel-art Himalaya ridge above Phidim, Nepal"
        className="absolute left-0 w-full min-w-[900px] will-change-transform"
        style={{ imageRendering: "pixelated", transform: `translateY(${y - 60}px)` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(6,8,6,0.55)] via-transparent to-[rgba(6,8,6,0.65)]" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center px-6">
          <div className="font-pixel text-[11px] md:text-sm text-[#eaf6e6] glow-phos" style={{ textShadow: "0 2px 0 #04140a" }}>
            HOME_TERRAIN.PNG
          </div>
          <div className="mono-label !text-[9px] mt-4 text-[rgba(234,246,230,0.75)]">
            THE HIMALAYA, AS SEEN FROM PHIDIM — RENDERED IN 160×60 PIXELS
          </div>
        </div>
      </div>
    </div>
  );
}
