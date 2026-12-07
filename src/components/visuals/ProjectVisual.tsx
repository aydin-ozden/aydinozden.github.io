import { m } from "framer-motion";
import { Droplets, Sprout, Thermometer, Zap } from "lucide-react";
import type { Project } from "../../data/content";
import { BrowserFrame, PhoneFrame } from "../ui";
import { cn } from "../../lib/utils";

/**
 * Her proje kartının görsel alanı. Ekran görüntüsü olan projelerde gerçek görüntüler,
 * olmayanlarda projenin işlevini anlatan kodla çizilmiş mini arayüzler kullanılır.
 */
export function ProjectVisual({ project }: { project: Project }) {
  switch (project.visual) {
    case "irade":
      return <IradeVisual />;
    case "demeter":
      return <DemeterVisual />;
    case "crafters":
      return <CraftersVisual />;
    case "pvesta":
      return <PvestaVisual />;
    case "tarimai":
      return <TarimaiVisual />;
    case "sulama":
      return <SulamaVisual />;
    case "barber":
      return <BarberVisual />;
    case "doner":
      return <DonerVisual />;
    case "tf27":
      return <Tf27Visual />;
  }
}

const fadeBottom = "[mask-image:linear-gradient(to_bottom,#000_62%,transparent)]";

function IradeVisual() {
  return (
    <div className={cn("relative flex h-full min-h-[270px] justify-center gap-3 overflow-hidden pt-3 sm:min-h-[330px] sm:gap-4", fadeBottom)}>
      <div className="absolute inset-x-[15%] top-1/3 h-48 rounded-full bg-teal-400/25 blur-[70px]" aria-hidden="true" />
      <PhoneFrame
        src="/images/irade-2.webp"
        alt="İ.R.A.D.E. ana ekranı"
        className="mt-10 w-[29%] max-w-[168px] -rotate-6 transition-all duration-700 ease-out group-hover:-translate-x-2 group-hover:-rotate-[9deg]"
      />
      <PhoneFrame
        src="/images/irade-1.webp"
        alt="İ.R.A.D.E. kriz anı ekranı"
        className="z-10 w-[33%] max-w-[190px] transition-all duration-700 ease-out group-hover:-translate-y-2"
      />
      <PhoneFrame
        src="/images/irade-3.webp"
        alt="İ.R.A.D.E. alan adı engelleme ayarları"
        className="mt-10 w-[29%] max-w-[168px] rotate-6 transition-all duration-700 ease-out group-hover:translate-x-2 group-hover:rotate-[9deg]"
      />
    </div>
  );
}

function DemeterVisual() {
  return (
    <div className="relative h-full min-h-[220px] overflow-hidden rounded-2xl border border-white/10">
      <img
        src="/images/demeter-flow.webp"
        alt="DEMETER uygulama akışı"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-[8%_40%] transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-3 bottom-3 rounded-xl border border-lime-300/25 bg-ink/85 px-3.5 py-2.5 backdrop-blur-sm">
        <p className="font-mono text-[10px] uppercase tracking-wider text-lime-300/80">Girişimcilik Maratonu finalisti</p>
        <div className="mt-0.5 flex items-baseline justify-between gap-2">
          <p className="text-2xl font-bold tracking-tight text-zinc-50">Top 15</p>
          <p className="text-right font-mono text-[10px] leading-tight text-zinc-400">
            ~500 girişim
            <br />
            84 üniversite
          </p>
        </div>
      </div>
    </div>
  );
}

function CraftersVisual() {
  return (
    <div className="relative h-full min-h-[250px] sm:min-h-[300px]">
      <BrowserFrame
        src="/images/crafters-2.webp"
        alt="CRAFTERS envanter ekranı"
        url="crafters / envanter"
        className="absolute inset-0 translate-x-5 -translate-y-3 rotate-[2.5deg] opacity-50 transition-all duration-700 group-hover:translate-x-7 group-hover:rotate-[4deg]"
      />
      <BrowserFrame
        src="/images/crafters-1.webp"
        alt="CRAFTERS etki paneli"
        url="crafters / etki"
        className="absolute inset-0 transition-transform duration-700 group-hover:-translate-y-1"
      />
      <img
        src="/images/crafters-logo.webp"
        alt=""
        loading="lazy"
        className="absolute -bottom-3 -left-2 size-14 rotate-[-8deg] rounded-2xl shadow-xl ring-1 ring-white/15 transition-transform duration-700 group-hover:rotate-0"
      />
    </div>
  );
}

/* P-VESTA: telefon + canlı tüketim grafiği */
const ENERGY = Array.from({ length: 28 }, (_, i) => {
  const base = 0.45 + Math.sin(i / 3.1) * 0.18 + Math.sin(i / 1.4) * 0.07;
  return i > 19 && i < 23 ? base + 0.28 : base;
});

