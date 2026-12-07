import { useEffect, useRef } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Check, Info, Sparkles, Trophy } from "lucide-react";
import { useToasts, type ToastIcon } from "../lib/toast";

/** Sabit arka plan: derin ton, yumuşak renk ışımaları ve ince ızgara */
export function Backdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute -top-[30%] left-1/2 h-[70vh] w-[90vw] -translate-x-1/2 rounded-full bg-violet-600/[0.13] blur-[120px]" />
      <div className="absolute -bottom-[25%] -right-[10%] h-[60vh] w-[60vw] rounded-full bg-cyan-500/[0.08] blur-[120px]" />
      <div className="grid-bg absolute inset-0" />
    </div>
  );
}

/** Fare imlecini takip eden yumuşak ışık (yalnızca fareli cihazlarda) */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0;
    let x = -1000;
    let y = -1000;
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          el.style.setProperty("--cx", `${x}px`);
          el.style.setProperty("--cy", `${y}px`);
          el.style.opacity = "1";
        });
      }
    };
    const onLeave = () => (el.style.opacity = "0");
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] opacity-0 transition-opacity duration-500"
      style={{
        background:
          "radial-gradient(620px circle at var(--cx, -999px) var(--cy, -999px), rgba(139, 92, 246, 0.09), rgba(34, 211, 238, 0.04) 35%, transparent 65%)",
      }}
    />
  );
}

const ICONS: Record<ToastIcon, typeof Check> = { check: Check, trophy: Trophy, sparkles: Sparkles, info: Info };

export function Toaster() {
  const toasts = useToasts();
  return (
    <div data-ui className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex flex-col items-center gap-2 px-4" aria-live="polite">
      <AnimatePresence initial={false}>
        {toasts.map((t) => {
          const Icon = ICONS[t.icon ?? "check"];
          return (
            <m.div
              key={t.id}
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 420, damping: 30 }}
              className="glass pointer-events-auto flex items-center gap-2.5 rounded-full py-2.5 pl-3 pr-4 text-sm text-zinc-100"
            >
              <span className="flex size-6 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                <Icon className="size-3.5" />
              </span>
              {t.message}
            </m.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
