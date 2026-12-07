import { useRef } from "react";
import { m, useScroll, useSpring } from "framer-motion";
import { Briefcase, Flag, GraduationCap, HandHeart, Languages, Rocket, Sparkles } from "lucide-react";
import { community, interests, journey, languages, type JourneyKind } from "../data/content";
import { trackPointer } from "../lib/utils";
import { Reveal, Section } from "./ui";

const KIND: Record<JourneyKind, { color: string; icon: typeof Flag }> = {
  Eğitim: { color: "#a78bfa", icon: GraduationCap },
  Deneyim: { color: "#38bdf8", icon: Briefcase },
  Gönüllülük: { color: "#34d399", icon: HandHeart },
  Yarışma: { color: "#f472b6", icon: Flag },
  Girişimcilik: { color: "#fbbf24", icon: Rocket },
};

export function Journey() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });

  return (
    <Section
      id="yolculuk"
      eyebrow="Eğitim · Deneyim · Topluluk"
      title={
        <>
          Yolculuğum <span className="text-zinc-500">şimdiye kadar.</span>
        </>
      }
      description="Takım kaptanlığından uluslararası gönüllülüğe, üniversiteden girişimcilik maratonlarına."
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] lg:gap-14">
        {/* Sol sütun: diller, ilgi alanları, topluluk */}
        <div className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <div onPointerMove={trackPointer} className="glass spotlight rounded-3xl p-6">
              <div className="relative z-[1]">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
                  <Languages className="size-4 text-violet-300" /> Diller
                </h3>
                <ul className="mt-4 space-y-4">
                  {languages.map((l) => (
                    <li key={l.name}>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-sm font-medium text-zinc-200">{l.name}</span>
                        <span className="text-right font-mono text-[11px] text-zinc-500">{l.level}</span>
                      </div>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                        <m.div
                          className="h-full rounded-full bg-gradient-to-r from-violet-400 to-cyan-400"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${l.value}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.1, ease: "easeOut" }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div onPointerMove={trackPointer} className="glass spotlight rounded-3xl p-6">
              <div className="relative z-[1]">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
                  <HandHeart className="size-4 text-emerald-300" /> Topluluk
                </h3>
                <ul className="mt-4 space-y-3">
                  {community.map((c) => (
                    <li key={c.title} className="rounded-2xl border border-white/[0.07] bg-black/20 p-4">
                      <p className="text-sm font-semibold text-zinc-100">{c.title}</p>
                      <p className="font-mono text-[11px] text-zinc-500">{c.org}</p>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">{c.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div onPointerMove={trackPointer} className="glass spotlight rounded-3xl p-6">
              <div className="relative z-[1]">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
                  <Sparkles className="size-4 text-amber-300" /> İlgi alanları
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {interests.map((t) => (
                    <span key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-zinc-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Sağ sütun: zaman çizelgesi */}
        <ol ref={listRef} className="relative">
          <span className="absolute bottom-3 left-[15px] top-3 w-px bg-white/[0.08]" aria-hidden="true" />
          <m.span
            style={{ scaleY: progress }}
            className="absolute bottom-3 left-[15px] top-3 w-px origin-top bg-gradient-to-b from-violet-400 via-cyan-400 to-emerald-400 shadow-[0_0_12px_rgba(139,92,246,0.7)]"
            aria-hidden="true"
          />
          {journey.map((item, i) => {
            const k = KIND[item.kind];
            const Icon = k.icon;
            return (
              <li key={`${item.title}-${i}`} className="relative pb-8 pl-12 last:pb-0 sm:pl-14">
                <span
                  className="absolute left-0 top-1 flex size-[31px] items-center justify-center rounded-full border border-white/10 bg-ink"
                  style={{ boxShadow: `0 0 0 4px ${k.color}14, 0 0 18px -4px ${k.color}` }}
                  aria-hidden="true"
                >
                  <Icon className="size-3.5" style={{ color: k.color }} />
                </span>
                <Reveal y={16}>
                  <div
                    onPointerMove={trackPointer}
                    className="glass spotlight rounded-2xl p-5 transition-[border-color] duration-300 hover:border-white/15"
                  >
                    <div className="relative z-[1]">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider"
                          style={{ color: k.color, background: `${k.color}1a` }}
                        >
                          {item.kind}
                        </span>
                        <span className="font-mono text-xs text-zinc-500">{item.period}</span>
                      </div>
                      <h3 className="mt-2.5 text-base font-semibold tracking-tight text-zinc-50 sm:text-lg">{item.title}</h3>
                      <p className="text-sm text-zinc-400">
                        {item.org}
                        {item.place && <span className="text-zinc-600"> · {item.place}</span>}
                      </p>
                      {item.points.length > 0 && (
                        <ul className="mt-3 space-y-1.5">
                          {item.points.map((p) => (
                            <li key={p} className="flex gap-2 text-sm leading-relaxed text-zinc-400">
                              <span className="mt-2 size-1 shrink-0 rounded-full bg-zinc-600" aria-hidden="true" />
                              {p}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
