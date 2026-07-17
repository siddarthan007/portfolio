import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { setSoundEnabled } from "./sound";

interface SystemState {
  booted: boolean;
  crt: boolean;
  sound: boolean;
  turbo: boolean;
  setBooted: () => void;
  toggleCrt: () => void;
  toggleSound: () => void;
  setTurbo: (v: boolean) => void;
}

const SystemCtx = createContext<SystemState | null>(null);

export function SystemProvider({ children }: { children: ReactNode }) {
  const [booted, setBootedState] = useState(false);
  const [crt, setCrt] = useState(true);
  const [sound, setSound] = useState(false);
  const [turbo, setTurbo] = useState(false);

  const setBooted = useCallback(() => setBootedState(true), []);
  const toggleCrt = useCallback(() => setCrt((v) => !v), []);
  const toggleSound = useCallback(() => {
    setSound((v) => {
      setSoundEnabled(!v);
      return !v;
    });
  }, []);

  return (
    <SystemCtx.Provider
      value={{ booted, crt, sound, turbo, setBooted, toggleCrt, toggleSound, setTurbo }}
    >
      {children}
    </SystemCtx.Provider>
  );
}

export function useSystem() {
  const ctx = useContext(SystemCtx);
  if (!ctx) throw new Error("useSystem outside provider");
  return ctx;
}
