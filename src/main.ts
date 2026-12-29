import './styles.css';
import { chimeStyleForVenue, Soundscape, type SoundScene } from './audio';
import { getVenue, isPropId, isVenueId } from './data';
import { DialogManager } from './modal';
import { PAYMENT_MODE, processPayment } from './payment';
import { mountRitual, renderRitualHtml } from './rituals';
import { hasVisualLimit, Store, VISUAL_COUNT_LIMIT } from './store';
import { playTalismanBurn, type TalismanBurnController } from './talisman';
import type { PropDef, VenueDef, VenueId } from './types';
import {
  aboutDialogHtml,
  burnDialogHtml,
  checkoutDialogHtml,
  payingHtml,
  propsDialogHtml,
  talismanEditorHtml,
  wishesDialogHtml,
} from './views/dialogs';
import { renderHall, refreshAllScenes } from './views/hall';
import { renderHome } from './views/home';

type Route = { name: 'home' } | { name: 'hall'; venueId: VenueId };

const root = document.querySelector<HTMLDivElement>('#app');
const dialogEl = document.querySelector<HTMLDialogElement>('#app-dialog');
const toastRegion = document.querySelector<HTMLElement>('#toast-region');
if (!root || !dialogEl || !toastRegion) {
  throw new Error('一念初始化失败：页面缺少必要节点。');
}

const store = new Store();
const sound = new Soundscape();
const modal = new DialogManager(dialogEl);

let currentRoute: Route = { name: 'home' };
let currentVenueId: VenueId | null = null;
let pendingScroll: string | null = null;
let pageCleanup: (() => void) | null = null;
let expiryTimer: number | null = null;
let paymentSeq = 0;

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ------------------------------------------------------------------ */
/*  Routing                                                            */
/* ------------------------------------------------------------------ */

function parseRoute(): { route: Route; valid: boolean } {
  const raw = window.location.hash;
  if (!raw || raw === '#' || raw === '#/') return { route: { name: 'home' }, valid: true };
  const parts = raw.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (parts.length === 2 && parts[0] === 'hall' && isVenueId(parts[1])) {
    return { route: { name: 'hall', venueId: parts[1] }, valid: true };
  }
  return { route: { name: 'home' }, valid: false };
}

function sceneKey(): SoundScene {
  return currentRoute.name === 'hall' ? currentRoute.venueId : 'home';
}

function requireVenue(): VenueDef | null {
  if (!currentVenueId) return null;
  return getVenue(currentVenueId);
}

function syncWishCounters(): void {
  const count = store.wishCount;
  root!.querySelectorAll<HTMLElement>('[data-wish-count]').forEach((el) => {
    el.textContent = String(count);
    el.dataset.zero = String(count === 0);
    const button = el.closest('button');
    if (button) button.setAttribute('aria-label', `打开心愿笺，共 ${count} 条心愿`);
  });
}

function syncSoundButtons(): void {
  const on = store.state.sound;
  root!.querySelectorAll<HTMLButtonElement>('.sound-btn').forEach((button) => {
    button.classList.toggle('is-on', on);
    button.setAttribute('aria-pressed', String(on));
    button.setAttribute('aria-label', on ? '关闭环境声音' : '开启环境声音');
    button.title = on ? '关闭环境声音' : '开启环境声音';
  });
}

function clearExpiryTimer(): void {
  if (expiryTimer !== null) {
    window.clearTimeout(expiryTimer);
    expiryTimer = null;
  }
}

function scheduleExpiryRefresh(): void {
  clearExpiryTimer();
  if (currentRoute.name !== 'hall') return;
  const expiry = store.nextExpiry(currentRoute.venueId);
  if (!expiry) return;
  const delay = Math.max(80, Math.min(expiry - Date.now() + 100, 2_000_000_000));
  expiryTimer = window.setTimeout(() => {
    expiryTimer = null;
    store.tick();
    refreshAllScenes(root!, store.state);
    scheduleExpiryRefresh();
  }, delay);
}

function refreshCurrentScenes(): void {
  refreshAllScenes(root!, store.state);
}

function bindHome(): void {
  const header = root!.querySelector<HTMLElement>('[data-header]');
  if (!header) return;
  const controller = new AbortController();
  const onScroll = (): void => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true, signal: controller.signal });
  onScroll();
  pageCleanup = () => controller.abort();
}

