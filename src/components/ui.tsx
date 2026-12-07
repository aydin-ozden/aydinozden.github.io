import type { CSSProperties, ReactNode } from "react";
import { m } from "framer-motion";
import { cn } from "../lib/utils";

export const EASE = [0.16, 1, 0.3, 1] as const;

/** Görünüme girince yumuşakça beliren kapsayıcı */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 22,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </m.div>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("relative scroll-mt-20 py-20 sm:py-28", className)} aria-labelledby={`${id}-title`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-violet-300/80">
            <span className="h-px w-6 bg-gradient-to-r from-violet-400 to-cyan-400" aria-hidden="true" />
            {eyebrow}
          </p>
          <h2
            id={`${id}-title`}
            className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-balance text-zinc-50 sm:text-4xl md:text-5xl"
          >
            {title}
          </h2>
          {description && <p className="mt-4 max-w-2xl text-base leading-relaxed text-pretty text-zinc-400">{description}</p>}
        </Reveal>
        <div className="mt-12 sm:mt-14">{children}</div>
      </div>
    </section>
  );
}

/** Proje etiketleri ve teknik rozetler (JetBrains Mono) */
export function Chip({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <span
      style={style}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-1 font-mono text-[11px] leading-none text-zinc-300",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(buttonClass(variant), className)}
    >
      {children}
    </a>
  );
}

export function buttonClass(variant: "primary" | "ghost" = "primary") {
  return cn(
    "group/btn relative inline-flex h-11 items-center justify-center gap-2 overflow-hidden rounded-full px-5 text-sm font-semibold transition-all duration-300 select-none",
    variant === "primary"
      ? "bg-zinc-50 text-zinc-950 shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_8px_30px_-8px_rgba(167,139,250,0.55)] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.2),0_10px_40px_-6px_rgba(167,139,250,0.75)] hover:bg-white active:scale-[0.98]"
      : "border border-white/10 bg-white/[0.04] text-zinc-200 hover:border-white/20 hover:bg-white/[0.08] active:scale-[0.98]",
  );
}

export function IconButton({
  href,
  label,
  children,
  onClick,
}: {
  href?: string;
  label: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  const cls =
    "inline-flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 transition hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08] hover:text-white";
  if (href) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        aria-label={label}
        title={label}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <button type="button" aria-label={label} title={label} className={cls} onClick={onClick}>
      {children}
    </button>
  );
}

/** Telefon çerçevesi içinde ekran görüntüsü */
export function PhoneFrame({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div
      className={cn(
        "relative shrink-0 rounded-[1.55rem] border border-white/15 bg-zinc-950 p-[5px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.85)]",
        className,
      )}
    >
      <span className="absolute left-1/2 top-[9px] z-10 h-[5px] w-9 -translate-x-1/2 rounded-full bg-zinc-800" aria-hidden="true" />
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="block aspect-[492/1100] w-full rounded-[1.25rem] object-cover object-top"
      />
    </div>
  );
}

/** Tarayıcı penceresi çerçevesi */
export function BrowserFrame({
  src,
  alt,
  url,
  className,
}: {
  src: string;
  alt: string;
  url: string;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-2xl shadow-black/60", className)}>
      <div className="flex h-8 items-center gap-1.5 border-b border-white/10 bg-zinc-900/95 px-3" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-red-400/70" />
        <span className="size-2.5 rounded-full bg-amber-300/70" />
        <span className="size-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-2 h-5 flex-1 truncate rounded-md bg-white/5 px-2 font-mono text-[10px] leading-5 text-zinc-500">{url}</span>
      </div>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="block h-[calc(100%-2rem)] w-full object-cover object-top"
      />
    </div>
  );
}
