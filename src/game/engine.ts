/**
 * NEON GEÇİT — arka plan oyun motoru
 * -----------------------------------
 * Bağımsız, React'ten ayrık bir <canvas> motoru. "Zıpla ve aradan geç" türünde,
 * siteye özgü neon bir tasarım: ışıklı bir küre, lazer kapaklı kapılardan geçer.
 *
 *  - Dünya yüksekliği her ekranda 720 birimdir; genişlik en-boy oranına göre değişir.
 *    Böylece zorluk tüm ekran boyutlarında aynıdır.
 *  - Fizik sabit adımlı (1/120 sn) çalışır: 60/120/144 Hz ekranlarda aynı his.
 *  - "ambient" modunda küre otomatik pilotla süzülür (dekoratif arka plan).
 *  - Pahalı canvas shadowBlur kullanılmaz; parıltılar önceden çizilmiş sprite'larla
 *    ve "lighter" (eklemeli) karışımla yapılır → mobilde de 60 FPS.
 */
import { AYDIN_RECORD, gameStore, type GameStatus } from "./store";

/* ---------------------------- Ayarlanabilir sabitler --------------------------- */
const WORLD_H = 720;
const GRAVITY = 1500; // birim/sn²
const FLAP_VY = -470; // zıplama hızı
const MAX_FALL = 780;
const ORB_R = 11; // görsel yarıçap
const HIT_R = 9; // affedici çarpışma yarıçapı
const GATE_W = 62;
const GATE_SPACING = 285;
const GAP_START = 174; // ilk kapı aralığı
const GAP_MIN = 146; // skor arttıkça daralır
const SPEED_START = 190;
const SPEED_MAX = 262;
const AMBIENT_SPEED = 118;
const AMBIENT_GAP = 205;
const MARGIN_TOP = 104; // aralıklar sabit üst menünün altında kalsın
const MARGIN_BOTTOM = 56;
const MAX_GAP_DELTA = 185; // ardışık aralıklar arasındaki en büyük dikey fark
const STEP = 1 / 120;
const OVER_DURATION = 1.1; // yandıktan sonra sahnenin donuk kaldığı süre
const TRAIL_LEN = 16;

const CONFETTI_COLORS = ["#a78bfa", "#22d3ee", "#e879f9", "#34d399", "#fbbf24", "#f472b6", "#60a5fa"];

interface Gate {
  x: number;
  gapY: number;
  gap: number;
  passed: boolean;
  flash: number;
  alpha: number;
  ghost: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  color: string;
  confetti: boolean;
  rot: number;
  vr: number;
}

interface Star {
  x: number;
  y: number;
  layer: 0 | 1 | 2;
  size: number;
}

const STAR_STYLE = ["rgba(255,255,255,0.16)", "rgba(203,213,225,0.3)", "rgba(224,231,255,0.5)"];
const STAR_SPEED = [5, 12, 24];

/* -------------------------------- Yardımcılar ---------------------------------- */
function canvasEl(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

function pathRoundRect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

function makeOrbSprite() {
  const s = 128;
  const c = canvasEl(s, s);
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.18, "rgba(236,254,255,0.98)");
  grd.addColorStop(0.32, "rgba(103,232,249,0.78)");
  grd.addColorStop(0.55, "rgba(139,92,246,0.26)");
  grd.addColorStop(1, "rgba(139,92,246,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, s, s);
  return c;
}

/** Kapı kenarındaki neon "lazer" çubuğu: eliptik parıltı + gradyan çekirdek */
function makeCapSprite(from: string, to: string, glow: string) {
  const w = 256;
  const h = 64;
  const c = canvasEl(w, h);
  const g = c.getContext("2d")!;
  g.save();
  g.translate(w / 2, h / 2);
  g.scale(w / 2, h / 2);
  const rg = g.createRadialGradient(0, 0, 0, 0, 0, 1);
  rg.addColorStop(0, glow);
  rg.addColorStop(0.55, glow.replace(/[\d.]+\)$/, "0.12)"));
  rg.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = rg;
  g.fillRect(-1, -1, 2, 2);
  g.restore();
  const bar = g.createLinearGradient(24, 0, w - 24, 0);
  bar.addColorStop(0, from);
  bar.addColorStop(1, to);
  g.fillStyle = bar;
  pathRoundRect(g, 24, h / 2 - 5, w - 48, 10, 5);
  g.fill();
  g.fillStyle = "rgba(255,255,255,0.8)";
  pathRoundRect(g, 34, h / 2 - 1.5, w - 68, 3, 1.5);
  g.fill();
  return c;
}

