import type { AppState, Offering, PropDef, PropId, VenueId, Wish } from './types';

const STORAGE_KEY = 'yinian:v1';
export const VISUAL_COUNT_LIMIT = 3;
const MAX_WISHES = 120;

const VISUAL_PROPS: ReadonlySet<PropId> = new Set([
  'lotus-lamp',
  'long-life-lamp',
  'prayer-candle',
  'lily',
  'river-lantern',
]);

export function hasVisualLimit(propId: PropId): boolean {
  return VISUAL_PROPS.has(propId);
}

function initialState(): AppState {
  return {
    version: 1,
    sound: false,
    wishes: [],
    offerings: [],
    stats: { calmSeconds: 0, sessions: 0, bows: 0, prayers: 0 },
  };
}

function numberOr(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function loadState(): AppState {
  const base = initialState();
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return base;
  }
  if (!raw) return base;
  try {
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const wishes = Array.isArray(parsed.wishes)
      ? parsed.wishes
          .filter(
            (wish): wish is Wish =>
              Boolean(wish) &&
              typeof wish.id === 'string' &&
              typeof wish.text === 'string' &&
              typeof wish.createdAt === 'number' &&
              Number.isFinite(wish.createdAt),
          )
          .map((wish) => ({ ...wish, text: wish.text.slice(0, 120) }))
      : [];
    const offerings = Array.isArray(parsed.offerings)
      ? parsed.offerings.filter(
          (item): item is Offering =>
            Boolean(item) &&
            typeof item.id === 'string' &&
            typeof item.propId === 'string' &&
            typeof item.venueId === 'string' &&
            typeof item.expiresAt === 'number',
        )
      : [];
    return {
      version: 1,
      sound: Boolean(parsed.sound),
      wishes,
      offerings,
      stats: {
        calmSeconds: numberOr(parsed.stats?.calmSeconds, 0),
        sessions: numberOr(parsed.stats?.sessions, 0),
        bows: numberOr(parsed.stats?.bows, 0),
        prayers: numberOr(parsed.stats?.prayers, 0),
      },
    };
  } catch {
    return base;
  }
}

function makeId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export class Store {
  state: AppState;
  persistAvailable = true;
  private listeners = new Set<() => void>();

  constructor() {
    this.state = loadState();
    if (this.pruneOfferings()) this.persist();
  }

  private persist(): void {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      this.persistAvailable = true;
    } catch {
      this.persistAvailable = false;
    }
    this.emit();
  }

  private emit(): void {
    this.listeners.forEach((listener) => listener());
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  setSound(enabled: boolean): void {
    this.state.sound = enabled;
    this.persist();
  }

  get wishCount(): number {
    return this.state.wishes.length;
  }

  addWish(text: string, venueId: VenueId): Wish {
    const wish: Wish = {
      id: makeId(),
      text: text.trim().slice(0, 120),
      venueId,
      createdAt: Date.now(),
    };
    this.state.wishes.unshift(wish);
    if (this.state.wishes.length > MAX_WISHES) {
      this.state.wishes = this.state.wishes.slice(0, MAX_WISHES);
    }
    this.persist();
    return wish;
  }

  deleteWish(id: string): { wish: Wish; index: number } | null {
    const index = this.state.wishes.findIndex((wish) => wish.id === id);
    if (index < 0) return null;
    const [wish] = this.state.wishes.splice(index, 1);
    this.persist();
    return { wish, index };
  }

  restoreWish(wish: Wish, index: number): void {
    if (this.state.wishes.some((item) => item.id === wish.id)) return;
    const safeIndex = Math.min(Math.max(index, 0), this.state.wishes.length);
    this.state.wishes.splice(safeIndex, 0, wish);
    this.persist();
  }

  addCalm(seconds: number, completedSession: boolean): void {
    this.state.stats.calmSeconds += Math.max(0, Math.round(seconds));
    if (completedSession) this.state.stats.sessions += 1;
    this.persist();
  }

  addBow(): void {
    this.state.stats.bows += 1;
    this.persist();
  }

  addPrayer(): void {
    this.state.stats.prayers += 1;
    this.persist();
  }

  pruneOfferings(now = Date.now()): boolean {
    const before = this.state.offerings.length;
    this.state.offerings = this.state.offerings.filter(
      (offering) => offering.expiresAt > now,
    );
    return before !== this.state.offerings.length;
  }

  /** 定时清理过期道具并落盘，供场景到期刷新使用。 */
  tick(now = Date.now()): boolean {
    const changed = this.pruneOfferings(now);
    if (changed) this.persist();
    return changed;
  }

  activeOfferings(venueId: VenueId, propId: PropId, now = Date.now()): Offering[] {
    return this.state.offerings
      .filter(
        (offering) =>
          offering.venueId === venueId &&
          offering.propId === propId &&
          offering.expiresAt > now,
      )
      .sort((a, b) => a.expiresAt - b.expiresAt);
  }

  activeCount(venueId: VenueId, propId: PropId, now = Date.now()): number {
    return this.activeOfferings(venueId, propId, now).length;
  }

  nextExpiry(venueId: VenueId, now = Date.now()): number | null {
    const expiries = this.state.offerings
      .filter((offering) => offering.venueId === venueId && offering.expiresAt > now)
      .map((offering) => offering.expiresAt);
    return expiries.length ? Math.min(...expiries) : null;
  }

  /**
   * 演示道具发放。真实上线时应由服务端在支付验签成功后发放，不能信任客户端。
   */
  addOffering(
    venueId: VenueId,
    prop: PropDef,
    source: Offering['source'],
    amount: number,
    now = Date.now(),
  ): Offering | null {
    if (prop.oneTime || prop.durationMs <= 0) return null;
    this.pruneOfferings(now);
    const sameProp = this.activeOfferings(venueId, prop.id, now).sort(
      (a, b) => a.expiresAt - b.expiresAt,
    );

    if (VISUAL_PROPS.has(prop.id)) {
      if (sameProp.length >= VISUAL_COUNT_LIMIT) {
        // 界面会阻止第四件购买；这里作为服务边界兜底，不静默扣款或发放。
        return null;
      }
      const offering: Offering = {
        id: makeId(),
        venueId,
        propId: prop.id,
        createdAt: now,
        expiresAt: now + prop.durationMs,
        source,
        amount,
      };
      this.state.offerings.push(offering);
      this.persist();
      return offering;
    }

    // 香类在同一场景只保留一条正在燃烧的记录；再次点燃则顺延。
    const existing = sameProp[sameProp.length - 1];
    if (existing) {
      existing.expiresAt = Math.max(now, existing.expiresAt) + prop.durationMs;
      this.persist();
      return existing;
    }
    const offering: Offering = {
      id: makeId(),
      venueId,
      propId: prop.id,
      createdAt: now,
      expiresAt: now + prop.durationMs,
      source,
      amount,
    };
    this.state.offerings.push(offering);
    this.persist();
    return offering;
  }

  resetAll(): void {
    this.state = initialState();
    this.persistAvailable = true;
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      this.persistAvailable = false;
    }
    this.emit();
  }
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function formatDateTime(timestamp: number): string {
  const date = new Date(timestamp);
  const pad = (value: number) => value.toString().padStart(2, '0');
  return `${date.getFullYear()}.${pad(date.getMonth() + 1)}.${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function calmMinutes(seconds: number): string {
  if (seconds < 60) return '不到 1';
  return Math.round(seconds / 60).toString();
}

export function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || target.isContentEditable;
}
