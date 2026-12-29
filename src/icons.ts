const ICONS = {
  arrowRight: '<path d="M4 12h15M13 6l6 6-6 6"/>',
  arrowLeft: '<path d="M20 12H5M11 6l-6 6 6 6"/>',
  chevronRight: '<path d="M9 5l7 7-7 7"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  soundOn:
    '<path d="M4 9.2v5.6h3.8l5 4V5.2l-5 4H4z"/><path d="M16 8.6a4.8 4.8 0 0 1 0 6.8M18.8 6a8.6 8.6 0 0 1 0 12"/>',
  soundOff:
    '<path d="M4 9.2v5.6h3.8l5 4V5.2l-5 4H4z"/><path d="M16.8 9.2l4.4 5.6M21.2 9.2l-4.4 5.6"/>',
  note:
    '<path d="M6.2 3.8h8.2l3.4 3.4v13H6.2z"/><path d="M14.4 3.8v3.4h3.4M9.2 11.2h5.6M9.2 15.1h4"/>',
  lock:
    '<rect x="5" y="10.2" width="14" height="10" rx="2"/><path d="M8.2 10.2V7.4a3.8 3.8 0 0 1 7.6 0v2.8"/><path d="M12 14.2v2.2"/>',
  spark:
    '<path d="M12 2.8l1.8 6.5 6.4 1.9-6.4 1.8L12 19.5l-1.8-6.5L3.8 11.2l6.4-1.9L12 2.8z"/><path d="M19 3.2v3.2M17.4 4.8h3.2" opacity=".7"/>',
  trash:
    '<path d="M4.8 7h14.4M9.4 7V4.5h5.2V7M6.8 7l.9 12.3h8.6L17.2 7M10 10.6v5.2M14 10.6v5.2"/>',
  check: '<path d="M4.5 12.5l4.8 4.8L19.8 6.6"/>',
  info:
    '<circle cx="12" cy="12" r="8.8"/><path d="M12 10.6v5.6"/><circle cx="12" cy="7.7" r=".7" fill="currentColor" stroke="none"/>',
  skip:
    '<path d="M5.4 6.2l7.8 5.8-7.8 5.8V6.2z"/><path d="M18.2 6.2v11.6"/>',
  play: '<path d="M8 5.5l10 6.5-10 6.5V5.5z"/>',
  minus: '<path d="M5 12h14"/>',
  moon:
    '<path d="M20.2 15.4A8.6 8.6 0 0 1 9.3 4.5a8.8 8.8 0 1 0 10.9 10.9z"/><path d="M17.2 4.2l.6 1.8 1.8.6-1.8.6-.6 1.8-.6-1.8-1.8-.6 1.8-.6.6-1.8z" opacity=".75"/>',
  leaf:
    '<path d="M5 19.2c-.2-8 4.8-13.4 14-14.2-.6 9.2-5.8 14.4-14 14.2z"/><path d="M5 19.2c3.2-4.1 6.6-7.2 11.2-9.6"/>',
  sit:
    '<circle cx="12" cy="4.6" r="1.8"/><path d="M12 7.7v3.9"/><path d="M8.2 9.3 12 11.6l3.8-2.3"/><path d="M6 15.5c1.9-1.4 4-1.4 6 0 2-1.4 4.1-1.4 6 0"/><path d="M5 19.2h14"/>',
  hands:
    '<path d="M12 20.5V8.6"/><path d="M12 11.7C10.5 10 8.7 9.1 7.2 9.1L5 12.7l4.8 4 2.2 2"/><path d="M12 11.7c1.5-1.7 3.3-2.6 4.8-2.6L19 12.7l-4.8 4-2.2 2"/>',
  quill:
    '<path d="M20.2 3.8c-5.8.7-9.9 3.2-12 7.3l-2 4.7 4.7-2c4.2-2.2 7.5-5.8 9.3-10z"/><path d="M4 20l7.2-7.2"/><path d="M11.4 11.2l4.4 1"/>',
  breath:
    '<path d="M3 8.2h10.4a3 3 0 1 0-2.9-3.8"/><path d="M3 12.2h15.2a3 3 0 1 1-2.9 3.8"/><path d="M3 16.2h6a2.5 2.5 0 1 1-2.4 3.2"/>',
  cross: '<path d="M12 3.6v17M6.4 8.4h11.2"/>',
  incense:
    '<path d="M6.5 19.6h11l1-5.8h-13l1 5.8z"/><path d="M9 13.8V8.5M12 13.8V7.4M15 13.8V8.5"/><path d="M9 5.7c.7-.8.7-1.5 0-2.3M12 4.4c.7.8.7 1.5 0 2.3M15 5.7c.7-.8.7-1.5 0-2.3" opacity=".75"/><path d="M6 21h12" opacity=".55"/>',
  talisman:
    '<path d="M7.4 3.5h9.2v17H7.4z"/><path d="M12 6.4v8.4"/><path d="M9.7 8.2 12 5.9l2.3 2.3"/><path d="M9.7 12.1h4.6M10.2 16.4h3.6"/>',
  lotusLamp:
    '<path d="M12 20c-3.2-2-5-4.5-5.2-7.4 2.4.2 4.2 1.1 5.2 2.9 1-1.8 2.8-2.7 5.2-2.9-.2 2.9-2 5.4-5.2 7.4z"/><path d="M12 20c-2.6-1.2-4.6-3-6-5.4 2.1-.5 3.9-.1 5.3 1.2M12 20c2.6-1.2 4.6-3 6-5.4-2.1-.5-3.9-.1-5.3 1.2"/><path d="M4.5 20.6h15"/>',
  candle:
    '<path d="M12 3c1.3 1.8 2 3 2 4.1a2 2 0 0 1-4 0C10 6 10.7 4.8 12 3z"/><path d="M9.2 10h5.6v9.5H9.2z"/><path d="M6.5 20h11"/>',
  lily:
    '<path d="M12 21V9.5"/><path d="M12 10.2c-2.8-.8-4.6-2.8-4.8-5.7 2.8.1 4.6 1.8 4.8 5.7zM12 10.2c2.8-.8 4.6-2.8 4.8-5.7-2.8.1-4.6 1.8-4.8 5.7z"/><path d="M12 13.2c-2.2-.2-3.8-1.5-4.6-3.8 2.3-.2 3.9.9 4.6 3.8zM12 13.2c2.2-.2 3.8-1.5 4.6-3.8-2.3-.2-3.9.9-4.6 3.8z"/><path d="M9 21c-.3-2-1.5-3.2-3.5-3.6M15 21c.3-2 1.5-3.2 3.5-3.6"/>',
  lantern:
    '<path d="M9 3h6M12 3v2.4"/><path d="M7 6.1h10l1.8 5.6H5.2L7 6.1z"/><path d="M8.2 11.7c0 2.2 1.1 4 3.8 6.4 2.7-2.4 3.8-4.2 3.8-6.4"/><path d="M12 9V7.6M11 21h2"/>',
  riverLantern:
    '<path d="M12 15.5c-3 0-5.2-1.5-6.2-3.7 1.8 0 3.4.4 4.7 1.3 1.1-.9 2.3-1.7 4-1.7 1.5-.1 2.1.1 3.7.4-1 2.2-3.2 3.7-6.2 3.7z"/><path d="M12 4.2c1.2 1.6 1.8 2.7 1.8 3.7a1.8 1.8 0 1 1-3.6 0c0-1 .6-2.1 1.8-3.7z"/><path d="M3.5 19.8c1.4.8 2.9.8 4.3 0s2.9-.8 4.3 0 2.9.8 4.3 0 2.9-.8 4.3 0" opacity=".7"/>',
} as const;

export type IconName = keyof typeof ICONS;

export function icon(name: IconName, className = ''): string {
  return `<svg class="icon${className ? ` ${className}` : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;
}

export const LOGO_SEAL = `<span class="brand-seal" aria-hidden="true"><span>念</span></span>`;
