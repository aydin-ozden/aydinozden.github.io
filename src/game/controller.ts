import type { GameEngine } from "./engine";
import { gameStore } from "./store";

/** Motor örneğine React dışından (klavye, butonlar) erişim için ince bir katman. */
let engine: GameEngine | null = null;

export function attachEngine(e: GameEngine | null) {
  engine = e;
  // Yalnızca geliştirme ortamında: konsoldan test/hata ayıklama için
  if (import.meta.env.DEV) (window as unknown as { __neon?: GameEngine | null }).__neon = e;
}

export const game = {
  /** Oynamıyorsa başlatır, oynuyorsa zıplatır */
  press: () => engine?.press(),
  quit: () => engine?.quit(),
  pause: () => engine?.pause(),
  toggleZen: () => gameStore.setZen(!gameStore.get().zen),
  setZen: (z: boolean) => gameStore.setZen(z),
};