function scrollToSection(id: string): void {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({
    behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
    block: 'start',
  });
}

function handleScrollRequest(id: string): void {
  if (!id) return;
  if (currentRoute.name === 'home') {
    scrollToSection(id);
  } else {
    pendingScroll = id;
    window.location.hash = '#/';
  }
}

interface RenderOptions {
  initial?: boolean;
  preserveScroll?: boolean;
}

function renderRoute(options: RenderOptions = {}): void {
  const { route, valid } = parseRoute();
  if (!valid) {
    window.history.replaceState(null, '', '#/');
  }

  pageCleanup?.();
  pageCleanup = null;
  clearExpiryTimer();
  if (modal.isOpen) modal.close();

  currentRoute = route;
  currentVenueId = route.name === 'hall' ? route.venueId : null;
  document.body.dataset.route = route.name;
  if (route.name === 'hall') {
    document.body.dataset.venue = route.venueId;
  } else {
    delete document.body.dataset.venue;
  }

  if (route.name === 'home') {
    root!.innerHTML = renderHome(store.state);
    document.title = '一念 · 把心愿，轻轻放下';
    bindHome();
  } else {
    const venue = getVenue(route.venueId);
    root!.innerHTML = renderHall(venue, store.state);
    document.title = `${venue.name} · ${venue.title}｜一念`;
    scheduleExpiryRefresh();
  }

  refreshCurrentScenes();
  syncWishCounters();
  syncSoundButtons();
  sound.setScene(sceneKey());

  if (!options.preserveScroll) {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }

  const jump = pendingScroll;
  pendingScroll = null;
  if (jump) {
    window.requestAnimationFrame(() => {
      scrollToSection(jump);
    });
  }

  if (!options.initial) {
    window.requestAnimationFrame(() => {
      root!.querySelector<HTMLElement>('#main-content')?.focus({ preventScroll: true });
    });
  }
}

/* ------------------------------------------------------------------ */
/*  Toast                                                              */
/* ------------------------------------------------------------------ */

interface ToastOptions {
  actionLabel?: string;
  onAction?: () => void;
  duration?: number;
}

function showToast(message: string, options: ToastOptions = {}): void {
  const region = modal.isOpen
    ? dialogEl!.querySelector<HTMLElement>('.dialog-toast-region')
    : toastRegion;
  if (!region) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  const text = document.createElement('span');
  text.textContent = message;
  toast.append(text);

  let timer = 0;
  const dismiss = (): void => {
    window.clearTimeout(timer);
    toast.classList.add('is-leaving');
    window.setTimeout(() => toast.remove(), 240);
  };

  if (options.actionLabel && options.onAction) {
    const action = document.createElement('button');
    action.type = 'button';
    action.className = 'toast-action';
    action.textContent = options.actionLabel;
    action.addEventListener('click', () => {
      options.onAction?.();
      dismiss();
    });
    toast.append(action);
  }

  region.append(toast);
  while (region.children.length > 3) {
    region.firstElementChild?.remove();
  }
  timer = window.setTimeout(dismiss, options.duration ?? (options.actionLabel ? 6000 : 3200));
}

/* ------------------------------------------------------------------ */
/*  Sound                                                              */
/* ------------------------------------------------------------------ */

async function toggleSound(): Promise<void> {
  const target = !store.state.sound;
  if (!target) {
    sound.disable();
    store.setSound(false);
  } else {
    await sound.enable(sceneKey());
    store.setSound(true);
  }
  syncSoundButtons();
}

function kickAudioFromGesture(): void {
  if (store.state.sound && !sound.enabled) {
    void sound.enable(sceneKey()).then(() => syncSoundButtons());
  }
}

/* ------------------------------------------------------------------ */
/*  Props, payment, talisman                                           */
/* ------------------------------------------------------------------ */

function successMessage(prop: PropDef): string {
  switch (prop.id) {
    case 'free-incense':
      return '清香已点燃 · 约 3 分钟';
    case 'premium-incense':
      return '沉香已点燃 · 约 5 分钟';
    case 'lotus-lamp':
    case 'long-life-lamp':
      return `${prop.name}已点亮 · 七日内有效`;
    case 'prayer-candle':
      return '祈祷烛已点亮 · 二十四小时内有效';
    case 'lily':
      return '百合花已摆上 · 七日内有效';
    case 'river-lantern':
      return '河灯已放入水面 · 七日内有效';
    default:
      return `${prop.name}已生效`;
  }
}

