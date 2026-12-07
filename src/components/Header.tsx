import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import { m } from "framer-motion";
import { Crown, Eye, EyeOff, LogOut, Play } from "lucide-react";
import { AYDIN_RECORD, useGame } from "../game/store";
import { game } from "../game/controller";
import { useActiveSection } from "../lib/hooks";
import { cn } from "../lib/utils";

const NAV = [
  { id: "projeler", label: "Projeler" },
  { id: "yetenekler", label: "Yetenekler" },
  { id: "yolculuk", label: "Yolculuk" },
  { id: "iletisim", label: "İletişim" },
];

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative flex size-9 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] font-mono text-[13px] font-bold tracking-tight text-zinc-50",
        className,
      )}
    >
      <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-violet-500/30 via-transparent to-cyan-400/25 opacity-70" aria-hidden="true" />
      <span className="relative">AÖ</span>
    </span>
  );
}

export function Header() {
  const status = useGame((s) => s.status);
  const zen = useGame((s) => s.zen);
  const playing = status === "playing";
  const focusMode = playing || zen;
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(NAV.map((n) => n.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onPlay = (e: MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.blur(); // Space'in bu butonu tekrar tetiklemesini önler
    if (playing) game.quit();
    else game.press();
  };

  return (
    <header
      data-ui
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color] duration-300",
        scrolled || focusMode
          ? "border-white/[0.07] bg-ink/70 backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-3 sm:gap-3 sm:px-6">
        <a href="#top" className="flex shrink-0 items-center gap-2.5 rounded-xl" aria-label="Aydın Özden — başa dön">
          <Logo />
          <span className="hidden text-[15px] font-semibold tracking-tight text-zinc-100 xl:inline">Aydın Özden</span>
        </a>

        <nav
          aria-label="Bölümler"
          className={cn(
            "ml-2 hidden items-center gap-0.5 transition-opacity duration-300 lg:flex",
            focusMode && "pointer-events-none opacity-0",
          )}
        >
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={cn(
                "relative rounded-full px-3.5 py-2 text-sm transition-colors",
                active === n.id ? "text-zinc-50" : "text-zinc-400 hover:text-zinc-100",
              )}
            >
              {active === n.id && (
                <m.span
                  className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.06]"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                />
              )}
              {n.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex min-w-0 items-center gap-1.5 sm:gap-2">
          <Hud />
          <button
            type="button"
            onClick={(e) => {
              e.currentTarget.blur();
              game.toggleZen();
            }}
            aria-pressed={zen}
            aria-label={zen ? "Arayüzü göster (Z)" : "Zen modu: arayüzü gizle (Z)"}
            title={zen ? "Arayüzü göster (Z)" : "Zen / Oyun modu (Z)"}
            className={cn(
              "inline-flex size-9 shrink-0 items-center justify-center rounded-full border transition sm:size-10",
              zen
                ? "border-violet-400/50 bg-violet-500/15 text-violet-200"
                : "border-white/10 bg-white/[0.04] text-zinc-400 hover:border-white/20 hover:text-zinc-100",
            )}
          >
            {zen ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
          </button>
          <button
            type="button"
            onClick={onPlay}
            className={cn(
              "inline-flex h-9 shrink-0 items-center gap-2 rounded-full pl-3 pr-3 text-sm font-semibold transition sm:h-10 sm:pl-4 sm:pr-2",
              playing
                ? "border border-white/15 bg-white/[0.06] text-zinc-100 hover:bg-white/[0.1]"
                : "bg-gradient-to-r from-violet-500 to-cyan-500 text-white shadow-[0_6px_24px_-6px_rgba(139,92,246,0.8)] hover:brightness-110",
            )}
            aria-label={playing ? "Oyundan çık (Esc)" : "Oyna (Space)"}
          >
            {playing ? <LogOut className="size-4" /> : <Play className="size-4 fill-current" />}
            <span className="hidden sm:inline">{playing ? "Çık" : "Oyna"}</span>
            <kbd className="kbd hidden border-white/25 bg-black/20 md:inline-flex">{playing ? "Esc" : "Space"}</kbd>
          </button>
        </div>
      </div>
    </header>
  );
}

function Hud() {
  const score = useGame((s) => s.score);
  const best = useGame((s) => s.best);
  const status = useGame((s) => s.status);
  const playing = status === "playing";
  const beating = playing && score > 0 && score >= best;

  return (
    <div
      role="group"
      aria-label="Oyun skorları"
      className={cn(
        "flex min-w-0 items-center rounded-full border bg-white/[0.03] py-1 font-mono transition-[border-color,box-shadow] duration-300",
        playing ? "border-violet-400/40 shadow-[0_0_28px_-8px_rgba(139,92,246,0.85)]" : "border-white/10",
      )}
    >
      <HudStat label="Skor" value={score} accent={playing} />
      <Sep />
      <HudStat label={<>En iyi</>} value={best} accent={beating} accentClass="text-emerald-300" />
      <Sep />
      <HudStat
        label={
          <>
            <span className="hidden md:inline">Aydın'ın Rekoru</span>
            <span className="md:hidden">Rekor</span>
          </>
        }
        icon={<Crown className="size-3 text-amber-300" aria-hidden="true" />}
        value={AYDIN_RECORD}
        accent={score > AYDIN_RECORD}
        accentClass="text-amber-300 line-through decoration-amber-300/60"
      />
    </div>
  );
}

function Sep() {
  return <span className="h-4 w-px shrink-0 bg-white/10" aria-hidden="true" />;
}

function HudStat({
  label,
  value,
  icon,
  accent,
  accentClass = "text-violet-200",
}: {
  label: ReactNode;
  value: number;
  icon?: ReactNode;
  accent?: boolean;
  accentClass?: string;
}) {
  return (
    <div className="flex items-center gap-1 px-2 sm:gap-1.5 sm:px-2.5">
      {icon}
      <span className="text-[9px] uppercase tracking-wider whitespace-nowrap text-zinc-500 sm:text-[10px]">{label}</span>
      <m.span
        key={value}
        initial={{ scale: 1.45, opacity: 0.6 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 520, damping: 22 }}
        className={cn("inline-block min-w-[1.1ch] text-center text-[13px] font-semibold tabular-nums", accent ? accentClass : "text-zinc-100")}
      >
        {value}
      </m.span>
    </div>
  );
}
