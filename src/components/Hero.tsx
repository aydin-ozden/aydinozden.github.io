import type { PointerEvent } from "react";
import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Check, Copy, Gamepad2, GraduationCap, Mail, MapPin, Sparkles } from "lucide-react";
import { heroStats, marquee, profile } from "../data/content";
import { AYDIN_RECORD } from "../game/store";
import { game } from "../game/controller";
import { useCopy, useIsTouch } from "../lib/hooks";
import { cn } from "../lib/utils";
import { BrandIcon, GithubIcon, LinkedinIcon } from "./icons";
import { EASE, IconButton, buttonClass } from "./ui";

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export function Hero() {
  const { copied, copy } = useCopy("E-posta adresi kopyalandı");

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-center pb-10 pt-28 sm:pt-32">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <m.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } } }}>
          <m.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2 pr-3.5 text-xs text-zinc-300">
              <span className="relative flex size-2">
                <span className="animate-pulse-ring absolute inset-0 rounded-full bg-emerald-400" />
                <span className="relative size-2 rounded-full bg-emerald-400" />
              </span>
              {profile.university} · Bilgisayar Mühendisliği
            </span>
          </m.div>

          <m.h1
            variants={item}
            className="mt-6 text-[clamp(3rem,9vw,6.25rem)] font-bold leading-[0.95] tracking-[-0.04em] text-zinc-50"
          >
            <span className="text-shine">{profile.name}</span>
          </m.h1>

          <m.p variants={item} className="mt-5 text-lg font-medium text-zinc-200 sm:text-xl">
            Bilgisayar Mühendisliği Öğrencisi <span className="text-zinc-600">&amp;</span>{" "}
            <span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">Yazılım Geliştirici</span>
          </m.p>

          <m.p variants={item} className="mt-5 max-w-xl text-[15px] leading-relaxed text-pretty text-zinc-400 sm:text-base">
            {profile.summary}
          </m.p>

          <m.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projeler" className={buttonClass("primary")}>
              Projeleri keşfet
              <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
            </a>
            <button type="button" onClick={() => copy(profile.email)} className={buttonClass("ghost")}>
              {copied ? <Check className="size-4 text-emerald-300" /> : <Copy className="size-4" />}
              {copied ? "Kopyalandı" : "E-postayı kopyala"}
            </button>
          </m.div>

          <m.div variants={item} className="mt-6 flex items-center gap-2">
            <IconButton href={profile.github} label="GitHub">
              <GithubIcon size={17} />
            </IconButton>
            <IconButton href={profile.linkedin} label="LinkedIn">
              <LinkedinIcon size={17} />
            </IconButton>
            <IconButton href={`mailto:${profile.email}`} label="E-posta gönder">
              <Mail className="size-[17px]" />
            </IconButton>
          </m.div>

          <m.div variants={item} className="mt-10">
            <GameHint />
          </m.div>
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.35, ease: EASE }}
        >
          <ProfileCard />
        </m.div>
      </div>

      <div className="mt-16 sm:mt-20">
        <TechMarquee />
      </div>

      <a
        href="#projeler"
        aria-label="Projelere in"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-zinc-600 transition hover:text-zinc-300 lg:block"
      >
        <ArrowDown className="size-5 animate-float" />
      </a>
    </section>
  );
}

function GameHint() {
  const touch = useIsTouch();
  return (
    <button
      type="button"
      onClick={(e) => {
        e.currentTarget.blur();
        game.press();
      }}
      className="glass group/hint flex items-center gap-3.5 rounded-2xl py-3 pl-3 pr-5 text-left transition hover:border-violet-400/30"
    >
      <span className="relative flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/25 to-cyan-500/15 text-violet-200 ring-1 ring-white/10">
        <Gamepad2 className="size-5 transition-transform group-hover/hint:-rotate-12" />
      </span>
      <span className="text-sm">
        <span className="block font-medium text-zinc-100">Arka planda gizli bir oyun var.</span>
        <span className="mt-0.5 block text-zinc-400">
          {touch ? (
            <>Oynamak için buraya ya da üstteki ▶ butonuna dokun</>
          ) : (
            <>
              Oynamak için <kbd className="kbd mx-0.5">Space</kbd>'e bas
            </>
          )}
          <span className="text-zinc-600"> · </span>
          Rekorum <span className="font-mono font-semibold text-amber-300">{AYDIN_RECORD}</span>
        </span>
      </span>
    </button>
  );
}