function activateFreeProp(venue: VenueDef, prop: PropDef): void {
  store.addOffering(venue.id, prop, 'free', 0);
  refreshCurrentScenes();
  scheduleExpiryRefresh();
  modal.close();
  sound.chime(chimeStyleForVenue(venue.id), 0.45);
  showToast(successMessage(prop));
}

function openProps(): void {
  const venue = requireVenue();
  if (!venue) return;
  const controller = new AbortController();
  modal.open({
    label: `${venue.name} · 随心小物`,
    size: 'md',
    html: propsDialogHtml(venue),
    onMount: (contentRoot) => {
      contentRoot.addEventListener(
        'click',
        (event) => {
          const target = event.target as HTMLElement;
          const card = target.closest<HTMLButtonElement>('[data-prop]');
          if (!card) return;
          const propId = card.dataset.prop;
          if (!propId || !isPropId(propId)) return;
          const prop = venue.props.find((item) => item.id === propId);
          if (!prop) return;
          if (prop.free) {
            activateFreeProp(venue, prop);
          } else if (prop.animation === 'talisman') {
            openTalismanEditor('');
          } else {
            openCheckout(venue, prop);
          }
        },
        { signal: controller.signal },
      );
      return () => controller.abort();
    },
  });
}

interface CheckoutOptions {
  talismanText?: string;
  back?: () => void;
}

function openCheckout(venue: VenueDef, prop: PropDef, options: CheckoutOptions = {}): void {
  const controller = new AbortController();
  const atLimit =
    hasVisualLimit(prop.id) && store.activeCount(venue.id, prop.id) >= VISUAL_COUNT_LIMIT;
  modal.open({
    label: `确认心意 · ${prop.name}`,
    size: 'sm',
    html: checkoutDialogHtml(venue, prop, { atLimit }),
    onMount: (contentRoot) => {
      contentRoot.addEventListener(
        'click',
        (event) => {
          const target = event.target as HTMLElement;
          if (target.closest('[data-back-props]')) {
            (options.back ?? openProps)();
            return;
          }
          if (target.closest('[data-pay]')) {
            void handlePay(venue, prop, options);
          }
        },
        { signal: controller.signal },
      );
      return () => controller.abort();
    },
  });
}

async function handlePay(venue: VenueDef, prop: PropDef, options: CheckoutOptions): Promise<void> {
  const seq = ++paymentSeq;
  modal.open({
    label: '正在点亮',
    size: 'sm',
    html: payingHtml(venue, prop),
    onClose: () => {
      paymentSeq += 1;
    },
  });

  const outcome = await processPayment(prop);
  if (seq !== paymentSeq || !modal.isOpen) return;

  if (!outcome.ok) {
    modal.close();
    showToast(outcome.message ?? '支付未完成，请稍后再试。');
    return;
  }

  if (prop.oneTime && options.talismanText) {
    openBurn(venue, prop, options.talismanText);
    return;
  }

  if (prop.oneTime) {
    modal.close();
    return;
  }

  store.addOffering(
    venue.id,
    prop,
    PAYMENT_MODE === 'demo' ? 'demo' : 'live',
    prop.price,
  );
  refreshCurrentScenes();
  scheduleExpiryRefresh();
  modal.close();
  sound.chime(chimeStyleForVenue(venue.id), 0.6);
  showToast(successMessage(prop));
}

