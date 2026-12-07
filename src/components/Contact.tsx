import { ArrowUp, ArrowUpRight, Check, Copy, Gamepad2, Mail, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import { profile } from "../data/content";
import { game } from "../game/controller";
import { useCopy } from "../lib/hooks";
import { trackPointer } from "../lib/utils";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Logo } from "./Header";
import { Reveal, Section, buttonClass } from "./ui";

export function Contact() {
  const { copied, copy } = useCopy("E-posta adresi kopyalandı");

  return (
    <Section
      id="iletisim"
      eyebrow="İletişim"
      title={
        <>
          Bir fikrin mi var? <span className="text-zinc-500">Birlikte üretelim.</span>
        </>
      }
      description="Proje iş birliği, yarışma takımı ya da sadece bir sohbet için yazabilirsin."
    >
      <Reveal>
        <div onPointerMove={trackPointer} className="glass spotlight overflow-hidden rounded-[2rem] p-6 sm:p-10">
          <div
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-violet-500/20 blur-[90px]"
            aria-hidden="true"
          />
          <div className="relative z-[1] grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-center">
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">E-posta</p>
              <button
                type="button"
                onClick={() => copy(profile.email)}
                className="group/mail mt-3 flex max-w-full items-center gap-3 text-left"
                aria-label={`E-posta adresini kopyala: ${profile.email}`}
              >
                <span className="min-w-0 text-[clamp(1.15rem,3.1vw,2.1rem)] font-semibold leading-tight tracking-tight break-all text-zinc-50 underline decoration-white/15 decoration-2 underline-offset-[10px] transition group-hover/mail:decoration-violet-400/70">
                  {profile.email}
                </span>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 transition group-hover/mail:border-violet-400/40 group-hover/mail:text-white">
                  {copied ? <Check className="size-4 text-emerald-300" /> : <Copy className="size-4" />}
                </span>
              </button>
              <p className="mt-3 text-sm text-zinc-500">Tek tıkla panoya kopyalanır.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={`mailto:${profile.email}`} className={buttonClass("primary")}>
                  <Mail className="size-4" /> E-posta gönder
                </a>
                <button type="button" onClick={() => copy(profile.email)} className={buttonClass("ghost")}>
                  {copied ? <Check className="size-4 text-emerald-300" /> : <Copy className="size-4" />}
                  {copied ? "Kopyalandı" : "Adresi kopyala"}
                </button>
              </div>
            </div>

            <div className="grid gap-3">
              <SocialRow href={profile.github} icon={<GithubIcon size={18} />} title="GitHub" detail="github.com/aydin-ozden" />
              <SocialRow href={profile.linkedin} icon={<LinkedinIcon size={18} />} title="LinkedIn" detail="linkedin.com/in/aydinozden" />
              <div className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-black/20 p-4">
                <span className="flex size-10 items-center justify-center rounded-xl bg-white/[0.05] text-zinc-300">
                  <MapPin className="size-[18px]" />
                </span>
                <div>
                  <p className="text-sm font-medium text-zinc-100">Konum</p>
                  <p className="font-mono text-xs text-zinc-500">{profile.location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

function SocialRow({ href, icon, title, detail }: { href: string; icon: ReactNode; title: string; detail: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group/row flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-black/20 p-4 transition hover:border-white/20 hover:bg-white/[0.04]"
    >
      <span className="flex size-10 items-center justify-center rounded-xl bg-white/[0.05] text-zinc-200">{icon}</span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-zinc-100">{title}</p>
        <p className="truncate font-mono text-xs text-zinc-500">{detail}</p>
      </div>
      <ArrowUpRight className="size-4 text-zinc-500 transition group-hover/row:-translate-y-0.5 group-hover/row:translate-x-0.5 group-hover/row:text-zinc-100" />
    </a>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3">
          <Logo />
          <div>
            <p className="text-sm font-medium text-zinc-200">© {new Date().getFullYear()} {profile.name}</p>
            <p className="text-xs text-zinc-500">React, Vite, Tailwind CSS ve Framer Motion ile geliştirildi.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.currentTarget.blur();
              game.press();
            }}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 text-sm text-zinc-300 transition hover:border-violet-400/40 hover:text-white"
          >
            <Gamepad2 className="size-4 text-violet-300" /> Bir el oyna
          </button>
          <a
            href="#top"
            aria-label="Başa dön"
            className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-white/25 hover:text-white"
          >
            <ArrowUp className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