function ProfileCard() {
  const reduce = useReducedMotion();
  const touch = useIsTouch();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 160, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 160, damping: 18 });
  const tilt = !reduce && !touch;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
    if (!tilt) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <div className="[perspective:1200px]">
      <m.div
        onPointerMove={onMove}
        onPointerLeave={() => {
          mx.set(0);
          my.set(0);
        }}
        style={tilt ? { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" } : undefined}
        className="glass spotlight relative mx-auto max-w-md overflow-hidden rounded-[1.75rem] p-6 sm:p-7"
      >
        <div className="relative z-[1]">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute -inset-1 rounded-[1.1rem] bg-gradient-to-br from-violet-500 via-fuchsia-400 to-cyan-400 opacity-60 blur-md" aria-hidden="true" />
              <img
                src={profile.avatar}
                alt="Aydın Özden"
                width={80}
                height={80}
                className="relative size-20 rounded-2xl object-cover ring-1 ring-white/20"
              />
            </div>
            <div className="min-w-0">
              <p className="text-lg font-semibold tracking-tight text-zinc-50">{profile.name}</p>
              <p className="font-mono text-xs text-zinc-500">github.com/aydin-ozden</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {["AI", "Android", "IoT"].map((t) => (
                  <span key={t} className="rounded-md bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <ul className="mt-6 space-y-2.5 text-sm text-zinc-300">
            <li className="flex items-center gap-2.5">
              <GraduationCap className="size-4 shrink-0 text-violet-300" />
              {profile.university} — Bilgisayar Müh. (İng.)
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin className="size-4 shrink-0 text-cyan-300" />
              {profile.location}
            </li>
            <li className="flex items-center gap-2.5">
              <Sparkles className="size-4 shrink-0 text-amber-300" />
              Kurucu ortak · TEKNOFEST takım kaptanı
            </li>
          </ul>

          <div className="mt-6 grid grid-cols-3 gap-2">
            {heroStats.map((s) => (
              <div key={s.value} className="rounded-2xl border border-white/[0.07] bg-black/20 p-3">
                <p className="text-xl font-semibold tracking-tight text-zinc-50">{s.value}</p>
                <p className="mt-1 text-[11px] leading-snug text-zinc-500">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-white/[0.07] bg-black/40 p-4 font-mono text-[12px] leading-relaxed">
            <p>
              <span className="text-emerald-400">➜</span> <span className="text-cyan-300">~</span>{" "}
              <span className="text-zinc-300">whoami</span>
            </p>
            <p className="text-zinc-400">builder · team captain · co-founder</p>
            <p className="mt-1.5">
              <span className="text-emerald-400">➜</span> <span className="text-cyan-300">~</span>{" "}
              <span className="text-zinc-300">cat focus.txt</span>
            </p>
            <p className="text-zinc-400">
              yapay zeka · mobil · iot<span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-violet-300" />
            </p>
          </div>
        </div>
      </m.div>
    </div>
  );
}

function TechMarquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="fade-x group/mq overflow-hidden py-2" aria-label="Kullandığım teknolojiler">
      <div className="flex w-max animate-marquee gap-3 group-hover/mq:[animation-play-state:paused]">
        {items.map((s, i) => (
          <span
            key={`${s.name}-${i}`}
            aria-hidden={i >= marquee.length || undefined}
            className={cn(
              "flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.025] px-4 py-2 text-sm text-zinc-400",
            )}
          >
            {s.icon && <BrandIcon icon={s.icon} size={15} className="opacity-80" />}
            {s.name}
          </span>
        ))}
      </div>
    </div>
  );
}