function openTalismanEditor(draft = ''): void {
  const venue = requireVenue();
  if (!venue) return;
  const prop = venue.props.find((item) => item.animation === 'talisman');
  if (!prop) return;
  const controller = new AbortController();
  const { signal } = controller;

  modal.open({
    label: `${venue.name} · 心愿符`,
    size: 'lg',
    html: talismanEditorHtml(venue, draft),
    onMount: (contentRoot) => {
      const textarea = contentRoot.querySelector<HTMLTextAreaElement>('[data-talisman-input]')!;
      const preview = contentRoot.querySelector<HTMLElement>('[data-preview-text]')!;
      const counter = contentRoot.querySelector<HTMLElement>('[data-talisman-count]')!;
      const nextBtn = contentRoot.querySelector<HTMLButtonElement>('[data-talisman-next]')!;

      const sync = (): void => {
        const normalized = textarea.value.replace(/[\r\n]+/g, ' ');
        if (normalized !== textarea.value) textarea.value = normalized;
        let chars = Array.from(textarea.value);
        if (chars.length > 24) {
          chars = chars.slice(0, 24);
          textarea.value = chars.join('');
        }
        preview.textContent = textarea.value;
        counter.textContent = `${chars.length} / 24`;
        nextBtn.disabled = textarea.value.trim().length === 0;
      };

      textarea.addEventListener('input', sync, { signal });
      contentRoot.querySelectorAll<HTMLButtonElement>('[data-talisman-chip]').forEach((chip) => {
        chip.addEventListener(
          'click',
          () => {
            const text = chip.dataset.talismanChip ?? '';
            if (!text) return;
            const current = textarea.value.trim();
            let next = current;
            if (!current) next = text;
            else if (!current.includes(text)) {
              const joined = `${current}，${text}`;
              if (Array.from(joined).length <= 24) next = joined;
            }
            textarea.value = next;
            sync();
            textarea.focus({ preventScroll: true });
            textarea.setSelectionRange(next.length, next.length);
          },
          { signal },
        );
      });

      contentRoot.querySelector<HTMLElement>('[data-back-props]')?.addEventListener(
        'click',
        () => openProps(),
        { signal },
      );

      nextBtn.addEventListener(
        'click',
        () => {
          const text = textarea.value.trim();
          if (!text) return;
          openCheckout(venue, prop, {
            talismanText: text,
            back: () => openTalismanEditor(text),
          });
        },
        { signal },
      );

      sync();
      return () => controller.abort();
    },
  });
}

function openBurn(venue: VenueDef, prop: PropDef, text: string): void {
  const controller = new AbortController();
  let burn: TalismanBurnController | null = null;
  modal.open({
    label: `${venue.name} · 心愿化烟`,
    size: 'effect',
    html: burnDialogHtml(venue, text),
    onMount: (contentRoot) => {
      const canvas = contentRoot.querySelector<HTMLCanvasElement>('[data-burn-canvas]')!;
      const stage = contentRoot.querySelector<HTMLElement>('.burn-stage')!;
      const actions = contentRoot.querySelector<HTMLElement>('[data-burn-actions]')!;
      const caption = contentRoot.querySelector<HTMLElement>('[data-burn-caption]')!;
      const skip = contentRoot.querySelector<HTMLButtonElement>('[data-burn-skip]')!;
      const save = contentRoot.querySelector<HTMLButtonElement>('[data-burn-save]')!;
      const saved = contentRoot.querySelector<HTMLElement>('[data-burn-saved]')!;
      let completed = false;
      let savedOnce = false;

      const showDone = (): void => {
        if (completed) return;
        completed = true;
        stage.hidden = true;
        actions.hidden = false;
        caption.hidden = true;
        skip.hidden = true;
        const doneLine = actions.querySelector<HTMLElement>('.burn-done');
        if (doneLine) {
          doneLine.setAttribute('tabindex', '-1');
          doneLine.focus({ preventScroll: true });
        }
      };

      burn = playTalismanBurn({ text, canvas, onDone: showDone });
      skip.addEventListener('click', () => burn?.skip(), { signal: controller.signal });
      save.addEventListener(
        'click',
        () => {
          if (savedOnce) return;
          store.addWish(text, venue.id);
          savedOnce = true;
          save.hidden = true;
          saved.hidden = false;
          syncWishCounters();
        },
        { signal: controller.signal },
      );
      sound.chime(chimeStyleForVenue(venue.id), 0.4);

      return () => {
        controller.abort();
        burn?.stop();
      };
    },
  });
}

/* ------------------------------------------------------------------ */
/*  Rituals                                                            */
/* ------------------------------------------------------------------ */

function openRitual(ritualId: string): void {
  const venue = requireVenue();
  if (!venue) return;
  const ritual = venue.rituals.find((item) => item.id === ritualId);
  if (!ritual) return;
  modal.open({
    label: `${venue.name} · ${ritual.label}`,
    size: ritual.id === 'pray' ? 'md' : 'sm',
    html: renderRitualHtml(venue, ritual),
    onMount: (contentRoot) =>
      mountRitual(contentRoot, {
        venue,
        ritual,
        store,
        sound,
        openWishesAfterClose: () => openWishes(),
      }),
  });
}