function circleHitsRect(cx: number, cy: number, r: number, rx: number, ry: number, rw: number, rh: number) {
  const nx = Math.max(rx, Math.min(cx, rx + rw));
  const ny = Math.max(ry, Math.min(cy, ry + rh));
  const dx = cx - nx;
  const dy = cy - ny;
  return dx * dx + dy * dy < r * r;
}

const rand = (a: number, b: number) => a + Math.random() * (b - a);

/* ---------------------------------- Motor -------------------------------------- */
export class GameEngine {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly orbSprite = makeOrbSprite();
  private readonly capSprite = makeCapSprite("#a78bfa", "#22d3ee", "rgba(139,92,246,0.55)");
  private readonly capSpriteOk = makeCapSprite("#34d399", "#a7f3d0", "rgba(16,185,129,0.55)");

  private dpr = 1;
  private scale = 1;
  private px = 1;
  private worldW = 1280;

  private status: GameStatus = "ambient";
  private paused = false;
  private reduced = false;
  private score = 0;
  private speed = AMBIENT_SPEED;
  private time = 0;
  private deathTime = 0;
  private shake = 0;

  private orb = { x: 320, y: WORLD_H * 0.46, vy: 0 };
  private orbAlpha = 1;
  private orbDead = false;
  private trail: { x: number; y: number }[] = [];
  private trailClock = 0;

  private gates: Gate[] = [];
  private particles: Particle[] = [];
  private stars: Star[] = [];
  private spawnX = 0;
  private lastGapY = WORLD_H / 2;

