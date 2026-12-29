import type { IconName } from './icons';

export type VenueId = 'temple' | 'tao' | 'church' | 'quiet';

export type RitualId = 'sit' | 'bow' | 'kneel' | 'breath' | 'pray';

export type PropId =
  | 'free-incense'
  | 'premium-incense'
  | 'lotus-lamp'
  | 'wish-talisman'
  | 'long-life-lamp'
  | 'prayer-candle'
  | 'lily'
  | 'river-lantern';

export type PropAnimation =
  | 'incense'
  | 'premium-incense'
  | 'lotus-lamp'
  | 'talisman'
  | 'long-life-lamp'
  | 'prayer-candle'
  | 'lily'
  | 'river-lantern';

export interface SitConfig {
  heading: string;
  lead: string;
  buttonLabel: string;
  durations: number[];
  doneTitle: string;
  doneCopy: string;
  doneCopyShort: string;
}

export interface BreathConfig {
  heading: string;
  lead: string;
  buttonLabel: string;
  cycles: number;
  inhale: number;
  exhale: number;
  doneTitle: string;
  doneCopy: string;
}

export interface HoldConfig {
  style: 'bow' | 'kneel';
  heading: string;
  lead: string;
  holdMs: number;
  buttonLabels: [string, string, string];
  centerMarks: [string, string, string];
  prompts: [string, string, string];
  progressLabels: [string, string, string];
  doneTitle: string;
  doneCopy: string;
  againLabel: string;
}

export interface PrayConfig {
  heading: string;
  lead: string;
  inputLabel: string;
  placeholder: string;
  chips: string[];
  submitLabel: string;
  doneTitle: string;
  doneCopy: string;
}

interface RitualBase {
  label: string;
  hint: string;
  icon: IconName;
}

export type RitualDef =
  | (RitualBase & { id: 'sit'; config: SitConfig })
  | (RitualBase & { id: 'bow'; config: HoldConfig })
  | (RitualBase & { id: 'kneel'; config: HoldConfig })
  | (RitualBase & { id: 'breath'; config: BreathConfig })
  | (RitualBase & { id: 'pray'; config: PrayConfig });

export interface PropDef {
  id: PropId;
  name: string;
  price: number;
  priceText: string;
  durationMs: number;
  durationLabel: string;
  description: string;
  actionLabel: string;
  icon: IconName;
  animation: PropAnimation;
  free?: boolean;
  oneTime?: boolean;
  badge?: string;
  sheetNote?: string;
}

export interface VenueDef {
  id: VenueId;
  order: string;
  latin: string;
  name: string;
  title: string;
  tag: string;
  cardLine: string;
  quote: string;
  description: string;
  sceneCaption: string;
  rituals: RitualDef[];
  props: PropDef[];
  propEntry: {
    label: string;
    sub: string;
    icon: IconName;
  };
  propSheet: {
    title: string;
    subtitle: string;
  };
}

export interface Wish {
  id: string;
  text: string;
  venueId: VenueId;
  createdAt: number;
}

export interface Offering {
  id: string;
  venueId: VenueId;
  propId: PropId;
  createdAt: number;
  expiresAt: number;
  source: 'free' | 'demo' | 'live';
  amount: number;
}

export interface Stats {
  calmSeconds: number;
  sessions: number;
  bows: number;
  prayers: number;
}

export interface AppState {
  version: 1;
  sound: boolean;
  wishes: Wish[];
  offerings: Offering[];
  stats: Stats;
}