/* ------------------------------------------------------------------ */
/*  Wishes & about                                                     */
/* ------------------------------------------------------------------ */

function openWishes(): void {
  syncWishCounters();
  const controller = new AbortController();
  modal.open({
    label: '心愿笺',
    size: 'wish',
    html: wishesDialogHtml(store.state),
    onMount: (contentRoot) => {
      contentRoot.addEventListener(
        'click',
        (event) => {
          const target = event.target as HTMLElement;
          const deleteBtn = target.closest<HTMLElement>('[data-delete-wish]');
          if (deleteBtn) {
            const id = deleteBtn.dataset.deleteWish;
            if (!id) return;
            const removed = store.deleteWish(id);
            if (!removed) return;
            syncWishCounters();
            openWishes();
            showToast('已删除这句心愿', {
              actionLabel: '撤销',
              onAction: () => {
                store.restoreWish(removed.wish, removed.index);
                syncWishCounters();
                if (modal.isOpen && dialogEl!.dataset.size === 'wish') openWishes();
              },
            });
            return;
          }
          if (target.closest('[data-empty-go]')) {
            modal.close();
            if (currentRoute.name === 'home') {
              scrollToSection('venues');
            } else {
              pendingScroll = 'venues';
              window.location.hash = '#/';
            }
          }
        },
        { signal: controller.signal },
      );
      return () => controller.abort();
    },
  });
}

function openAbout(): void {
  const controller = new AbortController();
  modal.open({
    label: '关于一念与隐私说明',
    size: 'md',
    html: aboutDialogHtml(store.state),
    onMount: (contentRoot) => {
      contentRoot.querySelector<HTMLElement>('[data-clear-data]')?.addEventListener(
        'click',
        () => {
          const confirmed = window.confirm(
            '这会清除这台设备上的全部心愿、练习记录和道具状态，且无法恢复。继续吗？',
          );
          if (!confirmed) return;
          store.resetAll();
          sound.disable();
          modal.close();
          syncSoundButtons();
          syncWishCounters();
          refreshAllScenes(root!, store.state);
          showToast('已清除这台设备上的全部记录');
        },
        { signal: controller.signal },
      );
      return () => controller.abort();
    },
  });
}

/* ------------------------------------------------------------------ */
/*  Global events & boot                                               */
/* ------------------------------------------------------------------ */

function handleGlobalClick(event: MouseEvent): void {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const skip = target.closest<HTMLElement>('[data-skip]');
  if (skip) {
    event.preventDefault();
    const main = root!.querySelector<HTMLElement>('#main-content');
    main?.focus({ preventScroll: true });
    main?.scrollIntoView({ block: 'start' });
    return;
  }

  const scrollEl = target.closest<HTMLElement>('[data-scroll]');
  if (scrollEl) {
    event.preventDefault();
    handleScrollRequest(scrollEl.dataset.scroll ?? '');
    return;
  }

  const actionEl = target.closest<HTMLElement>('[data-action]');
  if (actionEl) {
    const action = actionEl.dataset.action;
    if (action === 'open-wishes') {
      event.preventDefault();
      openWishes();
      return;
    }
    if (action === 'open-about') {
      event.preventDefault();
      openAbout();
      return;
    }
    if (action === 'toggle-sound') {
      event.preventDefault();
      void toggleSound();
      return;
    }
    if (action === 'open-props') {
      event.preventDefault();
      openProps();
      return;
    }
  }

  const ritualEl = target.closest<HTMLElement>('[data-ritual]');
  if (ritualEl) {
    event.preventDefault();
    openRitual(ritualEl.dataset.ritual ?? '');
  }
}

function init(): void {
  document.documentElement.classList.add('js');
  store.subscribe(() => syncWishCounters());

  document.addEventListener('click', handleGlobalClick);
  window.addEventListener('hashchange', () => renderRoute({ initial: false }));
  document.addEventListener('pointerdown', kickAudioFromGesture, {
    capture: true,
    passive: true,
  });
  document.addEventListener('keydown', kickAudioFromGesture, { capture: true });

  renderRoute({ initial: true });
}

init();
