import { useSyncExternalStore } from "react";
import { safeStorage } from "../lib/storage";

/** Sabit: Aydın'ın rekoru. Ziyaretçi bunu geçince kutlama gösterilir. */
export const AYDIN_RECORD = 45;

const BEST_KEY = "aydinozden:neon-gecit:best";

export type GameStatus = "ambient" | "playing" | "over";

export interface RunResult {
  id: number;
  score: number;
  newBest: boolean;
  beatRecord: boolean;
}

export interface GameState {
  /** ambient: arka planda otomatik akış · playing: ziyaretçi oynuyor · over: yandı (kısa an) */
  status: GameStatus;
  score: number;
  best: number;
  paused: boolean;
  /** Zen / Oyun modu: arayüz kartları gizlenir */
  zen: boolean;
  /** Son biten oyunun özeti (bildirim için) */
  lastRun: RunResult | null;
  /** Rekor bu turda geçildiyse turun kimliği (kutlama tetikleyici) */
  recordRunId: number | null;
  runId: number;
}

function readBest(): number {
  const raw = safeStorage.get(BEST_KEY);
  const n = raw ? Number.parseInt(raw, 10) : 0;
  return Number.isFinite(n) && n > 0 ? n : 0;
}

type Listener = () => void;

let state: GameState = {
  status: "ambient",
  score: 0,
  best: readBest(),
  paused: false,
  zen: false,
  lastRun: null,
  recordRunId: null,
  runId: 0,
};

const listeners = new Set<Listener>();
let bestAtRunStart = state.best;

function set(patch: Partial<GameState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

export const gameStore = {
  get: () => state,
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },

  startRun() {
    bestAtRunStart = state.best;
    set({ status: "playing", score: 0, paused: false, runId: state.runId + 1 });
  },

  setScore(score: number) {
    const patch: Partial<GameState> = { score };
    if (score > state.best) {
      patch.best = score;
      safeStorage.set(BEST_KEY, String(score));
    }
    if (score === AYDIN_RECORD + 1) patch.recordRunId = state.runId;
    set(patch);
  },

  /** Tur bitti. quiet=true ise (Esc ile çıkış) bildirim gösterilmez. */
  endRun(quiet = false) {
    const score = state.score;
    const result: RunResult = {
      id: state.runId,
      score,
      newBest: score > bestAtRunStart && score > 0,
      beatRecord: score > AYDIN_RECORD,
    };
    set({
      status: quiet ? "ambient" : "over",
      paused: false,
      lastRun: quiet ? state.lastRun : result,
    });
  },

  setStatus(status: GameStatus) {
    if (state.status !== status) set({ status });
  },

  setPaused(paused: boolean) {
    if (state.paused !== paused) set({ paused });
  },

  setZen(zen: boolean) {
    if (state.zen !== zen) set({ zen });
  },

  dismissLastRun() {
    if (state.lastRun) set({ lastRun: null });
  },
};

/** Seçici tabanlı abonelik: yalnızca seçilen değer değişince yeniden çizer. */
export function useGame<T>(selector: (s: GameState) => T): T {
  return useSyncExternalStore(
    gameStore.subscribe,
    () => selector(state),
    () => selector(state),
  );
}
