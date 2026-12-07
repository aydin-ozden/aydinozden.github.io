import { useCallback, useRef, useState } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { projects } from "./data/content";
import { useGame } from "./game/store";
import { useGameControls } from "./game/useGameControls";
import { cn } from "./lib/utils";
import { Backdrop, CursorGlow, Toaster } from "./components/Ambient";
import { Contact, Footer } from "./components/Contact";
import { GameCanvas } from "./components/GameCanvas";
import { GameOverlay } from "./components/GameOverlay";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Journey } from "./components/Journey";
import { ProjectModal } from "./components/ProjectModal";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";

export default function App() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const modalOpen = useRef(false);
  modalOpen.current = openSlug !== null;
  useGameControls(modalOpen);

  const status = useGame((s) => s.status);
  const zen = useGame((s) => s.zen);
  // Zen: arayüz tamamen gizlenir · Oyun sırasında: içerik hayalet gibi şeffaflaşır
  const veil = zen ? "zen" : status !== "ambient" ? "ghost" : "none";

  const openProject = useCallback((slug: string) => setOpenSlug(slug), []);
  const closeProject = useCallback(() => setOpenSlug(null), []);
  const project = projects.find((p) => p.slug === openSlug) ?? null;

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a
          href="#icerik"
          className="fixed left-4 top-3 z-[70] -translate-y-20 rounded-full bg-zinc-50 px-4 py-2 text-sm font-semibold text-zinc-950 transition focus:translate-y-0"
        >
          İçeriğe geç
        </a>

        <Backdrop />
        <GameCanvas />
        <CursorGlow />
        <Header />
        <GameOverlay />

        <main
          id="icerik"
          inert={veil !== "none"}
          className={cn(
            "relative z-10 transition-opacity duration-500 ease-out",
            veil === "zen" && "pointer-events-none opacity-0",
            veil === "ghost" && "pointer-events-none opacity-[0.07]",
          )}
        >
          <Hero />
          <Projects onOpen={openProject} />
          <Skills />
          <Journey />
          <Contact />
          <Footer />
        </main>

        <ProjectModal project={project} onClose={closeProject} />
        <Toaster />
      </MotionConfig>
    </LazyMotion>
  );
}
