import { useRevealRoot } from "../hooks/fx";
import { SOCIALS } from "../lib/data";
import { blip, coinSound } from "../lib/sound";
import { useSystem } from "../lib/system";

export default function Footer() {
  const { booted } = useSystem();
  const root = useRevealRoot<HTMLElement>(booted);

  return (
    <footer id="contact" ref={root} className="relative bg-[#040604] hairline-t overflow-hidden">
      <div
        className="absolute -bottom-52 left-1/2 -translate-x-1/2 w-[900px] h-[420px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(77,255,94,0.08) 0%, transparent 60%)" }}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-16 pt-20 md:pt-32 pb-8">
        <div className="reveal mono-label mb-12 flex items-center gap-3">
          <span className="text-[#ffb000]">[07]</span> PLAYER_TWO — OPEN CHANNEL
        </div>

        <a
          href="mailto:hello@siddarthanepal.com.np"
          className="reveal block group"
          onMouseEnter={() => coinSound()}
          data-hot
        >
          <h2 className="display-xl text-[11.5vw] md:text-[7.2rem] xl:text-[8.5rem] text-[#eaf6e6] group-hover:text-[#4dff5e] transition-colors duration-300">
            LET'S BUILD
          </h2>
          <h2 className="display-xl text-[11.5vw] md:text-[7.2rem] xl:text-[8.5rem]">
            <span className="gradient-phos">SOMETHING</span>
            <span className="font-serif-i font-normal text-[#eaf6e6] text-[0.55em] ml-4 align-middle">
              → hello@siddarthanepal.com.np
            </span>
          </h2>
        </a>

        <div className="reveal mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 border border-[rgba(234,246,230,0.12)]">
          {SOCIALS.map((s, i) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group px-5 py-6 hover:bg-[rgba(77,255,94,0.05)] transition-colors"
              style={{
                borderLeft: i ? "1px solid rgba(234,246,230,0.12)" : undefined,
              }}
              onMouseEnter={() => blip(500 + i * 120, 0.04)}
              data-hot
            >
              <div className="mono-label !text-[9px] group-hover:text-[#4dff5e] transition-colors">{s.label}</div>
              <div className="mt-2.5 font-mono text-[12px] text-[rgba(234,246,230,0.75)] truncate">
                {s.handle} <span className="text-[#4dff5e]">↗</span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-16 pt-6 hairline-t flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="font-pixel text-[8px] text-[rgba(234,246,230,0.4)] leading-[2]">
            © 2026 SIDDARTHA NEPAL
            <br className="md:hidden" />
            <span className="hidden md:inline"> — </span>
            PHIDIM_NP ⇄ PATIALA_IN
          </div>
          <div className="mono-label !text-[9px] text-center">
            COMPILED BY HAND · ZERO PIXELS HARMED ·{" "}
            <button
              className="text-[#4dff5e] hover:underline"
              onClick={() => {
                sessionStorage.removeItem("sid_booted");
                location.reload();
              }}
              data-hot
            >
              REBOOT SYSTEM
            </button>
          </div>
          <div className="font-pixel text-[8px] text-[#4dff5e] blink">▮ END OF LINE</div>
        </div>
      </div>
    </footer>
  );
}