  private raf = 0;
  private last = 0;
  private acc = 0;
  private disposed = false;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) throw new Error("Canvas 2D desteklenmiyor");
    this.ctx = ctx;
    this.resize();
    this.spawnX = this.worldW * 0.62;
    // Açılışta ekranı kapılarla doldur
    while (this.spawnX < this.worldW + 80) {
      this.spawnGate(this.spawnX);
      this.spawnX += GATE_SPACING;
    }
    for (const g of this.gates) g.alpha = 1;
  }

  /* ------------------------------ Dış API ------------------------------ */

  start() {
    this.wake();
  }

  destroy() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  /** Space / dokunma: oynamıyorsa yeni oyun başlatır, oynuyorsa zıplatır. */
  press() {
    if (this.status === "playing") {
      if (this.paused) {
        this.paused = false;
        gameStore.setPaused(false);
      }
      this.flap(false);
    } else {
      this.newGame();
    }
    this.wake();
  }

  /** Esc: oyunu sessizce bitirir ve arka plan moduna döner. */
  quit() {
    if (this.status !== "playing") return;
    gameStore.endRun(true);
    this.status = "ambient";
    this.paused = false;
    this.ghostAll();
    this.spawnX = Math.max(this.worldW * 0.75, this.orb.x + 380);
    this.wake();
  }

  /** Sekme gizlenince/pencere odağı kaybolunca oyunu duraklatır. */
  pause() {
    if (this.status === "playing" && !this.paused) {
      this.paused = true;
      gameStore.setPaused(true);
    }
  }

  setReducedMotion(reduced: boolean) {
    this.reduced = reduced;
    this.wake();
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    this.dpr = Math.min(window.devicePixelRatio || 1, coarse ? 1.75 : 2);
    this.canvas.width = Math.round(w * this.dpr);
    this.canvas.height = Math.round(h * this.dpr);
    this.scale = h / WORLD_H;
    this.px = 1 / this.scale;
    this.worldW = w / this.scale;
    this.orb.x = Math.max(80, Math.min(420, this.worldW * 0.27));
    this.seedStars();
    if (!this.raf) this.render();
  }

  /* ---------------------------- Oyun akışı ----------------------------- */

  private newGame() {
    this.status = "playing";
    this.paused = false;
    this.score = 0;
    if (this.orbDead || this.orb.y > WORLD_H - 60 || this.orb.y < MARGIN_TOP) {
      this.orb.y = WORLD_H * 0.46;
      this.orbAlpha = 0.25;
    }
    this.orbDead = false;
    this.orb.vy = FLAP_VY * 0.75;
    this.trail.length = 0;
    this.ghostAll();
    this.lastGapY = Math.max(MARGIN_TOP + 90, Math.min(WORLD_H - MARGIN_BOTTOM - 90, this.orb.y));
    this.spawnX = this.orb.x + 430;
    this.speed = SPEED_START * 0.85;
    gameStore.startRun();
    this.burst(this.orb.x, this.orb.y, 14, 0.5, ["#ffffff", "#67e8f9", "#a78bfa"], 220);
  }

  private die() {
    this.status = "over";
    this.deathTime = this.time;
    this.orbDead = true;
    this.shake = 0.32;
    this.trail.length = 0;
    this.burst(this.orb.x, this.orb.y, 48, 0.95, ["#ffffff", "#67e8f9", "#a78bfa", "#e879f9"], 540);
    gameStore.endRun(false);
    if (window.matchMedia("(pointer: coarse)").matches && "vibrate" in navigator) {
      try {
        navigator.vibrate(35);
      } catch {
        /* titreşim desteklenmiyor */
      }
    }
  }

  private resumeAmbient() {
    this.status = "ambient";
    this.orbDead = false;
    this.orb.y = WORLD_H * 0.46;
    this.orb.vy = 0;
    this.orbAlpha = 0;
    this.ghostAll();
    this.lastGapY = WORLD_H * 0.5;
    this.spawnX = Math.max(this.worldW * 0.75, this.orb.x + 380);
    gameStore.setStatus("ambient");
  }

  private ghostAll() {
    for (const g of this.gates) g.ghost = true;
  }

  private flap(auto: boolean) {
    this.orb.vy = FLAP_VY * (auto ? 0.82 : 1);
    if (!auto || Math.random() < 0.4) {
      this.burst(this.orb.x - 8, this.orb.y + 7, auto ? 3 : 7, 0.38, ["#67e8f9", "#a78bfa", "#ffffff"], 170, Math.PI * 0.78, 0.9);
    }
  }

  private autopilot() {
    let target = WORLD_H * 0.48;
    for (const g of this.gates) {
      if (!g.ghost && g.x + GATE_W > this.orb.x - ORB_R) {
        target = g.gapY;
        break;
      }
    }
    target += Math.sin(this.time * 1.3) * 12;
    if (this.orb.y > target + 8 && this.orb.vy > -40) this.flap(true);
  }

  private spawnGate(x: number) {
    const gap = this.status === "playing" ? Math.max(GAP_MIN, GAP_START - this.score * 0.6) : AMBIENT_GAP;
    const minY = MARGIN_TOP + gap / 2;
    const maxY = WORLD_H - MARGIN_BOTTOM - gap / 2;
    let y = rand(minY, maxY);
    y = Math.max(this.lastGapY - MAX_GAP_DELTA, Math.min(this.lastGapY + MAX_GAP_DELTA, y));
    y = Math.max(minY, Math.min(maxY, y));
    this.lastGapY = y;
    this.gates.push({ x, gapY: y, gap, passed: false, flash: 0, alpha: x < this.worldW ? 0 : 1, ghost: false });
  }

  private hitsGate(g: Gate) {
    const { x, y } = this.orb;
    if (x + HIT_R < g.x || x - HIT_R > g.x + GATE_W) return false;
    const top = g.gapY - g.gap / 2;
    const bottom = g.gapY + g.gap / 2;
    return (
      circleHitsRect(x, y, HIT_R, g.x, -1000, GATE_W, top + 1000) ||
      circleHitsRect(x, y, HIT_R, g.x, bottom, GATE_W, WORLD_H + 1000 - bottom)
    );
  }

  /* ----------------------------- Döngü --------------------------------- */

  private wake() {
    if (this.raf || this.disposed) return;
    this.last = 0;
    this.raf = requestAnimationFrame(this.loop);
  }

  /** Azaltılmış hareket tercihinde, oyun oynanmıyorsa animasyon durur. */
  private shouldSleep() {
    return this.reduced && this.status === "ambient" && this.particles.length === 0;
  }

  private loop = (now: number) => {
    if (this.disposed) return;
    if (!this.last) this.last = now;
    let dt = (now - this.last) / 1000;
    this.last = now;
    if (dt > 0.1) dt = 0.1;

    if (!this.paused && !(this.reduced && this.status === "ambient")) {
      this.acc += dt;
      let steps = 0;
      while (this.acc >= STEP && steps < 14) {
        this.step(STEP);
        this.acc -= STEP;
        steps++;
      }
      if (steps === 14) this.acc = 0;
    } else if (this.particles.length) {
      this.updateParticles(dt);
    }

    this.render();

    if (this.shouldSleep()) {
      this.raf = 0;
      return;
    }
    this.raf = requestAnimationFrame(this.loop);
  };

  private step(dt: number) {
    this.time += dt;
    const s = this.status;

    const targetSpeed =
      s === "playing" ? Math.min(SPEED_MAX, SPEED_START + this.score * 1.6) : s === "ambient" ? AMBIENT_SPEED : 0;
    this.speed += (targetSpeed - this.speed) * Math.min(1, dt * (s === "over" ? 6 : 2.5));
    const move = this.speed * dt;

    // Yıldızlar (paralaks)
    const starMul = s === "over" ? 0.3 : 1;
    for (const st of this.stars) {
      st.x -= STAR_SPEED[st.layer] * dt * starMul;
      if (st.x < -4) {
        st.x = this.worldW + 4;
        st.y = Math.random() * WORLD_H;
      }
    }

    // Kapılar: kaydır, solanları/ekrandan çıkanları temizle (yerinde sıkıştırma, GC yok)
    let w = 0;
    for (let i = 0; i < this.gates.length; i++) {
      const g = this.gates[i];
      g.x -= move;
      if (g.ghost) g.alpha -= dt * 4;
      else if (g.alpha < 1) g.alpha = Math.min(1, g.alpha + dt * 3);
      if (g.flash > 0) g.flash = Math.max(0, g.flash - dt * 1.8);
      if (g.x + GATE_W > -40 && !(g.ghost && g.alpha <= 0)) this.gates[w++] = g;
    }
    this.gates.length = w;

    this.spawnX -= move;
    if (s !== "over") {
      while (this.spawnX < this.worldW + 80) {
        this.spawnGate(this.spawnX);
        this.spawnX += GATE_SPACING;
      }
    }

    for (const p of this.trail) p.x -= move;
    this.updateParticles(dt);
    if (this.shake > 0) this.shake = Math.max(0, this.shake - dt);

    if (s === "over") {
      if (this.time - this.deathTime > OVER_DURATION) this.resumeAmbient();
      return;
    }

    // Küre fiziği
    if (this.orbAlpha < 1) this.orbAlpha = Math.min(1, this.orbAlpha + dt * 2.5);
    if (s === "ambient") this.autopilot();
    this.orb.vy = Math.min(MAX_FALL, this.orb.vy + GRAVITY * dt);
    this.orb.y += this.orb.vy * dt;
    if (this.orb.y < ORB_R + 2) {
      this.orb.y = ORB_R + 2;
      if (this.orb.vy < 0) this.orb.vy = 0;
    }
    if (s === "ambient" && this.orb.y > WORLD_H - ORB_R - 6) {
      this.orb.y = WORLD_H - ORB_R - 6;
      this.orb.vy = FLAP_VY * 0.8;
    }

    this.trailClock += dt;
    if (this.trailClock >= 1 / 60) {
      this.trailClock = 0;
      this.trail.push({ x: this.orb.x, y: this.orb.y });
      if (this.trail.length > TRAIL_LEN) this.trail.shift();
    }

    // Skor ve çarpışma
    for (const g of this.gates) {
      if (g.ghost) continue;
      if (!g.passed && g.x + GATE_W < this.orb.x - ORB_R) {
        g.passed = true;
        g.flash = 1;
        if (s === "playing") {
          this.score++;
          gameStore.setScore(this.score);
          this.burst(g.x + GATE_W / 2, g.gapY, 10, 0.5, ["#34d399", "#a7f3d0", "#ffffff"], 260);
          if (this.score === AYDIN_RECORD + 1) this.confetti();
        }
      }
      if (s === "playing" && this.hitsGate(g)) {
        this.die();
        return;
      }
    }
    if (s === "playing" && this.orb.y + HIT_R > WORLD_H) this.die();
  }

  /* --------------------------- Parçacıklar ----------------------------- */

  private burst(
    x: number,
    y: number,
    count: number,
    life: number,
    colors: string[],
    speed: number,
    angle = 0,
    spread = Math.PI * 2,
  ) {
    for (let i = 0; i < count; i++) {
      const a = angle + (Math.random() - 0.5) * spread;
      const v = speed * rand(0.35, 1);
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        life: life * rand(0.6, 1),
        max: life,
        size: rand(1.6, 3.6),
        color: colors[i % colors.length],
        confetti: false,
        rot: 0,
        vr: 0,
      });
    }
  }

  private confetti() {
    for (let i = 0; i < 170; i++) {
      const life = rand(2.8, 4.2);
      this.particles.push({
        x: rand(0, this.worldW),
        y: rand(-160, -10),
        vx: rand(-70, 70),
        vy: rand(40, 240),
        life,
        max: life,
        size: rand(5, 9),
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        confetti: true,
        rot: rand(0, Math.PI * 2),
        vr: rand(-9, 9),
      });
    }
  }

  private updateParticles(dt: number) {
    const ps = this.particles;
    let w = 0;
    for (let i = 0; i < ps.length; i++) {
      const p = ps[i];
      p.life -= dt;
      if (p.life <= 0) continue;
      if (p.confetti) {
        p.vy = Math.min(p.vy + 380 * dt, 260);
        p.vx *= 1 - dt * 0.6;
        p.x += (p.vx + Math.sin(p.rot * 2) * 30) * dt;
        p.rot += p.vr * dt;
      } else {
        const drag = 1 - dt * 2.6;
        p.vx *= drag;
        p.vy = p.vy * drag + 220 * dt;
        p.x += p.vx * dt;
      }
      p.y += p.vy * dt;
      ps[w++] = p;
    }
    ps.length = w;
  }

  private seedStars() {
    const count = Math.min(170, Math.round((this.worldW * WORLD_H) / 8500));
    this.stars = Array.from({ length: count }, () => {
      const layer = (Math.random() < 0.55 ? 0 : Math.random() < 0.7 ? 1 : 2) as 0 | 1 | 2;
      return { x: Math.random() * this.worldW, y: Math.random() * WORLD_H, layer, size: 1 + layer * 0.55 };
    });
  }

  /* ------------------------------ Çizim -------------------------------- */

  private render() {
    const ctx = this.ctx;
    const k = this.dpr * this.scale;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    let ox = 0;
    let oy = 0;
    if (this.shake > 0) {
      const m = this.shake * 26;
      ox = (Math.random() - 0.5) * m;
      oy = (Math.random() - 0.5) * m;
    }
    ctx.setTransform(k, 0, 0, k, ox * k, oy * k);

    this.drawStars(ctx);
    this.drawGates(ctx);

    ctx.globalCompositeOperation = "lighter";
    this.drawTrail(ctx);
    if (!this.orbDead) {
      const R = ORB_R * 3.1;
      ctx.globalAlpha = this.orbAlpha;
      ctx.drawImage(this.orbSprite, this.orb.x - R, this.orb.y - R, R * 2, R * 2);
    }
    this.drawSparks(ctx);
    ctx.globalCompositeOperation = "source-over";
    this.drawConfetti(ctx, k, ox, oy);
    ctx.globalAlpha = 1;
  }

  private drawStars(ctx: CanvasRenderingContext2D) {
    ctx.globalAlpha = 1;
    for (let layer = 0; layer < 3; layer++) {
      ctx.fillStyle = STAR_STYLE[layer];
      ctx.beginPath();
      for (const s of this.stars) if (s.layer === layer) ctx.rect(s.x, s.y, s.size, s.size);
      ctx.fill();
    }
  }

  private drawGates(ctx: CanvasRenderingContext2D) {
    const H = WORLD_H;
    for (const g of this.gates) {
      const a = Math.max(0, Math.min(1, g.alpha));
      if (a <= 0 || g.x > this.worldW + 20) continue;
      const top = g.gapY - g.gap / 2;
      const bot = g.gapY + g.gap / 2;
      ctx.globalAlpha = a;

      // Gövde: aralığa yaklaştıkça parlayan cam sütun
      const tg = ctx.createLinearGradient(0, 0, 0, top);
      tg.addColorStop(0, "rgba(139,92,246,0.015)");
      tg.addColorStop(1, "rgba(139,92,246,0.13)");
      ctx.fillStyle = tg;
      ctx.fillRect(g.x, 0, GATE_W, top);
      const bg = ctx.createLinearGradient(0, bot, 0, H);
      bg.addColorStop(0, "rgba(34,211,238,0.12)");
      bg.addColorStop(1, "rgba(34,211,238,0.015)");
      ctx.fillStyle = bg;
      ctx.fillRect(g.x, bot, GATE_W, H - bot);

      // Kenar çizgileri
      ctx.lineWidth = this.px;
      ctx.strokeStyle = "rgba(167,139,250,0.34)";
      ctx.beginPath();
      ctx.moveTo(g.x, 0);
      ctx.lineTo(g.x, top);
      ctx.moveTo(g.x + GATE_W, 0);
      ctx.lineTo(g.x + GATE_W, top);
      ctx.moveTo(g.x, bot);
      ctx.lineTo(g.x, H);
      ctx.moveTo(g.x + GATE_W, bot);
      ctx.lineTo(g.x + GATE_W, H);
      ctx.stroke();

      // İç parlama çizgisi
      ctx.strokeStyle = "rgba(255,255,255,0.05)";
      ctx.beginPath();
      ctx.moveTo(g.x + 9, 0);
      ctx.lineTo(g.x + 9, top - 12);
      ctx.moveTo(g.x + 9, bot + 12);
      ctx.lineTo(g.x + 9, H);
      ctx.stroke();
    }

    // Neon kapaklar (eklemeli karışım)
    ctx.globalCompositeOperation = "lighter";
    const capW = GATE_W + 10;
    const sx = capW / 208;
    const sw = 256 * sx;
    const sh = 64 * sx * 1.4;
    for (const g of this.gates) {
      const a = Math.max(0, Math.min(1, g.alpha));
      if (a <= 0 || g.x > this.worldW + 20) continue;
      const top = g.gapY - g.gap / 2;
      const bot = g.gapY + g.gap / 2;
      const dx = g.x - 5 - 24 * sx;
      const sprite = g.passed ? this.capSpriteOk : this.capSprite;
      ctx.globalAlpha = a;
      ctx.drawImage(sprite, dx, top - sh / 2, sw, sh);
      ctx.drawImage(sprite, dx, bot - sh / 2, sw, sh);
      if (g.flash > 0) {
        ctx.globalAlpha = a * g.flash;
        ctx.drawImage(this.capSpriteOk, dx - 6, top - sh, sw + 12, sh * 2);
        ctx.drawImage(this.capSpriteOk, dx - 6, bot - sh, sw + 12, sh * 2);
      }
    }
    ctx.globalCompositeOperation = "source-over";
  }

  private drawTrail(ctx: CanvasRenderingContext2D) {
    const n = this.trail.length;
    if (!n || this.orbDead) return;
    for (let i = 0; i < n; i++) {
      const p = this.trail[i];
      const t = (i + 1) / n;
      const R = ORB_R * (0.7 + t * 1.5);
      ctx.globalAlpha = t * 0.2 * this.orbAlpha;
      ctx.drawImage(this.orbSprite, p.x - R, p.y - R, R * 2, R * 2);
    }
  }

  private drawSparks(ctx: CanvasRenderingContext2D) {
    for (const p of this.particles) {
      if (p.confetti) continue;
      ctx.globalAlpha = Math.max(0, p.life / p.max);
      ctx.fillStyle = p.color;
      const s = p.size;
      ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
    }
  }

  private drawConfetti(ctx: CanvasRenderingContext2D, k: number, ox: number, oy: number) {
    for (const p of this.particles) {
      if (!p.confetti) continue;
      const fade = Math.min(1, p.life / 0.6);
      const c = Math.cos(p.rot) * k;
      const s = Math.sin(p.rot) * k;
      ctx.setTransform(c, s, -s, c, (p.x + ox) * k, (p.y + oy) * k);
      ctx.globalAlpha = fade;
      ctx.fillStyle = p.color;
      // Dönerken yamulan kâğıt hissi
      ctx.fillRect(-p.size / 2, (-p.size / 4) * Math.abs(Math.cos(p.rot * 1.7)), p.size, (p.size / 2) * Math.abs(Math.cos(p.rot * 1.7)) + 0.6);
    }
    ctx.setTransform(k, 0, 0, k, ox * k, oy * k);
  }
}
