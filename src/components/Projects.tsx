import type { CSSProperties } from "react";
import { m } from "framer-motion";
import { ArrowUpRight, Award, Users } from "lucide-react";
import { projects, type Project } from "../data/content";
import { cn, hexToChannels, trackPointer } from "../lib/utils";
import { Chip, EASE, Section } from "./ui";
import { ProjectVisual } from "./visuals/ProjectVisual";

export function Projects({ onOpen }: { onOpen: (slug: string) => void }) {
  return (
    <Section
      id="projeler"
      eyebrow="Öne çıkan projeler"
      title={
        <>
          Gerçek problemlere, <span className="text-zinc-500">çalışan çözümler.</span>
        </>
      }
      description="Yarışmalardan girişimciliğe, mobilden IoT'ye: her biri bir problemle başlayıp çalışan bir prototiple biten projeler. Detaylar için bir karta tıkla."
    >
      <div className="grid auto-rows-[minmax(260px,auto)] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} onOpen={onOpen} />
        ))}
      </div>
    </Section>
  );
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: (slug: string) => void }) {
  const big = project.span.includes("row-span-2");
  const visible = big ? 4 : 3;
  return (
    <m.button
      type="button"
      onClick={() => onOpen(project.slug)}
      onPointerMove={trackPointer}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.07, ease: EASE }}
      style={{ "--glow": hexToChannels(project.accent) } as CSSProperties}
      aria-label={`${project.title}: ${project.subtitle}. Detayları aç`}
      className={cn(
        "group glass spotlight relative flex flex-col overflow-hidden rounded-3xl text-left transition-[translate,border-color] duration-500 hover:-translate-y-1 hover:border-white/15",
        project.span,
      )}
    >
      <div className="relative z-[1] flex h-full flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="truncate font-mono text-[11px] uppercase tracking-wider" style={{ color: project.accent }}>
            {project.category}
          </span>
          <span className="shrink-0 font-mono text-[11px] text-zinc-500">{project.date}</span>
        </div>

        <div className="mt-3 flex items-start gap-3">
          {project.logo && (
            <img src={project.logo} alt="" loading="lazy" className="mt-0.5 size-9 shrink-0 rounded-xl ring-1 ring-white/10" />
          )}
          <div className="min-w-0">
            <h3 className={cn("font-semibold tracking-tight text-zinc-50", big ? "text-2xl sm:text-[1.7rem]" : "text-xl")}>
              {project.title}
            </h3>
            <p className="mt-0.5 text-[13px] text-zinc-500">{project.subtitle}</p>
          </div>
        </div>

        <p className={cn("mt-3 text-sm leading-relaxed text-pretty text-zinc-400", big && "sm:text-[15px]")}>{project.tagline}</p>

        {(project.award || project.role) && big && (
          <div className="mt-4 flex flex-wrap gap-2">
            {project.award && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-lime-300/25 bg-lime-300/10 px-2.5 py-1 text-xs font-medium text-lime-200">
                <Award className="size-3.5" /> {project.award.label}
              </span>
            )}
            {project.role && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-300">
                <Users className="size-3.5 text-zinc-500" /> {project.role}
              </span>
            )}
          </div>
        )}

        <div className="relative mt-5 min-h-0 flex-1">
          <ProjectVisual project={project} />
        </div>

        <div className="mt-5 flex items-end justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, visible).map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
            {project.stack.length > visible && <Chip className="text-zinc-500">+{project.stack.length - visible}</Chip>}
          </div>
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-all duration-300 group-hover:rotate-45 group-hover:border-white/30 group-hover:bg-white group-hover:text-zinc-950"
            aria-hidden="true"
          >
            <ArrowUpRight className="size-4" />
          </span>
        </div>
      </div>
    </m.button>
  );
}
