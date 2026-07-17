import { useRevealRoot } from "../hooks/fx";
import { EDUCATION, DOMAINS } from "../lib/data";
import { blip } from "../lib/sound";
import { useSystem } from "../lib/system";

/* ---------------- education — memory map ---------------- */
export function MemoryMap() {
  const { booted } = useSystem();
  const root = useRevealRoot<HTMLElement>(booted);

  return (
    <section id="memory" ref={root} className="relative bg-[#090c08] hairline-t">
      <div className="mx-auto max-w-[1440px] px-5 md:px-16 py-20 md:py-32">
        <div className="reveal mono-label mb-4 flex items-center gap-3">
          <span className="text-[#ffb000]">[03]</span> MEMORY_MAP — EDUCATION SECTORS
        </div>
        <h2 className="reveal display-xl text-[9vw] sm:text-5xl md:text-6xl text-[#eaf6e6] mb-14 md:mb-20">
          FIRMWARE <span className="font-serif-i font-normal text-[#4dff5e]">upgrades</span>
        </h2>

        <div className="reveal border border-[rgba(234,246,230,0.12)]">
          {/* header row */}
          <div className="hidden md:grid grid-cols-[110px_150px_1fr_1fr_160px] gap-4 px-6 py-3 hairline-b mono-label !text-[9px]">
            <span>ADDR</span><span>PERIOD</span><span>INSTITUTION</span><span>PROGRAM</span><span className="text-right">STATUS</span>
          </div>

          {EDUCATION.map((e, i) => (
            <div
              key={e.addr}
              className="group grid grid-cols-1 md:grid-cols-[110px_150px_1fr_1fr_160px] gap-2 md:gap-4 px-5 md:px-6 py-6 md:py-7 items-start md:items-center hover:bg-[rgba(77,255,94,0.045)] transition-colors"
              style={{ borderTop: i ? "1px solid rgba(234,246,230,0.1)" : undefined }}
              onMouseEnter={() => blip(600 + i * 80, 0.04)}
              data-hot
            >
              <div className="font-mono text-[13px] text-[#ffb000]">{e.addr}</div>
              <div className="font-mono text-[13px] text-[rgba(234,246,230,0.6)]">{e.period}</div>
              <div>
                <div className="font-display font-semibold text-[16px] md:text-[18px] text-[#eaf6e6] group-hover:text-[#4dff5e] transition-colors">
                  {e.school}
                </div>
                <div className="mono-label !text-[9px] mt-1.5">{e.place}</div>
              </div>
              <div className="font-mono text-[12px] text-[rgba(234,246,230,0.65)]">{e.detail}</div>
              <div className="md:text-right">
                <span
                  className="font-pixel text-[8px] px-2.5 py-1.5 inline-block"
                  style={{
                     color: e.progress === 100 ? "#04140a" : "#4dff5e",
                     background: e.progress === 100 ? "#4dff5e" : "transparent",
                     border: "1px solid #4dff5e",
                  }}
                >
                  {e.status}
                </span>
                {e.progress < 100 && (
                  <div className="mt-3 font-mono text-[10px] text-[#4dff5e]">
                    {"█".repeat(Math.round(e.progress / 10))}
                    {"░".repeat(10 - Math.round(e.progress / 10))} {e.progress}%
                  </div>
                )}
              </div>
            </div>
          ))}

          <div className="px-5 md:px-6 py-4 hairline-t mono-label !text-[9px] flex justify-between">
            <span>3 SECTORS MAPPED · 0 BAD BLOCKS</span>
            <span className="text-[#4dff5e]">NEXT WRITE: 2027 — GRADUATION</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- domains — expansion modules ---------------- */
export function Domains() {
  const { booted } = useSystem();
  const root = useRevealRoot<HTMLElement>(booted);

  return (
    <section ref={root} className="relative hairline-t">
      <div className="mx-auto max-w-[1440px] px-5 md:px-16 py-20 md:py-32">
        <div className="reveal mono-label mb-4 flex items-center gap-3">
          <span className="text-[#ffb000]">[04]</span> EXPANSION_MODULES — DOMAINS
        </div>
        <h2 className="reveal display-xl text-[9vw] sm:text-5xl md:text-6xl text-[#eaf6e6] mb-14 md:mb-20">
          FOUR SLOTS, <span className="font-serif-i font-normal text-[#4dff5e]">fully loaded.</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[rgba(234,246,230,0.1)] border border-[rgba(234,246,230,0.1)]">
          {DOMAINS.map((d, i) => (
            <div
              key={d.slot}
              className="reveal group relative bg-[#060806] p-7 md:p-8 hover:bg-[#0b0e0a] transition-colors duration-300"
              style={{ transitionDelay: `${i * 40}ms` }}
              onMouseEnter={() => blip(520 + i * 100, 0.04)}
              data-hot
            >
              <div className="flex items-center justify-between mb-10">
                <span className="mono-label !text-[9px]">{d.slot}</span>
                <span className="text-2xl text-[rgba(234,246,230,0.3)] group-hover:text-[#4dff5e] transition-colors">
                  {d.glyph}
                </span>
              </div>
              <h3 className="font-display font-bold text-[22px] text-[#eaf6e6] group-hover:text-[#4dff5e] transition-colors">
                {d.title}
              </h3>
              <p className="mt-4 text-[13px] leading-[1.8] text-[rgba(234,246,230,0.6)]">
                {d.body}
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {d.chips.map((c) => (
                  <span
                    key={c}
                    className="font-mono text-[10px] px-2 py-1 border border-[rgba(234,246,230,0.14)] text-[rgba(234,246,230,0.55)] group-hover:border-[rgba(77,255,94,0.4)] group-hover:text-[#4dff5e] transition-colors"
                  >
                    {c}
                  </span>
                ))}
              </div>
              {/* bottom power bar */}
              <div className="absolute bottom-0 left-0 h-[3px] bg-[#4dff5e] w-0 group-hover:w-full transition-all duration-500" style={{ boxShadow: "0 0 10px rgba(77,255,94,0.7)" }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