function PvestaVisual() {
  const w = 240;
  const h = 96;
  const pts = ENERGY.map((v, i) => [(i / (ENERGY.length - 1)) * w, h - v * h * 0.9] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${line} L${w},${h} L0,${h} Z`;
  const [lx, ly] = pts[pts.length - 1];

  return (
    <div className="relative grid h-full min-h-[260px] grid-cols-[auto_1fr] items-start gap-4 sm:gap-5">
      <div className={cn("h-full max-h-[330px] overflow-hidden", fadeBottom)}>
        <PhoneFrame
          src="/images/pvesta-1.webp"
          alt="P-VESTA mobil kontrol paneli"
          className="w-[118px] transition-transform duration-700 group-hover:-translate-y-2 sm:w-[140px]"
        />
      </div>
      <div className="flex min-w-0 flex-col gap-3">
        <div className="rounded-2xl border border-white/[0.08] bg-black/25 p-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">Anlık tüketim</span>
            <span className="flex items-center gap-1 font-mono text-[10px] text-orange-300">
              <span className="size-1.5 animate-pulse rounded-full bg-orange-400" /> canlı
            </span>
          </div>
          <svg viewBox={`0 0 ${w} ${h}`} className="mt-2 h-24 w-full overflow-visible" aria-hidden="true">
            <defs>
              <linearGradient id="pv-area" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#fb923c" stopOpacity="0.35" />
                <stop offset="1" stopColor="#fb923c" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="pv-line" x1="0" x2="1">
                <stop offset="0" stopColor="#fdba74" />
                <stop offset="1" stopColor="#f97316" />
              </linearGradient>
            </defs>
            <path d={area} fill="url(#pv-area)" />
            <m.path
              d={line}
              fill="none"
              stroke="url(#pv-line)"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
            />
            <circle cx={lx} cy={ly} r={3.5} fill="#fb923c" />
            <circle cx={lx} cy={ly} r={8} fill="#fb923c" opacity={0.25} className="animate-pulse" />
          </svg>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-white/[0.08] bg-black/25 px-3 py-2">
            <p className="font-mono text-[10px] text-zinc-500">Karar motoru</p>
            <p className="mt-0.5 flex items-center gap-1 text-sm font-medium text-zinc-200">
              <Zap className="size-3.5 text-orange-300" /> Standby kesildi
            </p>
          </div>
          <div className="rounded-xl border border-white/[0.08] bg-black/25 px-3 py-2">
            <p className="font-mono text-[10px] text-zinc-500">Kural</p>
            <p className="mt-0.5 text-sm font-medium text-zinc-200">Watt · Zaman</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Gauge({ icon: Icon, label, value, pct, color }: { icon: typeof Zap; label: string; value: string; pct: number; color: string }) {
  return (
    <div className="min-w-0 rounded-xl border border-white/[0.08] bg-black/25 p-2.5">
      <div className="flex items-center gap-1.5">
        <Icon className="size-3.5 shrink-0" style={{ color }} />
        <p className="text-base font-semibold tabular-nums text-zinc-100">{value}</p>
      </div>
      <p className="mt-0.5 truncate font-mono text-[10px] text-zinc-500">{label}</p>
      <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/[0.06]">
        <m.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          whileInView={{ width: `${pct * 100}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

function TarimaiVisual() {
  return (
    <div className="flex h-full flex-col justify-end gap-2">
      <div className="grid grid-cols-3 gap-2">
        <Gauge icon={Thermometer} label="Sıcaklık" value="24°C" pct={0.55} color="#fbbf24" />
        <Gauge icon={Droplets} label="Hava nemi" value="%58" pct={0.58} color="#38bdf8" />
        <Gauge icon={Sprout} label="Toprak" value="%31" pct={0.31} color="#34d399" />
      </div>
      <div className="rounded-xl border border-emerald-400/15 bg-emerald-400/[0.04] px-3 py-2 font-mono text-[11px] leading-relaxed text-emerald-200/90">
        <span className="text-zinc-500">ollama ›</span> Toprak nemi düşük, akşam saatlerinde sulama önerilir.
        <span className="ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 animate-pulse bg-emerald-300/80" />
      </div>
    </div>
  );
}

/* Akıllı Sulama: karar haritası (deterministik yerleşim) */
const PARCELS = Array.from({ length: 34 }, (_, i) => {
  const x = ((i * 47) % 97) / 97;
  const y = ((i * 29 + 11) % 89) / 89;
  const d = i % 5 === 0 ? 2 : i % 3 === 0 ? 1 : 0;
  return { x, y, d, r: 2.2 + ((i * 7) % 5) * 0.55 };
});
const DECISION = [
  { label: "Sula", color: "#34d399" },
  { label: "Bekle", color: "#38bdf8" },
  { label: "Ertele", color: "#fbbf24" },
];

function SulamaVisual() {
  return (
    <div className="flex h-full flex-col justify-end gap-2">
      <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-black/25">
        <svg viewBox="0 0 220 70" className="h-[84px] w-full" aria-hidden="true">
          {[14, 28, 42, 56].map((y) => (
            <line key={y} x1="0" x2="220" y1={y} y2={y} stroke="rgba(255,255,255,0.05)" />
          ))}
          {PARCELS.map((p, i) => (
            <m.circle
              key={i}
              cx={8 + p.x * 204}
              cy={6 + p.y * 58}
              r={p.r}
              fill={DECISION[p.d].color}
              fillOpacity={0.85}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.025, duration: 0.4 }}
            />
          ))}
        </svg>
      </div>
      <div className="flex items-center gap-3 font-mono text-[10px] text-zinc-400">
        {DECISION.map((d) => (
          <span key={d.label} className="flex items-center gap-1.5">
            <span className="size-2 rounded-full" style={{ background: d.color }} /> {d.label}
          </span>
        ))}
      </div>
    </div>
  );
}

