import { useEffect, useRef, useState, useCallback } from "react";
import { useSystem } from "../lib/system";
import { useRevealRoot } from "../hooks/fx";
import { blip, coinSound } from "../lib/sound";

type V = { x: number; y: number };
const GRID = 22;

type Phase = "idle" | "play" | "over";

export default function BonusStage() {
  const { booted, turbo } = useSystem();
  const root = useRevealRoot<HTMLElement>(booted);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [score, setScore] = useState(0);
  const [hi, setHi] = useState(() => Number(localStorage.getItem("sid_snake_hi") || 0));

  const snake = useRef<V[]>([{ x: 11, y: 11 }, { x: 10, y: 11 }, { x: 9, y: 11 }]);
  const dir = useRef<V>({ x: 1, y: 0 });
  const nextDir = useRef<V>({ x: 1, y: 0 });
  const food = useRef<V>({ x: 16, y: 11 });
  const scoreRef = useRef(0);
  const phaseRef = useRef<Phase>("idle");
  const stepMs = useRef(150);

  phaseRef.current = phase;

  const placeFood = useCallback(() => {
    const s = snake.current;
    let p: V;
    do {
      p = { x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) };
    } while (s.some((c) => c.x === p.x && c.y === p.y));
    food.current = p;
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const size = canvas.clientWidth;
    const cell = size / GRID;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== size * dpr) {
      canvas.width = size * dpr;
      canvas.height = size * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // bg
    ctx.fillStyle = "#050705";
    ctx.fillRect(0, 0, size, size);
    // faint grid
    ctx.strokeStyle = "rgba(77,255,94,0.05)";
    ctx.lineWidth = 1;
    for (let i = 1; i < GRID; i++) {
      ctx.beginPath(); ctx.moveTo(i * cell, 0); ctx.lineTo(i * cell, size); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * cell); ctx.lineTo(size, i * cell); ctx.stroke();
    }

    // food (blinking)
    if (Math.floor(Date.now() / 240) % 2 === 0 || phaseRef.current !== "play") {
      ctx.fillStyle = "#ffb000";
      const fx = food.current.x * cell, fy = food.current.y * cell;
      ctx.fillRect(fx + cell * 0.2, fy + cell * 0.2, cell * 0.6, cell * 0.6);
    }

    // snake
    snake.current.forEach((c, i) => {
      const head = i === 0;
      ctx.fillStyle = head ? "#4dff5e" : `rgba(77,255,94,${Math.max(0.25, 1 - i * 0.04)})`;
      const pad = head ? 0.08 : 0.16;
      ctx.fillRect(c.x * cell + cell * pad, c.y * cell + cell * pad, cell * (1 - pad * 2), cell * (1 - pad * 2));
      if (head) {
        // eyes
        ctx.fillStyle = "#04140a";
        const ex = c.x * cell, ey = c.y * cell;
        ctx.fillRect(ex + cell * 0.25, ey + cell * 0.25, cell * 0.14, cell * 0.14);
        ctx.fillRect(ex + cell * 0.6, ey + cell * 0.25, cell * 0.14, cell * 0.14);
      }
    });
  }, []);

  const gameOver = useCallback(() => {
    setPhase("over");
    blip(196, 0.25, "sawtooth", 0.03);
    setTimeout(() => blip(147, 0.35, "sawtooth", 0.03), 180);
    setHi((h) => {
      const nh = Math.max(h, scoreRef.current);
      localStorage.setItem("sid_snake_hi", String(nh));
      return nh;
    });
  }, []);

  // game loop
  useEffect(() => {
    if (phase !== "play") return;
    let last = 0;
    let raf = 0;
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      const speed = turbo ? stepMs.current * 0.62 : stepMs.current;
      if (t - last < speed) { draw(); return; }
      last = t;

      dir.current = nextDir.current;
      const head = { x: snake.current[0].x + dir.current.x, y: snake.current[0].y + dir.current.y };

      // walls
      if (head.x < 0 || head.y < 0 || head.x >= GRID || head.y >= GRID) return gameOver();
      // self
      if (snake.current.some((c) => c.x === head.x && c.y === head.y)) return gameOver();

      snake.current.unshift(head);
      if (head.x === food.current.x && head.y === food.current.y) {
        scoreRef.current += turbo ? 20 : 10;
        setScore(scoreRef.current);
        stepMs.current = Math.max(70, stepMs.current - 2);
        blip(880 + Math.random() * 220, 0.06, "square", 0.03);
        placeFood();
      } else {
        snake.current.pop();
      }
      draw();
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [phase, turbo, draw, placeFood, gameOver]);

  // idle attract screen
  useEffect(() => {
    draw();
    const id = setInterval(() => { if (phaseRef.current !== "play") draw(); }, 400);
    return () => clearInterval(id);
  }, [draw]);

  const setDirection = useCallback((d: V) => {
    const cur = dir.current;
    if (d.x === -cur.x && d.y === -cur.y) return; // no 180°
    nextDir.current = d;
  }, []);

  // keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (phaseRef.current !== "play") return;
      const map: Record<string, V> = {
        ArrowUp: { x: 0, y: -1 }, w: { x: 0, y: -1 }, W: { x: 0, y: -1 },
        ArrowDown: { x: 0, y: 1 }, s: { x: 0, y: 1 }, S: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 }, a: { x: -1, y: 0 }, A: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 }, d: { x: 1, y: 0 }, D: { x: 1, y: 0 },
      };
      const d = map[e.key];
      if (d) {
        e.preventDefault();
        setDirection(d);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setDirection]);

  const insertCoin = () => {
    coinSound();
    snake.current = [{ x: 11, y: 11 }, { x: 10, y: 11 }, { x: 9, y: 11 }];
    dir.current = { x: 1, y: 0 };
    nextDir.current = { x: 1, y: 0 };
    scoreRef.current = 0;
    stepMs.current = 150;
    setScore(0);
    placeFood();
    setPhase("play");
  };

  return (
    <section id="bonus" ref={root} className="relative hairline-t overflow-hidden">
      {/* glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[500px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(77,255,94,0.06) 0%, transparent 65%)" }}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-16 py-20 md:py-32">
        <div className="reveal mono-label mb-4 flex items-center gap-3">
          <span className="text-[#ffb000]">[06]</span> BONUS_STAGE — YES, ACTUALLY PLAYABLE
        </div>
        <h2 className="reveal display-xl text-[9vw] sm:text-5xl md:text-6xl text-[#eaf6e6] mb-6">
          A portfolio with a <span className="font-serif-i font-normal text-[#4dff5e]">high score.</span>
        </h2>
        <p className="reveal max-w-[520px] text-[14px] leading-[1.9] text-[rgba(234,246,230,0.65)] mb-14">
          You scrolled this far — you've earned a game. Classic snake, rendered on
          a pretend CRT. Arrows or WASD to play, D-pad on touch screens.
          {turbo ? (
            <span className="text-[#ffb000]"> TURBO MODE ACTIVE — KONAMI ACCEPTED.</span>
          ) : (
            <span className="text-[rgba(234,246,230,0.4)]"> (Psst — the Konami code does something here.)</span>
          )}
        </p>

        <div className="reveal grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-10 items-start">
          {/* cabinet */}
          <div className="pixel-frame bg-[#0b0e0a] w-full max-w-[460px] mx-auto lg:mx-0">
            <div className="hairline-b px-4 py-2.5 flex items-center justify-between">
              <span className="font-pixel text-[9px] text-[#4dff5e]">SNAKE.EXE</span>
              <span className="flex gap-1.5">
                <span className={`w-2 h-2 ${phase === "play" ? "bg-[#4dff5e] blink" : "bg-[rgba(234,246,230,0.2)]"}`} />
                <span className="w-2 h-2 bg-[#ffb000]" />
              </span>
            </div>

            <div className="relative">
              <canvas ref={canvasRef} className="block w-full aspect-square" />
              {phase !== "play" && (
                <div className="absolute inset-0 bg-[rgba(4,6,4,0.82)] flex flex-col items-center justify-center gap-5">
                  {phase === "over" && (
                    <>
                      <div className="font-pixel text-[13px] text-[#ff4d4d] glow-phos">GAME OVER</div>
                      <div className="font-mono text-[12px] text-[rgba(234,246,230,0.7)]">
                        SCORE {score} — BEST {hi}
                      </div>
                    </>
                  )}
                  {phase === "idle" && (
                    <div className="font-pixel text-[11px] text-[#eaf6e6] blink">READY PLAYER ONE</div>
                  )}
                  <button className="px-btn solid" onClick={insertCoin} data-hot>
                    ◉ INSERT COIN
                  </button>
                </div>
              )}
            </div>

            <div className="hairline-t px-4 py-3 flex items-center justify-between font-mono text-[11px]">
              <span className="text-[#4dff5e]">SCORE {String(score).padStart(4, "0")}</span>
              <span className="text-[#ffb000]">HI {String(hi).padStart(4, "0")}</span>
              <span className="text-[rgba(234,246,230,0.45)]">{turbo ? "TURBO" : "1UP"}</span>
            </div>

            {/* mobile d-pad */}
            <div className="hairline-t px-4 py-4 grid grid-cols-3 gap-1.5 w-[168px] mx-auto md:hidden">
              <span />
              <button className="aspect-square border border-[rgba(234,246,230,0.25)] text-[#4dff5e] active:bg-[#4dff5e] active:text-[#04140a]" onPointerDown={() => setDirection({ x: 0, y: -1 })} data-hot>▲</button>
              <span />
              <button className="aspect-square border border-[rgba(234,246,230,0.25)] text-[#4dff5e] active:bg-[#4dff5e] active:text-[#04140a]" onPointerDown={() => setDirection({ x: -1, y: 0 })} data-hot>◀</button>
              <button className="aspect-square border border-[rgba(234,246,230,0.25)] text-[#4dff5e] active:bg-[#4dff5e] active:text-[#04140a]" onPointerDown={() => setDirection({ x: 0, y: 1 })} data-hot>▼</button>
              <button className="aspect-square border border-[rgba(234,246,230,0.25)] text-[#4dff5e] active:bg-[#4dff5e] active:text-[#04140a]" onPointerDown={() => setDirection({ x: 1, y: 0 })} data-hot>▶</button>
            </div>
          </div>

          {/* side notes */}
          <div className="space-y-8 max-w-[480px]">
            <div>
              <div className="mono-label mb-3 text-[#4dff5e]">WHY IS THIS HERE?</div>
              <p className="text-[13px] leading-[1.85] text-[rgba(234,246,230,0.65)]">
                Because portfolios are usually museums — look, don't touch. This one is
                an arcade. The things I build are meant to be played with, broken,
                and fixed again. That's the whole job.
              </p>
            </div>
            <div className="border border-[rgba(234,246,230,0.12)] p-6">
              <div className="mono-label mb-4">INSTRUCTION CARD</div>
              <ul className="space-y-2.5 font-mono text-[12px] text-[rgba(234,246,230,0.65)]">
                <li className="flex gap-3"><span className="text-[#4dff5e]">01</span> INSERT COIN to boot the snake</li>
                <li className="flex gap-3"><span className="text-[#4dff5e]">02</span> Eat amber pixels. Grow. Don't eat yourself</li>
                <li className="flex gap-3"><span className="text-[#4dff5e]">03</span> Every meal makes the machine faster</li>
                <li className="flex gap-3"><span className="text-[#ffb000]">04</span> ↑↑↓↓←→←→BA unlocks TURBO — 2× points</li>
              </ul>
            </div>
            <div className="mono-label !text-[9px] opacity-50">
              HIGH SCORE PERSISTS IN YOUR BROWSER. NO COINS WERE CHARGED.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
