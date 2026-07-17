import { useEffect, useRef, useState, useCallback } from "react";

/* Attach to a container: adds .is-in to .reveal children when scrolled into view */
export function useRevealRoot<T extends HTMLElement>(booted?: boolean) {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (booted === false) return;
    const root = ref.current;
    if (!root) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const reveals = root.querySelectorAll(".reveal");
            reveals.forEach((el) => {
              el.classList.add("is-in");
            });
            obs.unobserve(root);
          }
        });
      },
      { threshold: 0.05 }
    );
    obs.observe(root);
    return () => obs.disconnect();
  }, [booted]);
  return ref;
}

const GLYPHS = "█▓▒░<>/\\|=+*#@$%&01";

/* Scrambles text on mount / when hovered. Returns display text + trigger. */
export function useScramble(text: string, speed = 28) {
  const [out, setOut] = useState(text);
  const raf = useRef<number | undefined>(undefined);
  const running = useRef(false);

  const run = useCallback(() => {
    if (running.current) return;
    running.current = true;
    let frame = 0;
    const total = Math.max(10, text.length * 2);
    const tick = () => {
      frame++;
      const progress = frame / total;
      const settled = Math.floor(text.length * progress);
      let s = "";
      for (let i = 0; i < text.length; i++) {
        if (i < settled || text[i] === " ") s += text[i];
        else s += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      setOut(s);
      if (frame < total) {
        raf.current = window.setTimeout(tick, speed) as unknown as number;
      } else {
        setOut(text);
        running.current = false;
      }
    };
    tick();
  }, [text, speed]);

  useEffect(() => {
    run();
    return () => clearTimeout(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return { out, run };
}

/* Konami code: ↑↑↓↓←→←→BA → fires callback */
export function useKonami(onUnlock: () => void) {
  useEffect(() => {
    const SEQ = [
      "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
      "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
      "b", "a",
    ];
    let i = 0;
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (k === SEQ[i]) {
        i++;
        if (i === SEQ.length) {
          i = 0;
          onUnlock();
        }
      } else {
        i = k === SEQ[0] ? 1 : 0;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onUnlock]);
}

/* Live uptime mm:ss from mount */
export function useUptime() {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT((v) => v + 1), 1000);
    return () => clearInterval(id);
  }, []);
  const mm = String(Math.floor(t / 60)).padStart(2, "0");
  const ss = String(t % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

/* Scroll progress 0..1 of whole document */
export function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? h.scrollTop / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return p;
}