const SLOTS = [
  { t: "10:00", s: "busy" },
  { t: "10:30", s: "free" },
  { t: "11:00", s: "busy" },
  { t: "11:30", s: "free" },
  { t: "13:00", s: "free" },
  { t: "13:30", s: "picked" },
  { t: "14:00", s: "busy" },
  { t: "14:30", s: "free" },
] as const;

function BarberVisual() {
  return (
    <div className="flex h-full flex-col justify-end gap-2.5">
      <div className="flex items-center gap-1.5 text-[11px] text-zinc-400">
        {["Hizmet", "Usta", "Saat"].map((s, i) => (
          <span key={s} className="flex items-center gap-1.5">
            <span
              className={cn(
                "flex size-4 items-center justify-center rounded-full font-mono text-[9px]",
                i < 2 ? "bg-pink-400/80 text-zinc-950" : "border border-pink-300/50 text-pink-200",
              )}
            >
              {i + 1}
            </span>
            {s}
            {i < 2 && <span className="text-zinc-600">→</span>}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-1.5 font-mono text-[11px]">
        {SLOTS.map((slot) => (
          <span
            key={slot.t}
            className={cn(
              "rounded-lg border px-2 py-1.5 text-center transition",
              slot.s === "busy" && "border-white/5 text-zinc-600 line-through",
              slot.s === "free" && "border-white/10 text-zinc-300 group-hover:border-white/20",
              slot.s === "picked" && "border-pink-300/50 bg-pink-400/15 text-pink-100",
            )}
          >
            {slot.t}
          </span>
        ))}
      </div>
    </div>
  );
}

function DonerVisual() {
  return (
    <div className="flex h-full items-end gap-5">
      <div className="relative h-[92px] w-[74px] shrink-0" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-full w-[3px] -translate-x-1/2 rounded-full bg-zinc-500/60" />
        <div
          className="absolute inset-x-1 top-2 bottom-3 overflow-hidden [clip-path:polygon(8%_0,92%_0,70%_100%,30%_100%)]"
          style={{
            background:
              "repeating-linear-gradient(170deg, #b45309 0 6px, #d97706 6px 10px, #92400e 10px 14px, #f59e0b 14px 17px)",
            backgroundSize: "100% 34px",
            animation: "doner-spin 1.6s linear infinite",
          }}
        />
        <div className="absolute inset-x-3 bottom-0 h-3 rounded-full bg-red-500/30 blur-md" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap gap-1.5">
          {["Canvas sahne", "GSAP", "Açık/koyu tema"].map((t) => (
            <span key={t} className="rounded-full border border-red-300/20 bg-red-400/[0.06] px-2.5 py-1 text-[11px] text-red-100/90">
              {t}
            </span>
          ))}
        </div>
        <div className="space-y-1.5" aria-hidden="true">
          <div className="h-1.5 w-4/5 rounded-full bg-white/[0.08]" />
          <div className="h-1.5 w-3/5 rounded-full bg-white/[0.06]" />
        </div>
      </div>
    </div>
  );
}

const PHASES = [
  { label: "Ekip & Şartname", start: 0, len: 2 },
  { label: "Kavramsal Tasarım", start: 1.5, len: 3 },
  { label: "BOM & Tedarik", start: 4, len: 3 },
  { label: "Ön Eleme Raporları", start: 6, len: 2.5 },
  { label: "Prototip & KTR/PDR", start: 8, len: 4 },
];

function Tf27Visual() {
  const total = 12;
  return (
    <div className="flex h-full flex-col justify-end gap-2.5">
      <div className="space-y-1.5">
        {PHASES.map((p, i) => (
          <div key={p.label} className="flex items-center gap-2">
            <span className="w-28 shrink-0 truncate font-mono text-[10px] text-zinc-500 sm:w-32">
              F{i + 1} · {p.label}
            </span>
            <div className="relative h-2 flex-1 rounded-full bg-white/[0.04]">
              <m.div
                className="absolute inset-y-0 rounded-full bg-gradient-to-r from-indigo-400 to-violet-400"
                style={{ left: `${(p.start / total) * 100}%` }}
                initial={{ width: 0 }}
                whileInView={{ width: `${(p.len / total) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: i * 0.12, ease: "easeOut" }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5 text-[11px] text-zinc-300">
        {["🌊 İDA", "✈️ İHA", "🚙 İKA", "🛰️ Model Uydu"].map((c) => (
          <span key={c} className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5">
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}
