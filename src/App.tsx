import { useCallback } from "react";
import { SystemProvider, useSystem } from "./lib/system";
import BootScreen from "./components/BootScreen";
import { CustomCursor, StatusBar, Nav, CrtOverlay } from "./components/Chrome";
import Hero from "./sections/Hero";
import { Marquee, About, HimalayaBanner } from "./sections/About";
import { MemoryMap, Domains } from "./sections/Memory";
import Projects from "./sections/Projects";
import BonusStage from "./sections/BonusStage";
import Footer from "./sections/Footer";
import { useKonami } from "./hooks/fx";
import { arpeggio } from "./lib/sound";

function Site() {
  const { booted, setTurbo } = useSystem();

  const onKonami = useCallback(() => {
    setTurbo(true);
    arpeggio(660);
    setTimeout(() => arpeggio(880), 260);
    document.querySelector("#bonus")?.scrollIntoView({ behavior: "smooth" });
  }, [setTurbo]);

  useKonami(onKonami);

  return (
    <>
      <BootScreen />
      <CustomCursor />
      <CrtOverlay />
      <div
        style={{
          opacity: booted ? 1 : 0,
          transition: "opacity 0.6s ease 0.1s",
          visibility: booted ? "visible" : "hidden",
        }}
      >
        <StatusBar />
        <Nav />
        <main>
          <Hero />
          <Marquee />
          <About />
          <HimalayaBanner />
          <MemoryMap />
          <Domains />
          <Projects />
          <BonusStage />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default function App() {
  return (
    <SystemProvider>
      <Site />
    </SystemProvider>
  );
}
