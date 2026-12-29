/**
 * 心愿符“化烟”动画：Canvas 2D 绘制纸张、竖排心愿、不规则燃烧边缘、
 * 烟与火星粒子。没有任何真实符箓图形或宗教符咒，仅是一张虚拟心愿笺。
 */

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  kind: 'ember' | 'smoke' | 'ash';
  hue: number;
}

export interface TalismanBurnOptions {
  text: string;
  canvas: HTMLCanvasElement;
  onDone?: () => void;
}

export interface TalismanBurnController {
  stop: () => void;
  skip: () => void;
}

const LOGICAL_W = 520;
const LOGICAL_H = 840;
const PAPER = { x: 120, y: 128, w: 280, h: 580 };

function easeInOut(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
}

function seeded(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0xffffffff;
  };
}

function layoutColumns(text: string): string[] {
  const chars = Array.from(text.trim().replace(/\s+/g, ' '));
  const columns: string[] = [];
  const maxRows = 11;
  for (let i = 0; i < chars.length && columns.length < 3; i += maxRows) {
    columns.push(chars.slice(i, i + maxRows).join(''));
  }
  return columns;
}

function drawPaper(scale: number, text: string): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = LOGICAL_W * scale;
  canvas.height = LOGICAL_H * scale;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  ctx.scale(scale, scale);

  const { x, y, w, h } = PAPER;
  const rand = seeded(20261228);

  // 纸张投影
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, .55)';
  ctx.shadowBlur = 38;
  ctx.shadowOffsetY = 18;
  ctx.fillStyle = '#ead9b8';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 5);
  ctx.fill();
  ctx.restore();

  // 纸面底色
  const paperGradient = ctx.createLinearGradient(x, y, x + w, y + h);
  paperGradient.addColorStop(0, '#f5ead3');
  paperGradient.addColorStop(0.48, '#ead6b2');
  paperGradient.addColorStop(1, '#d9be92');
  ctx.fillStyle = paperGradient;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 5);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 5);
  ctx.clip();

  // 纸纤维与做旧斑点
  for (let i = 0; i < 150; i += 1) {
    const px = x + rand() * w;
    const py = y + rand() * h;
    const length = 4 + rand() * 20;
    ctx.strokeStyle = `rgba(120, 88, 45, ${0.035 + rand() * 0.05})`;
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + length, py + (rand() - 0.5) * 3);
    ctx.stroke();
  }
  for (let i = 0; i < 42; i += 1) {
    const px = x + rand() * w;
    const py = y + rand() * h;
    ctx.fillStyle = `rgba(95, 62, 28, ${0.025 + rand() * 0.05})`;
    ctx.beginPath();
    ctx.arc(px, py, 1 + rand() * 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // 四周暗角
  const vignette = ctx.createRadialGradient(x + w / 2, y + h / 2, 80, x + w / 2, y + h / 2, 360);
  vignette.addColorStop(0, 'rgba(70, 40, 14, 0)');
  vignette.addColorStop(1, 'rgba(70, 40, 14, .24)');
  ctx.fillStyle = vignette;
  ctx.fillRect(x, y, w, h);

  // 细朱砂边框
  const ink = '#9e3e2a';
  ctx.strokeStyle = 'rgba(158, 62, 42, .6)';
  ctx.lineWidth = 1.4;
  ctx.strokeRect(x + 17, y + 17, w - 34, h - 34);
  ctx.strokeStyle = 'rgba(158, 62, 42, .26)';
  ctx.lineWidth = 0.8;
  ctx.strokeRect(x + 23, y + 23, w - 46, h - 46);

  // 顶部小印
  ctx.fillStyle = '#a6432e';
  ctx.beginPath();
  ctx.roundRect(LOGICAL_W / 2 - 19, y + 38, 38, 38, 5);
  ctx.fill();
  ctx.fillStyle = '#f5e8cf';
  ctx.font = '600 24px "Noto Serif SC", "STSong", "SimSun", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('念', LOGICAL_W / 2, y + 58);

  // 竖排心愿，自右向左
  const columns = layoutColumns(text);
  const xs = columns.map((_, index) => LOGICAL_W / 2 + ((columns.length - 1) / 2 - index) * 46);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  columns.forEach((column, columnIndex) => {
    const chars = Array.from(column);
    chars.forEach((char, rowIndex) => {
      const px = xs[columnIndex];
      const py = y + 128 + rowIndex * 37;
      const isPunctuation = /[，。、；：！？…,.!?;:]/.test(char);
      ctx.save();
      ctx.translate(px, py);
      if (isPunctuation) ctx.translate(9, -7);
      ctx.fillStyle = '#2c2118';
      ctx.font = `${isPunctuation ? 23 : 29}px "STKaiti", "KaiTi", "Noto Serif SC", "STSong", serif`;
      ctx.fillText(char, 0, 0);
      ctx.restore();
    });
  });

  // 底部落款
  ctx.fillStyle = 'rgba(92, 62, 36, .68)';
  ctx.font = '12px "Noto Serif SC", "SimSun", serif';
  ctx.fillText('一 念 · 心 愿 笺', LOGICAL_W / 2, y + h - 34);

  ctx.restore();
  return canvas;
}

export function playTalismanBurn({ text, canvas, onDone }: TalismanBurnOptions): TalismanBurnController {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = LOGICAL_W;
  const height = LOGICAL_H;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    onDone?.();
    return { stop: () => undefined, skip: () => undefined };
  }
  const paper = drawPaper(dpr, text);
  const frame = document.createElement('canvas');
  frame.width = width * dpr;
  frame.height = height * dpr;
  const frameCtx = frame.getContext('2d');

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duration = reduced ? 1500 : 6400;
  const particles: Particle[] = [];
  const boundaryNoise = (x: number, time: number): number => {
    return (
      Math.sin(x * 0.019 + 0.7) * 11 +
      Math.sin(x * 0.047 - 1.4) * 6 +
      Math.sin(x * 0.11 + time * 0.0009) * 3.5
    );
  };
  const paperBottom = PAPER.y + PAPER.h;
  const paperTop = PAPER.y;
  const frontAt = (raw: number): number => {
    const p = easeInOut(Math.min(Math.max(raw, 0), 1));
    return paperBottom + 62 - p * (PAPER.h + 142);
  };
  const boundaryAt = (x: number, front: number, time: number): number => {
    const centerBias = 1 + 0.22 * Math.cos((x - width / 2) / width * Math.PI);
    return front + boundaryNoise(x, time) * centerBias;
  };

  let raf = 0;
  let stopped = false;
  let doneTimer: number | null = null;
  let doneFired = false;
  let quickFinish = false;
  let last = performance.now();
  const start = last;
  let finishAt: number | null = null;

  const scheduleDone = (delay: number): void => {
    if (stopped || doneFired) return;
    if (doneTimer !== null) window.clearTimeout(doneTimer);
    doneTimer = window.setTimeout(() => {
      doneTimer = null;
      if (stopped) return;
      doneFired = true;
      onDone?.();
    }, delay);
  };

  const spawn = (x: number, y: number, front: number): void => {
    if (reduced) return;
    const r = Math.random();
    if (r < 0.28) {
      particles.push({
        x: x + (Math.random() - 0.5) * 14,
        y,
        vx: (Math.random() - 0.5) * 26,
        vy: -20 - Math.random() * 46,
        life: 0,
        maxLife: 0.8 + Math.random() * 1.5,
        size: 1 + Math.random() * 1.9,
        kind: 'ember',
        hue: 24 + Math.random() * 20,
      });
    } else if (r < 0.82) {
      particles.push({
        x: x + (Math.random() - 0.5) * 18,
        y: y + 4,
        vx: (Math.random() - 0.5) * 16 + Math.sin((y - front) * 0.04) * 8,
        vy: -30 - Math.random() * 38,
        life: 0,
        maxLife: 1.8 + Math.random() * 1.8,
        size: 8 + Math.random() * 15,
        kind: 'smoke',
        hue: 36,
      });
    } else {
      particles.push({
        x,
        y: y + 10,
        vx: (Math.random() - 0.5) * 24,
        vy: 40 + Math.random() * 55,
        life: 0,
        maxLife: 1.1 + Math.random() * 0.9,
        size: 1.6 + Math.random() * 2.2,
        kind: 'ash',
        hue: 30,
      });
    }
  };

  const draw = (now: number): void => {
    if (stopped) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const elapsed = now - start;
    const raw = finishAt !== null ? 1 : Math.min(elapsed / duration, 1);
    const front = frontAt(raw);
    const burning = raw < 1;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    // 柔和的背景暖光
    const halo = ctx.createRadialGradient(width / 2, height * 0.58, 20, width / 2, height * 0.58, 330);
    halo.addColorStop(0, burning ? 'rgba(224, 125, 55, .16)' : 'rgba(224, 125, 55, .05)');
    halo.addColorStop(1, 'rgba(224, 125, 55, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, width, height);

    if (frameCtx) {
      frameCtx.setTransform(1, 0, 0, 1, 0, 0);
      frameCtx.clearRect(0, 0, frame.width, frame.height);
      frameCtx.drawImage(paper, 0, 0);
      frameCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      frameCtx.globalCompositeOperation = 'destination-out';
      frameCtx.fillStyle = '#000';
      frameCtx.beginPath();
      frameCtx.moveTo(-20, height + 20);
      for (let x = -20; x <= width + 20; x += 6) {
        const y = boundaryAt(x, front, elapsed);
        frameCtx.lineTo(x, y);
      }
      frameCtx.lineTo(width + 20, height + 20);
      frameCtx.closePath();
      frameCtx.fill();
      frameCtx.globalCompositeOperation = 'source-over';
      ctx.drawImage(frame, 0, 0, width, height);
    }

    // 烟与灰烬
    if (!reduced) {
      ctx.save();
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.kind === 'smoke') {
          p.vy -= 7 * dt;
          p.vx += Math.sin(p.y * 0.022 + now * 0.0006) * 18 * dt;
          const alpha = Math.sin((p.life / p.maxLife) * Math.PI) * 0.16;
          const radius = p.size * (0.6 + (p.life / p.maxLife) * 2);
          const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
          gradient.addColorStop(0, `rgba(220, 206, 185, ${alpha})`);
          gradient.addColorStop(0.55, `rgba(150, 150, 140, ${alpha * 0.45})`);
          gradient.addColorStop(1, 'rgba(120, 120, 112, 0)');
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'ember') {
          const fade = Math.max(0, 1 - p.life / p.maxLife);
          ctx.globalCompositeOperation = 'lighter';
          ctx.fillStyle = `hsla(${p.hue}, 100%, 62%, ${fade})`;
          ctx.shadowColor = `hsla(${p.hue}, 100%, 55%, ${fade * 0.9})`;
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (0.5 + fade * 0.5), 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.globalCompositeOperation = 'source-over';
        } else {
          const fade = Math.max(0, 1 - p.life / p.maxLife);
          ctx.fillStyle = `rgba(46, 40, 35, ${fade * 0.7})`;
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, p.size, p.size * 1.8, p.life * 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    // 燃烧边缘与火星
    if (burning && raw > 0.015) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      for (let pass = 0; pass < 2; pass += 1) {
        ctx.beginPath();
        for (let x = -10; x <= width + 10; x += 5) {
          const y = boundaryAt(x, front, elapsed);
          if (x === -10) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = pass === 0 ? 'rgba(255, 125, 42, .42)' : 'rgba(255, 220, 145, .92)';
        ctx.lineWidth = pass === 0 ? 9 : 2;
        ctx.shadowColor = 'rgba(255, 142, 50, .95)';
        ctx.shadowBlur = pass === 0 ? 30 : 12;
        ctx.stroke();
      }
      ctx.restore();

      if (!reduced) {
        for (let x = -8; x <= width + 8; x += 10) {
          if (Math.random() < 0.55) {
            spawn(x + Math.random() * 10, boundaryAt(x, front, elapsed), front);
          }
        }
      }
    }

    // 底部余烬柔光
    if (burning && raw > 0.01) {
      const glowY = Math.min(Math.max(front, paperTop), paperBottom);
      const glow = ctx.createRadialGradient(width / 2, glowY + 12, 0, width / 2, glowY + 12, 210);
      glow.addColorStop(0, 'rgba(255, 148, 64, .1)');
      glow.addColorStop(1, 'rgba(255, 148, 64, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);
    }

    if (raw >= 1) {
      if (finishAt === null) finishAt = now;
      if (!doneFired && doneTimer === null) {
        scheduleDone(quickFinish || reduced ? 200 : 1500);
      }
    }
    ctx.restore();
    raf = window.requestAnimationFrame(draw);
  };

  if (finishAt === null) {
    raf = window.requestAnimationFrame(draw);
  }

  return {
    stop: () => {
      stopped = true;
      window.cancelAnimationFrame(raf);
      if (doneTimer !== null) window.clearTimeout(doneTimer);
    },
    skip: () => {
      if (doneFired || stopped) return;
      quickFinish = true;
      finishAt = performance.now();
      scheduleDone(160);
    },
  };
}
