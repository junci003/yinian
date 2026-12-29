import type { BreathConfig, HoldConfig, PrayConfig, RitualDef, SitConfig, VenueDef } from './types';
import type { Soundscape } from './audio';
import { chimeStyleForVenue } from './audio';
import { escapeHtml, type Store } from './store';
import { icon } from './icons';

export interface RitualDeps {
  venue: VenueDef;
  ritual: RitualDef;
  store: Store;
  sound: Soundscape;
  openWishesAfterClose: () => void;
}

type Cleanup = () => void;

const MAX_WISH_LENGTH = 120;

function formatMMSS(totalSeconds: number): string {
  const safe = Math.max(0, Math.ceil(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function formatDuration(seconds: number): string {
  if (seconds < 60) return `${Math.max(1, Math.round(seconds))} 秒`;
  return `${Math.max(1, Math.round(seconds / 60))} 分钟`;
}

function chimeStyle(venue: VenueDef) {
  return chimeStyleForVenue(venue.id);
}

function ritualHeader(venue: VenueDef, label: string): string {
  return `<header class="ritual-top">
    <p class="eyebrow">${venue.name} · ${label}</p>
    <button type="button" class="icon-btn modal-close" data-close aria-label="关闭">${icon('close')}</button>
  </header>`;
}

function breathVisual(word = '息'): string {
  return `<div class="breath-display" data-breath-display aria-hidden="true">
    <span class="breath-aura"></span>
    <span class="breath-orbit"></span>
    <span class="breath-core"></span>
    <span class="breath-word" data-breath-word>${word}</span>
  </div>`;
}

function donePhase(options: {
  eyebrow: string;
  title: string;
  copy: string;
  meta: string;
  primaryLabel: string;
  againLabel: string;
  extraButton?: string;
}): string {
  return `<div class="ritual-phase ritual-phase--done" data-phase="done" hidden>
    <div class="completion-mark">${icon('lotusLamp')}</div>
    <p class="eyebrow">${options.eyebrow}</p>
    <h2 class="ritual-done-title" data-done-title tabindex="-1">${options.title}</h2>
    <p class="ritual-lead" data-done-copy>${options.copy}</p>
    <p class="done-meta" data-done-meta>${options.meta}</p>
    ${options.extraButton ?? ''}
    <div class="ritual-actions ritual-actions--row">
      <button type="button" class="btn btn-primary" data-close>${options.primaryLabel}</button>
      <button type="button" class="btn btn-quiet" data-again>${options.againLabel}</button>
    </div>
  </div>`;
}

function bindPhaseSwitcher(root: HTMLElement) {
  const phases = Array.from(root.querySelectorAll<HTMLElement>('.ritual-phase'));
  return (phase: 'intro' | 'running' | 'done'): void => {
    root.dataset.phase = phase;
    phases.forEach((el) => {
      el.hidden = el.dataset.phase !== phase;
    });
  };
}

/* ------------------------------------------------------------------ */
/*  Timed sitting                                                      */
/* ------------------------------------------------------------------ */

function mountSit(root: HTMLElement, deps: RitualDeps, config: SitConfig): Cleanup {
  const { venue, ritual, store, sound } = deps;
  const controller = new AbortController();
  const { signal } = controller;
  const showPhase = bindPhaseSwitcher(root);
  const display = root.querySelector<HTMLElement>('[data-breath-display]')!;
  const breathWord = root.querySelector<HTMLElement>('[data-breath-word]')!;
  const timeEl = root.querySelector<HTMLElement>('[data-time]')!;
  const finishBtn = root.querySelector<HTMLButtonElement>('[data-finish]')!;
  const doneTitle = root.querySelector<HTMLElement>('[data-done-title]')!;
  const doneCopy = root.querySelector<HTMLElement>('[data-done-copy]')!;
  const doneMeta = root.querySelector<HTMLElement>('[data-done-meta]')!;
  const durationButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-duration]'));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let selectedSeconds = config.durations[0] ?? 60;
  let running = false;
  let raf = 0;
  let startedAt = 0;
  let totalMs = selectedSeconds * 1000;
  let lastSecond = -1;
  let lastWord = '';

  const resetBreath = (): void => {
    display.style.setProperty('--breath-scale', prefersReduced ? '1' : '0.86');
    breathWord.textContent = '息';
    lastWord = '息';
    lastSecond = -1;
    display.classList.remove('is-active');
  };

  durationButtons.forEach((button) => {
    button.addEventListener(
      'click',
      () => {
        if (running) return;
        selectedSeconds = Number(button.dataset.duration);
        durationButtons.forEach((item) => {
          const active = item === button;
          item.classList.toggle('is-selected', active);
          item.setAttribute('aria-pressed', String(active));
        });
      },
      { signal },
    );
  });

  const finish = (natural: boolean): void => {
    if (!running) return;
    running = false;
    window.cancelAnimationFrame(raf);
    display.classList.remove('is-active');
    const elapsedMs = Math.min(performance.now() - startedAt, totalMs);
    const elapsedSeconds = elapsedMs / 1000;
    store.addCalm(elapsedSeconds, natural || elapsedSeconds >= 5);
    doneTitle.textContent = config.doneTitle;
    doneCopy.textContent = !natural && elapsedSeconds < 15 ? config.doneCopyShort : config.doneCopy;
    doneMeta.textContent = `${ritual.label} · ${formatDuration(elapsedSeconds)}`;
    showPhase('done');
    sound.chime(chimeStyle(venue), 0.7);
    doneTitle.focus({ preventScroll: true });
  };

  const tick = (now: number): void => {
    if (!running) return;
    const elapsed = now - startedAt;
    const remaining = Math.max(0, totalMs - elapsed);
    const second = Math.ceil(remaining / 1000);
    if (second !== lastSecond) {
      timeEl.textContent = formatMMSS(second);
      lastSecond = second;
    }
    if (!prefersReduced) {
      const cycleMs = 10_000;
      const position = elapsed % cycleMs;
      const inhaling = position < 4000;
      const word = inhaling ? '吸气' : '呼气';
      if (word !== lastWord) {
        breathWord.textContent = word;
        lastWord = word;
      }
      const raw = inhaling ? position / 4000 : (position - 4000) / 6000;
      const eased = 0.5 - Math.cos(Math.PI * raw) / 2;
      const scale = inhaling ? 0.86 + 0.28 * eased : 1.14 - 0.28 * eased;
      display.style.setProperty('--breath-scale', scale.toFixed(3));
    }
    if (elapsed >= totalMs) {
      finish(true);
      return;
    }
    raf = window.requestAnimationFrame(tick);
  };

  root.querySelector<HTMLButtonElement>('[data-start]')?.addEventListener(
    'click',
    () => {
      if (running) return;
      running = true;
      startedAt = performance.now();
      totalMs = selectedSeconds * 1000;
      display.classList.add('is-active');
      showPhase('running');
      resetBreath();
      display.classList.add('is-active');
      timeEl.textContent = formatMMSS(selectedSeconds);
      finishBtn.focus({ preventScroll: true });
      sound.chime(chimeStyle(venue), 0.4);
      raf = window.requestAnimationFrame(tick);
    },
    { signal },
  );

  finishBtn.addEventListener('click', () => finish(false), { signal });
  root.querySelector<HTMLButtonElement>('[data-again]')?.addEventListener(
    'click',
    () => {
      resetBreath();
      showPhase('intro');
      root.querySelector<HTMLButtonElement>('[data-start]')?.focus({ preventScroll: true });
    },
    { signal },
  );

  resetBreath();
  return () => {
    running = false;
    window.cancelAnimationFrame(raf);
    controller.abort();
  };
}

/* ------------------------------------------------------------------ */
/*  Three breaths                                                      */
/* ------------------------------------------------------------------ */

function mountBreath(root: HTMLElement, deps: RitualDeps, config: BreathConfig): Cleanup {
  const { venue, ritual, store, sound } = deps;
  const controller = new AbortController();
  const { signal } = controller;
  const showPhase = bindPhaseSwitcher(root);
  const display = root.querySelector<HTMLElement>('[data-breath-display]')!;
  const breathWord = root.querySelector<HTMLElement>('[data-breath-word]')!;
  const timeEl = root.querySelector<HTMLElement>('[data-time]')!;
  const cycleEl = root.querySelector<HTMLElement>('[data-cycle]')!;
  const finishBtn = root.querySelector<HTMLButtonElement>('[data-finish]')!;
  const doneTitle = root.querySelector<HTMLElement>('[data-done-title]')!;
  const doneCopy = root.querySelector<HTMLElement>('[data-done-copy]')!;
  const doneMeta = root.querySelector<HTMLElement>('[data-done-meta]')!;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const inhaleMs = config.inhale * 1000;
  const exhaleMs = config.exhale * 1000;
  const cycleMs = inhaleMs + exhaleMs;
  const totalMs = cycleMs * config.cycles;
  let running = false;
  let raf = 0;
  let startedAt = 0;
  let lastSecond = -1;
  let lastWord = '';
  let lastCycle = -1;

  const resetBreath = (): void => {
    display.style.setProperty('--breath-scale', prefersReduced ? '1' : '0.86');
    breathWord.textContent = '息';
    lastWord = '息';
    lastSecond = -1;
    lastCycle = -1;
    cycleEl.textContent = `${config.cycles} 次呼吸 · 约 ${Math.round(totalMs / 1000)} 秒`;
  };

  const finish = (natural: boolean): void => {
    if (!running) return;
    running = false;
    window.cancelAnimationFrame(raf);
    display.classList.remove('is-active');
    const elapsedMs = Math.min(performance.now() - startedAt, totalMs);
    const elapsedSeconds = elapsedMs / 1000;
    const cyclesDone = natural ? config.cycles : Math.min(config.cycles, Math.floor(elapsedMs / cycleMs));
    store.addCalm(elapsedSeconds, natural || elapsedSeconds >= 5);
    doneTitle.textContent = config.doneTitle;
    doneCopy.textContent = !natural && elapsedSeconds < 5 ? '没关系，下一次准备好了再开始。' : config.doneCopy;
    doneMeta.textContent = natural
      ? `完成 ${config.cycles} 息 · ${formatDuration(elapsedSeconds)}`
      : `完成 ${cyclesDone} / ${config.cycles} 息 · ${formatDuration(elapsedSeconds)}`;
    showPhase('done');
    sound.chime(chimeStyle(venue), 0.7);
    doneTitle.focus({ preventScroll: true });
  };

  const tick = (now: number): void => {
    if (!running) return;
    const elapsed = now - startedAt;
    const second = Math.ceil(Math.max(0, totalMs - elapsed) / 1000);
    if (second !== lastSecond) {
      timeEl.textContent = formatMMSS(second);
      lastSecond = second;
    }
    const cycleIndex = Math.min(config.cycles, Math.floor(elapsed / cycleMs) + 1);
    const cyclePosition = elapsed % cycleMs;
    const inhaling = cyclePosition < inhaleMs;
    const word = inhaling ? '吸气' : '呼气';
    if (word !== lastWord) {
      breathWord.textContent = word;
      lastWord = word;
    }
    if (cycleIndex !== lastCycle) {
      cycleEl.textContent = `第 ${cycleIndex} 息 · 共 ${config.cycles} 息`;
      lastCycle = cycleIndex;
    }
    if (!prefersReduced) {
      const raw = inhaling ? cyclePosition / inhaleMs : (cyclePosition - inhaleMs) / exhaleMs;
      const eased = 0.5 - Math.cos(Math.PI * raw) / 2;
      const scale = inhaling ? 0.86 + 0.28 * eased : 1.14 - 0.28 * eased;
      display.style.setProperty('--breath-scale', scale.toFixed(3));
    }
    if (elapsed >= totalMs) {
      finish(true);
      return;
    }
    raf = window.requestAnimationFrame(tick);
  };

  root.querySelector<HTMLButtonElement>('[data-start]')?.addEventListener(
    'click',
    () => {
      if (running) return;
      running = true;
      startedAt = performance.now();
      showPhase('running');
      resetBreath();
      timeEl.textContent = formatMMSS(totalMs / 1000);
      finishBtn.focus({ preventScroll: true });
      sound.chime(chimeStyle(venue), 0.4);
      raf = window.requestAnimationFrame(tick);
    },
    { signal },
  );
  finishBtn.addEventListener('click', () => finish(false), { signal });
  root.querySelector<HTMLButtonElement>('[data-again]')?.addEventListener(
    'click',
    () => {
      resetBreath();
      showPhase('intro');
      root.querySelector<HTMLButtonElement>('[data-start]')?.focus({ preventScroll: true });
    },
    { signal },
  );

  resetBreath();
  return () => {
    running = false;
    window.cancelAnimationFrame(raf);
    controller.abort();
  };
}

/* ------------------------------------------------------------------ */
/*  Bow / kneel                                                        */
/* ------------------------------------------------------------------ */

function mountHold(root: HTMLElement, deps: RitualDeps, config: HoldConfig): Cleanup {
  const { venue, store, sound } = deps;
  const controller = new AbortController();
  const { signal } = controller;
  const showPhase = bindPhaseSwitcher(root);
  const enso = root.querySelector<HTMLElement>('[data-enso]')!;
  const progressCircle = root.querySelector<SVGCircleElement>('[data-progress]')!;
  const markEl = root.querySelector<HTMLElement>('[data-mark]')!;
  const promptEl = root.querySelector<HTMLElement>('[data-prompt]')!;
  const holdBtn = root.querySelector<HTMLButtonElement>('[data-hold]')!;
  const introPhase = root.querySelector<HTMLElement>('.ritual-phase[data-phase="intro"]')!;
  const donePhase = root.querySelector<HTMLElement>('.ritual-phase[data-phase="done"]')!;
  const doneTitle = root.querySelector<HTMLElement>('[data-done-title]')!;
  const doneCopy = root.querySelector<HTMLElement>('[data-done-copy]')!;
  const doneMeta = root.querySelector<HTMLElement>('[data-done-meta]')!;

  const circumference = 2 * Math.PI * 100;
  progressCircle.style.strokeDasharray = `${circumference}`;
  progressCircle.style.strokeDashoffset = `${circumference}`;

  let round = 0;
  let progress = 0;
  let holding = false;
  let cooldown = false;
  let holdStart = 0;
  let holdRaf = 0;
  let activePointerId: number | null = null;
  let ignoreClickUntil = 0;
  const timers: number[] = [];

  const addTimer = (callback: () => void, delay: number): void => {
    const timer = window.setTimeout(callback, delay);
    timers.push(timer);
  };

  const setProgress = (value: number): void => {
    progress = Math.min(Math.max(value, 0), 1);
    progressCircle.style.strokeDashoffset = `${circumference * (1 - progress)}`;
    enso.style.setProperty('--p', progress.toFixed(3));
  };

  const updateRoundUi = (): void => {
    markEl.textContent = config.centerMarks[round];
    promptEl.textContent = config.prompts[round];
    holdBtn.textContent = config.buttonLabels[round];
  };

  const finishAll = (): void => {
    promptEl.textContent = config.progressLabels[2];
    holdBtn.textContent = '礼毕';
    addTimer(() => {
      cooldown = false;
      doneTitle.textContent = config.doneTitle;
      doneCopy.textContent = config.doneCopy;
      doneMeta.textContent = config.progressLabels[2];
      root.dataset.phase = 'done';
      introPhase.hidden = true;
      donePhase.hidden = false;
      sound.chime(chimeStyle(venue), 0.6);
      doneTitle.focus({ preventScroll: true });
    }, 520);
  };

  const finishRound = (): void => {
    holding = false;
    cooldown = true;
    window.cancelAnimationFrame(holdRaf);
    holdBtn.classList.remove('is-holding');
    holdBtn.setAttribute('aria-pressed', 'false');
    holdBtn.disabled = true;
    setProgress(1);
    round += 1;
    store.addBow();
    sound.chime(chimeStyle(venue), 0.8);
    if (round >= 3) {
      finishAll();
      return;
    }
    promptEl.textContent = config.progressLabels[round - 1];
    holdBtn.textContent = '静一静…';
    addTimer(() => {
      cooldown = false;
      setProgress(0);
      holdBtn.disabled = false;
      updateRoundUi();
    }, 900);
  };

  const holdTick = (): void => {
    if (!holding) return;
    const elapsed = performance.now() - holdStart;
    const value = Math.min(elapsed / config.holdMs, 1);
    setProgress(value);
    if (value >= 1) {
      finishRound();
      return;
    }
    holdRaf = window.requestAnimationFrame(holdTick);
  };

  const beginHold = (): void => {
    if (holding || cooldown || round >= 3) return;
    holding = true;
    holdStart = performance.now();
    holdBtn.classList.add('is-holding');
    holdBtn.setAttribute('aria-pressed', 'true');
    holdRaf = window.requestAnimationFrame(holdTick);
  };

  const cancelHold = (): void => {
    if (!holding) return;
    holding = false;
    window.cancelAnimationFrame(holdRaf);
    holdBtn.classList.remove('is-holding');
    holdBtn.setAttribute('aria-pressed', 'false');
    setProgress(0);
  };

  holdBtn.addEventListener(
    'pointerdown',
    (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      if (cooldown || round >= 3) return;
      event.preventDefault();
      holdBtn.focus({ preventScroll: true });
      ignoreClickUntil = performance.now() + config.holdMs + 1200;
      activePointerId = event.pointerId;
      try {
        holdBtn.setPointerCapture(event.pointerId);
      } catch {
        // 某些浏览器或合成事件不支持捕获，不影响按住逻辑。
      }
      beginHold();
    },
    { signal },
  );

  const endPointerHold = (event: PointerEvent): void => {
    if (activePointerId !== event.pointerId) return;
    activePointerId = null;
    ignoreClickUntil = performance.now() + 450;
    cancelHold();
  };
  holdBtn.addEventListener('pointerup', endPointerHold, { signal });
  holdBtn.addEventListener('pointercancel', endPointerHold, { signal });
  holdBtn.addEventListener(
    'lostpointercapture',
    () => {
      cancelHold();
    },
    { signal },
  );

  holdBtn.addEventListener(
    'click',
    (event) => {
      // 键盘（空格/回车）与读屏会触发 detail === 0 的点击：降级为轻点完成一拜。
      if (event.detail !== 0) return;
      if (performance.now() <= ignoreClickUntil || holding || cooldown || round >= 3) return;
      ignoreClickUntil = performance.now() + 500;
      setProgress(1);
      finishRound();
    },
    { signal },
  );
  holdBtn.addEventListener('contextmenu', (event) => event.preventDefault(), { signal });

  root.querySelector<HTMLButtonElement>('[data-again]')?.addEventListener(
    'click',
    () => {
      timers.splice(0).forEach((timer) => window.clearTimeout(timer));
      round = 0;
      cooldown = false;
      holding = false;
      activePointerId = null;
      ignoreClickUntil = 0;
      holdBtn.disabled = false;
      progress = 0;
      setProgress(0);
      updateRoundUi();
      showPhase('intro');
      holdBtn.focus({ preventScroll: true });
    },
    { signal },
  );

  setProgress(0);
  return () => {
    holding = false;
    window.cancelAnimationFrame(holdRaf);
    timers.forEach((timer) => window.clearTimeout(timer));
    controller.abort();
  };
}

/* ------------------------------------------------------------------ */
/*  Pray / wish writing                                                */
/* ------------------------------------------------------------------ */

function mountPray(root: HTMLElement, deps: RitualDeps, config: PrayConfig): Cleanup {
  const { venue, store, sound } = deps;
  const controller = new AbortController();
  const { signal } = controller;
  const showPhase = bindPhaseSwitcher(root);
  const textarea = root.querySelector<HTMLTextAreaElement>('[data-pray-input]')!;
  const counter = root.querySelector<HTMLElement>('[data-char-count]')!;
  const submitBtn = root.querySelector<HTMLButtonElement>('[data-submit]')!;
  const saveCheckbox = root.querySelector<HTMLInputElement>('[data-save-wish]')!;
  const chips = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-chip]'));
  const doneTitle = root.querySelector<HTMLElement>('[data-done-title]')!;
  const doneCopy = root.querySelector<HTMLElement>('[data-done-copy]')!;
  const echo = root.querySelector<HTMLElement>('[data-wish-echo]')!;
  const saveState = root.querySelector<HTMLElement>('[data-save-state]')!;
  const saveNowBtn = root.querySelector<HTMLButtonElement>('[data-save-now]')!;
  const openWishesBtn = root.querySelector<HTMLButtonElement>('[data-open-wishes]')!;

  let submittedText = '';
  let saved = false;
  const submittedVenue = venue.id;

  const countChars = (value: string): number => Array.from(value).length;

  const updateInputState = (): void => {
    const length = countChars(textarea.value);
    counter.textContent = `${length} / ${MAX_WISH_LENGTH}`;
    submitBtn.disabled = textarea.value.trim().length === 0;
  };

  textarea.addEventListener('input', updateInputState, { signal });
  chips.forEach((chip) => {
    chip.addEventListener(
      'click',
      () => {
        const text = chip.dataset.chip ?? '';
        if (!text) return;
        const current = textarea.value.trim();
        if (!current) {
          textarea.value = text;
        } else if (!current.includes(text)) {
          const next = `${current}，${text}`;
          if (countChars(next) <= MAX_WISH_LENGTH) textarea.value = next;
        }
        textarea.focus({ preventScroll: true });
        textarea.setSelectionRange(textarea.value.length, textarea.value.length);
        updateInputState();
      },
      { signal },
    );
  });

  const enterDone = (): void => {
    submittedText = textarea.value.trim();
    if (!submittedText) return;
    if (saveCheckbox.checked) {
      store.addWish(submittedText, submittedVenue);
      saved = true;
    } else {
      saved = false;
    }
    store.addPrayer();
    sound.chime(chimeStyle(venue), 0.55);

    doneTitle.textContent = config.doneTitle;
    doneCopy.textContent = config.doneCopy;
    echo.textContent = submittedText;
    echo.hidden = false;
    saveNowBtn.hidden = saved;
    openWishesBtn.hidden = !saved;
    saveState.textContent = saved ? '已收进心愿笺 · 仅保存在这台设备' : '这句话没有被保存';
    showPhase('done');
    doneTitle.focus({ preventScroll: true });
  };

  submitBtn.addEventListener('click', enterDone, { signal });
  saveNowBtn.addEventListener(
    'click',
    () => {
      if (saved || !submittedText) return;
      store.addWish(submittedText, submittedVenue);
      saved = true;
      saveNowBtn.hidden = true;
      openWishesBtn.hidden = false;
      saveState.textContent = '已收进心愿笺 · 仅保存在这台设备';
    },
    { signal },
  );
  openWishesBtn.addEventListener('click', () => deps.openWishesAfterClose(), { signal });

  updateInputState();
  return () => controller.abort();
}

/* ------------------------------------------------------------------ */
/*  Builders                                                           */
/* ------------------------------------------------------------------ */

export function sitHtml(venue: VenueDef, ritual: Extract<RitualDef, { id: 'sit' }>): string {
  const config = ritual.config;
  return `<div class="ritual-view ritual-view--sit" data-phase="intro">
    ${ritualHeader(venue, ritual.label)}
    <div class="ritual-phase" data-phase="intro">
      ${breathVisual('息')}
      <h2 class="ritual-heading" tabindex="-1">${config.heading}</h2>
      <p class="ritual-lead">${config.lead}</p>
      <div class="duration-group" role="group" aria-label="选择时长">
        ${config.durations
          .map(
            (seconds, index) =>
              `<button type="button" class="duration-chip${index === 0 ? ' is-selected' : ''}" data-duration="${seconds}" aria-pressed="${index === 0}">${seconds / 60} 分钟</button>`,
          )
          .join('')}
      </div>
      <button type="button" class="btn btn-primary btn-wide" data-autofocus data-start>${config.buttonLabel}${icon('play')}</button>
      <p class="ritual-fineprint">不必盘腿，坐着或靠着都可以。任何不适，都可以随时停下。</p>
    </div>
    <div class="ritual-phase" data-phase="running" hidden>
      ${breathVisual('吸气')}
      <span class="cycle-label" data-cycle>跟着圆圈，慢慢呼吸</span>
      <div class="ritual-timer" role="timer"><span data-time>01:00</span></div>
      <p class="ritual-lead ritual-lead--small">不必坚持，舒服最重要。</p>
      <button type="button" class="btn btn-outline btn-wide" data-finish>轻触结束</button>
    </div>
    ${donePhase({
      eyebrow: `${venue.name} · ${ritual.label}`,
      title: config.doneTitle,
      copy: config.doneCopy,
      meta: `${ritual.label} · 1 分钟`,
      primaryLabel: `回到${venue.name}`,
      againLabel: '再坐一会儿',
    })}
  </div>`;
}

export function breathHtml(venue: VenueDef, ritual: Extract<RitualDef, { id: 'breath' }>): string {
  const config = ritual.config;
  const totalSeconds = config.cycles * (config.inhale + config.exhale);
  return `<div class="ritual-view ritual-view--breath" data-phase="intro">
    ${ritualHeader(venue, ritual.label)}
    <div class="ritual-phase" data-phase="intro">
      ${breathVisual('息')}
      <h2 class="ritual-heading" tabindex="-1">${config.heading}</h2>
      <p class="ritual-lead">${config.lead}</p>
      <p class="cycle-label cycle-label--intro" data-cycle>${config.cycles} 次呼吸 · 约 ${totalSeconds} 秒</p>
      <button type="button" class="btn btn-primary btn-wide" data-autofocus data-start>${config.buttonLabel}${icon('play')}</button>
      <p class="ritual-fineprint">无需屏息。如果感到不适，随时停下即可。</p>
    </div>
    <div class="ritual-phase" data-phase="running" hidden>
      ${breathVisual('吸气')}
      <span class="cycle-label" data-cycle>第 1 息 · 共 ${config.cycles} 息</span>
      <div class="ritual-timer" role="timer"><span data-time>${formatMMSS(totalSeconds)}</span></div>
      <button type="button" class="btn btn-outline btn-wide" data-finish>轻触结束</button>
    </div>
    ${donePhase({
      eyebrow: `${venue.name} · ${ritual.label}`,
      title: config.doneTitle,
      copy: config.doneCopy,
      meta: `${config.cycles} 次呼吸 · 约 ${totalSeconds} 秒`,
      primaryLabel: `回到${venue.name}`,
      againLabel: '再呼吸一次',
    })}
  </div>`;
}

export function holdHtml(venue: VenueDef, ritual: Extract<RitualDef, { id: 'bow' | 'kneel' }>): string {
  const config = ritual.config;
  const isKneel = config.style === 'kneel';
  const sealName = isKneel ? '光印' : '圆印';
  const circumference = 2 * Math.PI * 100;
  const holdText = (config.holdMs / 1000).toFixed(config.holdMs % 1000 === 0 ? 0 : 1);
  return `<div class="ritual-view ritual-view--hold ritual-view--${config.style}" data-phase="intro" style="--p:0">
    ${ritualHeader(venue, ritual.label)}
    <div class="ritual-phase" data-phase="intro">
      <p class="eyebrow hold-prompt" data-prompt aria-live="polite">${config.prompts[0]}</p>
      <h2 class="ritual-heading" tabindex="-1">${config.heading}</h2>
      <p class="ritual-lead">${config.lead}</p>
      <div class="enso" data-enso aria-hidden="true">
        <svg viewBox="0 0 240 240" focusable="false">
          <circle class="enso-track" cx="120" cy="120" r="100"/>
          <circle class="enso-progress" data-progress cx="120" cy="120" r="100" stroke-dasharray="${circumference}" stroke-dashoffset="${circumference}"/>
        </svg>
        <span class="enso-mark" data-mark>${config.centerMarks[0]}</span>
        <span class="enso-cross">${isKneel ? '✝' : ''}</span>
      </div>
      <button type="button" class="hold-btn" data-autofocus data-hold aria-label="${config.buttonLabels[0]}" aria-pressed="false" title="按住约 ${holdText} 秒；键盘或读屏可轻按一次完成一礼">${config.buttonLabels[0]}</button>
      <p class="ritual-fineprint">按住${sealName}约 ${holdText} 秒，等光环走完一周再缓缓起身。动作以舒适为宜，不必勉强。</p>
      <button type="button" class="text-link" data-close>静一静，稍后再来</button>
    </div>
    ${donePhase({
      eyebrow: `${venue.name} · ${ritual.label}`,
      title: config.doneTitle,
      copy: config.doneCopy,
      meta: config.progressLabels[2],
      primaryLabel: `回到${venue.name}`,
      againLabel: config.againLabel,
    })}
  </div>`;
}

export function prayHtml(venue: VenueDef, ritual: Extract<RitualDef, { id: 'pray' }>): string {
  const config = ritual.config;
  return `<div class="ritual-view ritual-view--pray" data-phase="intro">
    ${ritualHeader(venue, ritual.label)}
    <div class="ritual-phase" data-phase="intro">
      <h2 class="ritual-heading" tabindex="-1">${config.heading}</h2>
      <p class="ritual-lead">${config.lead}</p>
      <label class="sr-only" for="pray-input">${config.inputLabel}</label>
      <div class="pray-field">
        <textarea id="pray-input" data-pray-input rows="4" maxlength="${MAX_WISH_LENGTH}" placeholder="${config.placeholder}" aria-describedby="pray-privacy"></textarea>
        <div class="pray-field-foot">
          <span class="pray-whisper">${icon('lock')}只存在这台设备</span>
          <span class="pray-count" data-char-count>0 / ${MAX_WISH_LENGTH}</span>
        </div>
      </div>
      <div class="chip-label">不知道写什么，可以点一句：</div>
      <div class="pray-chips">
        ${config.chips.map((chip) => `<button type="button" class="pray-chip" data-chip="${escapeHtml(chip)}">${chip}</button>`).join('')}
      </div>
      <label class="wish-save">
        <input type="checkbox" data-save-wish checked>
        <span class="save-box" aria-hidden="true">${icon('check')}</span>
        <span class="save-text"><strong>收进我的心愿笺</strong><small id="pray-privacy">只保存在这台设备，不公开、不上传。取消勾选后，关闭页面就会消失。</small></span>
      </label>
      <button type="button" class="btn btn-primary btn-wide" data-submit disabled>${config.submitLabel}</button>
      <p class="ritual-fineprint">默默祈福即可，不必分享，也不必让任何人知道。</p>
    </div>
    <div class="ritual-phase ritual-phase--done" data-phase="done" hidden>
      <div class="completion-mark">${icon('quill')}</div>
      <p class="eyebrow">${venue.name} · ${ritual.label}</p>
      <h2 class="ritual-done-title" data-done-title tabindex="-1">${config.doneTitle}</h2>
      <p class="ritual-lead" data-done-copy>${config.doneCopy}</p>
      <blockquote class="wish-echo" data-wish-echo></blockquote>
      <p class="done-meta" data-save-state></p>
      <div class="ritual-actions ritual-actions--row">
        <button type="button" class="btn btn-primary" data-close>回到${venue.name}</button>
        <button type="button" class="btn btn-quiet" data-open-wishes hidden>看看心愿笺</button>
        <button type="button" class="btn btn-quiet" data-save-now hidden>收进心愿笺</button>
      </div>
    </div>
  </div>`;
}

export function mountRitual(root: HTMLElement, deps: RitualDeps): Cleanup {
  const { ritual } = deps;
  switch (ritual.id) {
    case 'sit':
      return mountSit(root, deps, ritual.config);
    case 'breath':
      return mountBreath(root, deps, ritual.config);
    case 'bow':
    case 'kneel':
      return mountHold(root, deps, ritual.config);
    case 'pray':
      return mountPray(root, deps, ritual.config);
    default:
      return () => undefined;
  }
}

export function renderRitualHtml(venue: VenueDef, ritual: RitualDef): string {
  switch (ritual.id) {
    case 'sit':
      return sitHtml(venue, ritual);
    case 'breath':
      return breathHtml(venue, ritual);
    case 'bow':
    case 'kneel':
      return holdHtml(venue, ritual);
    case 'pray':
      return prayHtml(venue, ritual);
    default:
      return '';
  }
}
