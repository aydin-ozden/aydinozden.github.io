import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Crown, Pause, RotateCcw, Sparkles, Trophy, X } from "lucide-react";
import { AYDIN_RECORD, gameStore, useGame } from "../game/store";
import { game } from "../game/controller";
import { useIsTouch } from "../lib/hooks";
import { cn } from "../lib/utils";
import { EASE } from "./ui";

/** Oyunla ilgili tüm bildirimler: başlangıç ipucu, duraklatma, oyun sonu, rekor kutlaması */
export function GameOverlay() {
  const status = useGame((s) => s.status);
  const paused = useGame((s) => s.paused);
  const zen = useGame((s) => s.zen);
  const runId = useGame((s) => s.runId);
  const recordRunId = useGame((s) => s.recordRunId);
  const lastRun = useGame((s) => s.lastRun);
  const touch = useIsTouch();
  const playing = status === "playing";

  // Her yeni turun başında kısa kontrol ipucu
  const [hint, setHint] = useState(false);
  useEffect(() => {
    if (!playing) {
      setHint(false);
      return;
    }
    setHint(true);
    const t = window.setTimeout(() => setHint(false), 2600);
    return () => window.clearTimeout(t);
  }, [playing, runId]);

  // Aydın'ın rekoru geçildiğinde kutlama
  const [celebrate, setCelebrate] = useState(false);
  useEffect(() => {
    if (recordRunId === null || recordRunId !== gameStore.get().runId) return;
    setCelebrate(true);
    const t = window.setTimeout(() => setCelebrate(false), 4200);
    return () => window.clearTimeout(t);
  }, [recordRunId]);

  // Oyun sonu kartı: Zen modunda değilse birkaç saniye sonra kendiliğinden kapanır
  useEffect(() => {
    if (!lastRun || zen) return;
    const t = window.setTimeout(() => gameStore.dismissLastRun(), 7000);
    return () => window.clearTimeout(t);
  }, [lastRun, zen]);

  const showOver = !!lastRun && !playing;
  const showZenIdle = zen && !playing && !lastRun;

  return (
    <div data-ui className="pointer-events-none fixed inset-0 z-30" aria-live="polite">
      <AnimatePresence>
        {hint && !paused && (
          <m.div
            key="hint"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="absolute inset-x-0 bottom-8 flex justify-center px-4"
          >
            <div className="glass flex items-center gap-3 rounded-full px-4 py-2.5 text-sm text-zinc-300">
              {touch ? (
                <span>Zıplamak için ekrana dokun</span>
              ) : (
                <>
                  <span className="flex items-center gap-1.5">
                    <kbd className="kbd">Space</kbd> zıpla
                  </span>
                  <span className="h-4 w-px bg-white/10" />
                  <span className="flex items-center gap-1.5">
                    <kbd className="kbd">Esc</kbd> çık
                  </span>
                </>
              )}
            </div>
          </m.div>
        )}

        {playing && paused && (
          <m.div
            key="paused"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="absolute inset-0 flex items-center justify-center px-4"
          >
            <div className="glass flex items-center gap-3 rounded-2xl px-5 py-4 text-zinc-200">
              <Pause className="size-5 text-violet-300" />
              <div>
                <p className="font-semibold">Duraklatıldı</p>
                <p className="text-sm text-zinc-400">
                  Devam etmek için {touch ? "ekrana dokun" : <><kbd className="kbd">Space</kbd> tuşuna bas</>}
                </p>
              </div>
            </div>
          </m.div>
        )}

        {showZenIdle && (
          <m.div
            key="zen"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center px-4"
          >
            <div className="text-center">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-violet-300/80">Zen modu</p>
              <p className="mt-3 text-2xl font-semibold text-zinc-100 sm:text-3xl">Neon Geçit</p>
              <p className="mt-2 text-sm text-zinc-400">
                {touch ? (
                  "Başlamak için ekrana dokun"
                ) : (
                  <>
                    Başlamak için <kbd className="kbd">Space</kbd> · Arayüze dönmek için <kbd className="kbd">Z</kbd>
                  </>
                )}
              </p>
            </div>
          </m.div>
        )}

        {showOver && lastRun && (
          <m.div
            key={`over-${lastRun.id}`}
            role="status"
            initial={{ opacity: 0, y: -14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.45, ease: EASE }}
            className={cn(
              "pointer-events-auto absolute left-1/2 w-[min(92vw,390px)] -translate-x-1/2",
              zen ? "top-1/2 -translate-y-1/2" : "top-20",
            )}
          >
            <div className="glass rounded-2xl p-4 sm:p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">Oyun bitti</p>
                  <p className="mt-1 text-4xl font-semibold tabular-nums text-zinc-50">
                    {lastRun.score}
                    <span className="ml-2 text-base font-normal text-zinc-400">puan</span>
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Bildirimi kapat"
                  onClick={() => gameStore.dismissLastRun()}
                  className="rounded-full p-1.5 text-zinc-500 transition hover:bg-white/5 hover:text-zinc-200"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                {lastRun.beatRecord && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-1 text-xs font-medium text-amber-200">
                    <Crown className="size-3.5" /> Aydın'ın rekoru geçildi
                  </span>
                )}
                {lastRun.newBest && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-2.5 py-1 text-xs font-medium text-emerald-200">
                    <Sparkles className="size-3.5" /> Yeni kişisel rekor
                  </span>
                )}
                {!lastRun.beatRecord && (
                  <span className="text-xs text-zinc-400">
                    Aydın'ın rekorunu geçmek için{" "}
                    <span className="font-mono text-zinc-200">{AYDIN_RECORD + 1 - lastRun.score}</span> kapı daha.
                  </span>
                )}
              </div>

              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.currentTarget.blur();
                    game.press();
                  }}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-zinc-50 text-sm font-semibold text-zinc-950 transition hover:bg-white"
                >
                  <RotateCcw className="size-4" /> Tekrar oyna
                  {!touch && <kbd className="kbd border-black/20 bg-black/5 text-zinc-700">Space</kbd>}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    gameStore.dismissLastRun();
                    game.setZen(false);
                  }}
                  className="inline-flex h-10 items-center justify-center rounded-full border border-white/10 px-4 text-sm font-medium text-zinc-300 transition hover:border-white/20 hover:text-white"
                >
                  Siteye dön
                </button>
              </div>
            </div>
          </m.div>
        )}

        {celebrate && (
          <m.div
            key="record"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="absolute inset-x-0 top-24 flex justify-center px-4"
          >
            <div className="relative rounded-2xl bg-gradient-to-r from-amber-300 via-fuchsia-400 to-cyan-300 p-px shadow-[0_0_60px_-10px_rgba(251,191,36,0.6)]">
              <div className="flex items-center gap-3 rounded-2xl bg-ink/90 px-5 py-3.5">
                <Trophy className="size-6 text-amber-300" />
                <div>
                  <p className="font-semibold text-zinc-50">Aydın'ın rekorunu geçtin!</p>
                  <p className="text-sm text-zinc-400">45'i geride bıraktın. Bakalım nereye kadar gideceksin.</p>
                </div>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
