import type { CSSProperties } from "react";
import { m } from "framer-motion";
import { CodeXml, Globe, Smartphone, Wrench } from "lucide-react";
import { skillGroups, type SkillGroup } from "../data/content";
import { cn, hexToChannels, trackPointer } from "../lib/utils";
import { BrandIcon } from "./icons";
import { EASE, Section } from "./ui";

const GROUP_ICON = { mobile: Smartphone, web: Globe, code: CodeXml, tools: Wrench } as const;

/** Çok koyu marka renkleri (ör. Next.js siyahı) koyu zeminde görünmez: beyaza çek */
function readableHex(hex: string) {
  const n = Number.parseInt(hex, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return lum < 0.28 ? "#e4e4e7" : `#${hex}`;
}

export function Skills() {
  return (
    <Section
      id="yetenekler"
      eyebrow="Teknik yetenekler"
      title={
        <>
          Sensörden modele, <span className="text-zinc-500">mobilden web'e.</span>
        </>
      }
      description="Projelerimde gerçekten kullandığım diller, çatılar ve araçlar."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:gap-5">
        {skillGroups.map((g, i) => (
          <SkillCard key={g.title} group={g} index={i} />
        ))}
      </div>
    </Section>
  );
}

function SkillCard({ group, index }: { group: SkillGroup; index: number }) {
  const Icon = GROUP_ICON[group.icon];
  return (
    <m.div
      onPointerMove={trackPointer}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay: (index % 2) * 0.08, ease: EASE }}
      style={{ "--glow": hexToChannels(group.accent) } as CSSProperties}
      className="glass spotlight rounded-3xl p-6 sm:p-7"
    >
      <div className="relative z-[1]">
        <div className="flex items-start gap-4">
          <span
            className="flex size-11 shrink-0 items-center justify-center rounded-2xl ring-1 ring-white/10"
            style={{ background: `${group.accent}1f`, color: group.accent }}
          >
            <Icon className="size-5" />
          </span>
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-zinc-50">{group.title}</h3>
            <p className="mt-1 text-sm text-zinc-400">{group.description}</p>
          </div>
        </div>
        <ul className="mt-6 flex flex-wrap gap-2">
          {group.skills.map((s) => {
            const color = s.icon ? readableHex(s.icon.hex) : group.accent;
            return (
              <li
                key={s.name}
                style={{ "--c": color } as CSSProperties}
                className={cn(
                  "group/chip flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-sm text-zinc-300 transition duration-300",
                  "hover:-translate-y-0.5 hover:border-[color:var(--c)]/40 hover:bg-white/[0.06] hover:text-zinc-50 hover:shadow-[0_8px_24px_-12px_var(--c)]",
                )}
              >
                {s.icon ? (
                  <BrandIcon icon={s.icon} size={15} className="text-zinc-400 transition-colors duration-300 group-hover/chip:text-[color:var(--c)]" />
                ) : (
                  <span className="size-1.5 rounded-full" style={{ background: color }} aria-hidden="true" />
                )}
                <span className="font-mono text-[12.5px]">{s.name}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </m.div>
  );
}
