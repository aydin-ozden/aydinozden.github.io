import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Award, Calendar, CheckCircle2, Lightbulb, Target, Users, X } from "lucide-react";
import type { Project } from "../data/content";
import { cn, hexToChannels } from "../lib/utils";
import { GithubIcon } from "./icons";
import { Chip, EASE, buttonClass } from "./ui";

export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {project && <ModalBody key={project.slug} project={project} onClose={onClose} />}
    </AnimatePresence>
  );
}

function ModalBody({ project, onClose }: { project: Project; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Odak yönetimi, Esc ile kapatma, arka plan kaydırma kilidi
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    // İçerik alanına odaklan: Space/ok tuşları pencereyi kaydırır, kapatmaz
    scrollRef.current?.focus({ preventScroll: true });
    document.documentElement.classList.add("modal-open");

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      document.documentElement.classList.remove("modal-open");
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  const glow = { "--glow": hexToChannels(project.accent) } as CSSProperties;

  return (
    <div data-ui className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <m.div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
        aria-hidden="true"
      />
      <m.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        style={glow}
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="relative flex max-h-[92svh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-ink-3/95 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] sm:rounded-3xl"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-48 opacity-60"
          style={{ background: `radial-gradient(600px circle at 20% 0%, rgb(var(--glow) / 0.22), transparent 60%)` }}
          aria-hidden="true"
        />

        <div ref={scrollRef} tabIndex={-1} className="relative overflow-y-auto overscroll-contain outline-none">
          {/* Başlık */}
          <div className="flex items-start gap-4 p-6 pb-0 sm:p-8 sm:pb-0">
            {project.logo && <img src={project.logo} alt="" className="size-14 shrink-0 rounded-2xl ring-1 ring-white/10" />}
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: project.accent }}>
                {project.category}
              </p>
              <h2 id="modal-title" className="mt-1 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
                {project.title}
              </h2>
              <p className="mt-1 text-zinc-400">{project.subtitle}</p>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Kapat"
              className="-mr-2 -mt-1 rounded-full p-2 text-zinc-400 transition hover:bg-white/5 hover:text-zinc-100"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2 px-6 pt-5 sm:px-8">
            <Meta icon={Calendar}>{project.date}</Meta>
            {project.role && <Meta icon={Users}>{project.role}</Meta>}
            {project.team && <Meta icon={Users}>{project.team}</Meta>}
            {project.award && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-lime-300/25 bg-lime-300/10 px-3 py-1.5 text-xs font-medium text-lime-200">
                <Award className="size-3.5" /> {project.award.label}
                {project.award.detail && <span className="text-lime-200/60">· {project.award.detail}</span>}
              </span>
            )}
          </div>

          {/* Galeri */}
          {project.images && project.images.length > 0 && (
            <div className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-2 sm:px-8">
              {project.images.map((img) => (
                <figure
                  key={img.src}
                  className={cn(
                    "shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-black/30",
                    img.kind === "phone" && "w-[150px] sm:w-[170px]",
                    img.kind === "desktop" && "w-[270px] sm:w-[340px]",
                    img.kind === "wide" && "w-[300px] sm:w-[480px]",
                  )}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      "block w-full object-cover object-top",
                      img.kind === "phone" && "aspect-[492/1100]",
                      img.kind === "desktop" && "aspect-[4/5]",
                      img.kind === "wide" && "aspect-video",
                    )}
                  />
                </figure>
              ))}
            </div>
          )}

          {/* Problem ve yaklaşım */}
          <div className="grid gap-4 px-6 pt-6 sm:grid-cols-2 sm:px-8">
            <Block icon={Target} title="Problem">
              {project.problem}
            </Block>
            <Block icon={Lightbulb} title="Yaklaşım & Çözüm">
              {project.approach}
            </Block>
          </div>

          <div className="px-6 pt-6 sm:px-8">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">Öne çıkanlar</h3>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-zinc-300">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0" style={{ color: project.accent }} />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="px-6 pt-6 sm:px-8">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">Teknolojiler</h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <Chip key={s} className="px-2.5 py-1.5 text-xs">
                  {s}
                </Chip>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 p-6 sm:p-8">
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noopener noreferrer" className={buttonClass("primary")}>
                <GithubIcon size={16} /> Kaynak kodu GitHub'da
              </a>
            )}
            <button type="button" onClick={onClose} className={buttonClass("ghost")}>
              Kapat
            </button>
          </div>
        </div>
      </m.div>
    </div>
  );
}

function Meta({ icon: Icon, children }: { icon: typeof Calendar; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-300">
      <Icon className="size-3.5 text-zinc-500" /> {children}
    </span>
  );
}

function Block({ icon: Icon, title, children }: { icon: typeof Target; title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
      <h3 className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
        <Icon className="size-4 text-zinc-400" /> {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-pretty text-zinc-400">{children}</p>
    </div>
  );
}
