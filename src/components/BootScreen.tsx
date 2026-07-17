import { useEffect, useRef, useState, useCallback } from "react";
import { useSystem } from "../lib/system";
import { arpeggio } from "../lib/sound";

const BOOT_LINES = [
  { text: "PHOSPHOR BIOS v4.27 — NEPAL SYSTEMS LTD.", delay: 220 },
  { text: "COPYRIGHT (C) 2004-2026, ALL BITS RESERVED", delay: 120 },
  { text: "", delay: 180 },
  { text: "CPU  : HUMAN-1 @ 3.9 GHZ ............ OK", delay: 300 },
  { text: "MEM  : 640K CURIOSITY .............. OK", delay: 260 },
  { text: "GPU  : PIXEL ENGINE, 8-BIT .......... OK", delay: 260 },
  { text: "DISK : 23 CARTRIDGES FOUND .......... OK", delay: 260 },
  { text: "NET  : PHIDIM_NP UPLINK ............. OK", delay: 260 },
  { text: "", delay: 200 },
];

export default function BootScreen() {
  const { booted, setBooted } = useSystem();
  const [lines, setLines] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const done = useRef(false);

  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    setLeaving(true);
    arpeggio(523);
    setTimeout(() => {
      sessionStorage.setItem("sid_booted", "1");
      setBooted();
    }, 480);
  }, [setBooted]);

  useEffect(() => {
    if (sessionStorage.getItem("sid_booted") === "1") {
      setBooted();
      return;
    }
    let cancelled = false;
    const timers: number[] = [];

    let acc = 400;
    BOOT_LINES.forEach((l) => {
      acc += l.delay;
      timers.push(
        window.setTimeout(() => {
          if (cancelled) return;
          setLines((prev) => [...prev, l.text]);
        }, acc)
      );
    });

    // loading bar after lines
    acc += 300;
    for (let i = 0; i <= 20; i++) {
      timers.push(
        window.setTimeout(() => {
          if (cancelled) return;
          setProgress(i / 20);
        }, acc + i * 55)
      );
    }
    timers.push(
      window.setTimeout(() => {
        if (cancelled) return;
        setReady(true);
      }, acc + 20 * 55 + 200)
    );

    const onKey = () => finish();
    const onClick = () => finish();
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onClick);
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onClick);
    };
  }, [finish, setBooted]);

  if (booted || (sessionStorage.getItem("sid_booted") === "1" && !leaving && lines.length === 0)) {
    return null;
  }

  const blocks = Math.round(progress * 24);

  return (
    <div
      className="fixed inset-0 z-[100] bg-[#040604] flex items-center justify-center transition-opacity duration-500"
      style={{ opacity: leaving ? 0 : 1, pointerEvents: leaving ? "none" : "auto" }}
      aria-hidden={leaving}
    >
      <div className="w-full max-w-[720px] px-6 font-mono text-[12px] md:text-[13px] leading-[1.9] text-[#b8e8b0]">
        <div className="mb-8 flex items-center gap-3">
          <span className="inline-block w-3 h-3 bg-[#4dff5e]" />
          <span className="font-pixel text-[10px] text-[#4dff5e]">SIDDARTHA_OS</span>
        </div>

        {lines.map((l, i) => (
          <div key={i} className="whitespace-pre">
            {l}
          </div>
        ))}

        {lines.length >= BOOT_LINES.length && (
          <div className="whitespace-pre mt-1">
            {"LOAD : SIDDARTHA_OS v2.7\n"}
            <span className="text-[#4dff5e]">
              {"       ["}
              {"█".repeat(blocks)}
              {"░".repeat(24 - blocks)}
              {"] "}
              {String(Math.round(progress * 100)).padStart(3, " ")}%
            </span>
          </div>
        )}

        {ready && (
          <div className="mt-10 text-[#eaf6e6]">
            <span className="font-pixel text-[11px] blink">PRESS ANY KEY TO CONTINUE</span>
            <span className="ml-3 inline-block w-[10px] h-[14px] bg-[#eaf6e6] blink align-middle" />
          </div>
        )}

        <div className="mt-12 text-[10px] tracking-[0.2em] text-[rgba(234,246,230,0.35)] uppercase">
          Click anywhere to skip — your patience is appreciated by the machine
        </div>
      </div>
    </div>
  );
}
