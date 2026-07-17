import { useRevealRoot } from "../hooks/fx";
import { PROJECTS, type Project } from "../lib/data";
import { blip, arpeggio } from "../lib/sound";
import { useSystem } from "../lib/system";

function CartRow({ p, i }: { p: Project; i: number }) {
  return (
    <a
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      className="cart-row group grid grid-cols-[52px_1fr_auto] md:grid-cols-[90px_120px_1fr_auto] gap-3 md:gap-6 items-center px-4 md:px-8 py-6 md:py-7 hover:bg-[rgba(77,255,94,0.05)] transition-colors"
      style={{ borderTop: i ? "1px solid rgba(234,246,230,0.1)" : undefined }}
      onMouseEnter={() => blip(440 + i * 60, 0.04)}
      data-hot
    >
      <span className="font-pixel text-[10px] text-[rgba(234,246,230,0.35)] group-hover:text-[#ffb000] transition-colors">
        {p.index}
      </span>
      <span className="hidden md:inline-block font-pixel text-[8px] px-2 py-1.5 border border-[rgba(234,246,230,0.16)] text-[rgba(234,246,230,0.5)] text-center group-hover:border-[rgba(77,255,94,0.5)] group-hover:text-[#4dff5e] transition-colors">
        {p.cart}
      </span>
      <span className="min-w-0">
        <span className="flex items-baseline gap-3 flex-wrap">
          <span className="font-display font-bold text-[19px] md:text-[26px] tracking-tight text-[#eaf6e6] group-hover:text-[#4dff5e] transition-colors">
            {p.name}
          </span>
          <span className="font-mono text-[11px] flex items-center gap-1.5" style={{ color: p.langColor }}>
            <span className="inline-block w-2 h-2" style={{ background: p.langColor }} />
            {p.language}
          </span>
          {p.featured && (
            <span className="font-pixel text-[7px] px-1.5 py-1 bg-[#ffb000] text-[#04140a]">★ FLAGSHIP</span>
          )}
        </span>
        <span className="block mt-2 text-[13px] leading-[1.7] text-[rgba(234,246,230,0.6)] max-w-[680px]">
          {p.description}
        </span>
        <span className="mt-3 hidden md:flex gap-2 flex-wrap">
          {p.tags.map((t) => (
            <span key={t} className="font-mono text-[9px] tracking-[0.12em] uppercase text-[rgba(234,246,230,0.35)]">
              #{t}
            </span>
          ))}
        </span>
      </span>
      <span className="font-pixel text-[12px] text-[rgba(234,246,230,0.3)] group-hover:text-[#4dff5e] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all">
        ↗
      </span>
    </a>
  );
}

export default function Projects() {
  const { booted } = useSystem();
  const root = useRevealRoot<HTMLElement>(booted);

  return (
    <section id="carts" ref={root} className="relative bg-[#090c08] hairline-t">
      <div className="mx-auto max-w-[1440px] px-5 md:px-16 py-20 md:py-32">
        <div className="reveal mono-label mb-4 flex items-center gap-3">
          <span className="text-[#ffb000]">[05]</span> CARTRIDGE_SHELF — SELECTED WORK
        </div>

        <div className="flex flex-wrap items-end justify-between gap-6 mb-14 md:mb-20">
          <h2 className="reveal display-xl text-[9vw] sm:text-5xl md:text-6xl text-[#eaf6e6]">
            INSERT COIN, <span className="font-serif-i font-normal text-[#4dff5e]">select cart.</span>
          </h2>
          <div className="reveal mono-label !text-[10px] text-right">
            10 OF 23 SHOWN
            <br />
            <a
              href="https://github.com/siddarthan007?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4dff5e] hover:underline"
              data-hot
            >
              FULL ARCHIVE ON GITHUB ↗
            </a>
          </div>
        </div>

        <div className="reveal border border-[rgba(234,246,230,0.12)] bg-[#060806]">
          <div className="px-4 md:px-8 py-3 hairline-b flex items-center justify-between mono-label !text-[9px]">
            <span>DIRECTORY: /home/siddartha/projects</span>
            <span className="text-[#4dff5e] hidden sm:inline">SORT: RELEVANCE</span>
          </div>
          {PROJECTS.map((p, i) => (
            <CartRow key={p.id} p={p} i={i} />
          ))}
          <div className="px-4 md:px-8 py-4 hairline-t flex items-center justify-between">
            <span className="mono-label !text-[9px]">EOF — END OF CARTRIDGES</span>
            <button
              className="font-pixel text-[8px] text-[#4dff5e] hover:text-[#eaf6e6] transition-colors"
              onClick={() => arpeggio(392)}
              data-hot
            >
              ♪ PLAY THEME
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
