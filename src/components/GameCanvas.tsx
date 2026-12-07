import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { GameEngine } from "../game/engine";
import { attachEngine } from "../game/controller";
import { useGame } from "../game/store";
import { cn } from "../lib/utils";

/**
 * Tüm sayfanın arkasındaki sabit oyun katmanı. Görsel olarak dekoratiftir
 * (aria-hidden); etkileşim klavye/dokunma kontrolleriyle window üzerinden gelir.
 */
export function GameCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<GameEngine | null>(null);
  const status = useGame((s) => s.status);
  const zen = useGame((s) => s.zen);
  const reduce = !!useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const engine = new GameEngine(canvas);
    engineRef.current = engine;
    attachEngine(engine);
    engine.start();
    const ro = new ResizeObserver(() => engine.resize());
    ro.observe(canvas);
    return () => {
      ro.disconnect();
      engine.destroy();
      attachEngine(null);
      engineRef.current = null;
    };
  }, []);

  // "Hareketi azalt" tercihi: oynanmadığında arka plan durağan bir kare olarak kalır
  useEffect(() => {
    engineRef.current?.setReducedMotion(reduce);
  }, [reduce]);

  const active = status !== "ambient" || zen;

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed left-0 top-0 z-0 h-lvh w-full transition-opacity duration-700 ease-out",
        active ? "opacity-100" : "opacity-[0.45]",
      )}
    />
  );
}
