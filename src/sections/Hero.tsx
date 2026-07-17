import { useEffect, useState } from "react";
import DotPortrait from "../components/DotPortrait";
import { useScramble } from "../hooks/fx";
import { HERO_LINES } from "../lib/data";
import { blip, coinSound } from "../lib/sound";

function TypeLine() {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"type" | "hold" | "erase">("type");

  useEffect(() => {
    const full = HERO_LINES[idx];
    let t: number;
    if (phase === "type") {
      if (text.length < full.length) {
        t = window.setTimeout(() => setText(full.slice(0, text.length + 1)), 34);
      } else {
        t = window.setTimeout(() => setPhase("erase"), 1800);
      }
    } else {
      if (text.length > 0) {
        t = window.setTimeout(() => setText(full.slice(0, text.length - 1)), 14);
      } else {
        setIdx((i) => (i + 1) % HERO_LINES.length);
        setPhase("type");
      }
    }
    return () => clearTimeout(t);
  }, [text, phase, idx]);

  return (
    <span className="text-[#4dff5e]">
      {"> "}
      {text}
      <span className="inline-block w-[9px] h-[1.1em] bg-[#4dff5e] align-middle blink ml-0.5" />
    </span>
  );
}

export default function Hero() {
  const name = useScramble("SIDDARTHA", 40);
  const surname = useScramble("NEPAL", 40);

  const scrollTo = (sel: string) => document.querySelector(sel)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="index" className="relative dot-grid-bg overflow-hidden">
      {/* ambient gradient glow */}
      <div
        className="absolute -top-40 -right-40 w-[560px] h-[560px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(77,255,94,0.07) 0%, transparent 65%)" }}
      />
      <div
        className="absolute bottom-0 -left-52 w-[640px] h-[480px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(77,255,94,0.05) 0%, transparent 60%)" }}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-16 pt-16 md:pt-24 pb-12 md:pb-20 grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-12 lg:gap-8 items-center min-h-[calc(100vh-84px)]">
        {/* left — type */}
        <div className="order-2 lg:order-1">
          <div className="mono-label mb-6 flex items-center gap-3">
            <span className="text-[#ffb000]">[01]</span> PORTFOLIO_2026.EXE — RUNNING
          </div>

          <h1 className="display-xl text-[17vw] sm:text-[13vw] lg:text-[7.6rem] xl:text-[8.8rem] select-none">
            <span
              className="block text-[#eaf6e6] hover:text-[#4dff5e] transition-colors duration-300"
              onMouseEnter={() => { name.run(); blip(880, 0.04); }}
              data-hot
            >
              {name.out}
            </span>
            <span
              className="block gradient-phos"
              onMouseEnter={() => { surname.run(); blip(990, 0.04); }}
              data-hot
            >
              {surname.out}
            </span>
          </h1>

          <p className="mt-8 max-w-[520px] text-[15px] leading-[1.9] text-[rgba(234,246,230,0.72)]">
            Computer Science engineer from the hills of Panchthar, compiling
            ideas at Thapar Institute. I work in{" "}
            <span className="text-[#eaf6e6]">AI/ML</span>,{" "}
            <span className="text-[#eaf6e6]">web</span> &{" "}
            <span className="text-[#eaf6e6]">mobile</span> — and I believe a
            pixel, placed honestly, beats a thousand gradients.{" "}
            <span className="font-serif-i text-[17px] text-[#4dff5e]">(mostly.)</span>
          </p>

          <div className="mt-6 font-mono text-[13px] h-6">
            <TypeLine />
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button className="px-btn solid" onClick={() => { coinSound(); scrollTo("#carts"); }} data-hot>
              ▶ VIEW WORK
            </button>
            <button className="px-btn" onClick={() => { blip(660, 0.05); scrollTo("#bonus"); }} data-hot>
              ★ BONUS STAGE
            </button>
          </div>

          <div className="mt-12 flex items-center gap-6 mono-label !text-[9px]">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#4dff5e]" /> 23 CARTRIDGES
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#ffb000]" /> CLASS OF 2027
            </span>
            <span className="hidden sm:flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#eaf6e6]" /> SCROLL ↓
            </span>
          </div>
        </div>

        {/* right — interactive portrait */}
        <div className="order-1 lg:order-2 flex flex-col items-center">
          <div className="pixel-frame w-full max-w-[400px] bg-[#0b0e0a]">
            <div className="hairline-b px-4 py-2 flex items-center justify-between">
              <span className="mono-label !text-[9px]">FIG.01 — OPERATOR.BMP</span>
              <span className="flex gap-1.5">
                <span className="w-2 h-2 bg-[#4dff5e]" />
                <span className="w-2 h-2 bg-[#ffb000]" />
                <span className="w-2 h-2 bg-[rgba(234,246,230,0.25)]" />
              </span>
            </div>
            <DotPortrait className="h-[380px] sm:h-[440px]" />
            <div className="hairline-t px-4 py-2 flex items-center justify-between">
              <span className="mono-label !text-[9px] text-[#4dff5e]">MOVE CURSOR — DISTURB THE PIXELS</span>
              <span className="mono-label !text-[9px]">96×120</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
