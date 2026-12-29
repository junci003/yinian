import { sceneArt } from '../art';
import { DEMO_NOTICE, isVenueId } from '../data';
import { LOGO_SEAL, icon } from '../icons';
import type { AppState, VenueDef } from '../types';

function soundButton(sound: boolean): string {
  return `<button type="button" class="icon-btn sound-btn${sound ? ' is-on' : ''}" data-action="toggle-sound" aria-pressed="${sound}" aria-label="${sound ? '关闭环境声音' : '开启环境声音'}" title="环境声音">
    ${icon('soundOn', 'sound-on')}${icon('soundOff', 'sound-off')}
  </button>`;
}

export function renderHall(venue: VenueDef, state: AppState): string {
  const wishCount = state.wishes.length;
  return `
  <div class="page hall-page" data-venue="${venue.id}">
    <div class="hall-backdrop">
      ${sceneArt(venue.id)}
      <div class="scene-shade" aria-hidden="true"></div>
    </div>
    <header class="hall-topbar">
      <a class="brand brand--light" href="#/" aria-label="一念 · 返回首页">${LOGO_SEAL}<span class="brand-name">一念</span></a>
      <span class="hall-topbar-label">四境&nbsp;&nbsp;/&nbsp;&nbsp;${venue.name}</span>
      <div class="hall-top-actions">
        <button type="button" class="header-pill header-pill--dark" data-action="open-wishes" aria-label="打开心愿笺，共 ${wishCount} 条心愿">
          ${icon('note')}<span class="pill-text">心愿笺</span>
          <span class="wish-badge" data-wish-count data-zero="${wishCount === 0}">${wishCount}</span>
        </button>
        ${soundButton(state.sound)}
      </div>
    </header>
    <div class="hall-caption" aria-hidden="true">
      <span>${venue.sceneCaption}</span><i></i><span>${venue.latin}</span>
    </div>
    <main class="hall-main" id="main-content" tabindex="-1">
      <aside class="hall-panel" aria-labelledby="hall-title">
        <div class="hall-panel-inner">
          <a class="back-link" href="#/">${icon('arrowLeft')}返回四境</a>
          <div class="hall-heading">
            <p class="eyebrow hall-eyebrow">${venue.tag}</p>
            <h1 id="hall-title">${venue.name}<span class="hall-title-sep">·</span><em>${venue.title}</em></h1>
            <p class="hall-quote">“${venue.quote}”</p>
            <p class="hall-desc">${venue.description}</p>
          </div>

          <section class="ritual-section" aria-labelledby="ritual-title">
            <div class="mini-heading">
              <h2 id="ritual-title">在此境，做一件事</h2>
              <span class="free-tag">永久免费</span>
            </div>
            <div class="ritual-list">
              ${venue.rituals
                .map(
                  (ritual) => `
              <button type="button" class="ritual-btn" data-ritual="${ritual.id}" aria-label="${ritual.label}：${ritual.hint}">
                <span class="ritual-btn-icon">${icon(ritual.icon)}</span>
                <span class="ritual-btn-text"><strong>${ritual.label}</strong><small>${ritual.hint}</small></span>
                <span class="ritual-btn-arrow">${icon('chevronRight')}</span>
              </button>`,
                )
                .join('')}
            </div>
          </section>

          <button type="button" class="prop-entry" data-action="open-props" aria-label="${venue.propEntry.label}：${venue.propEntry.sub}">
            <span class="prop-entry-icon">${icon(venue.propEntry.icon)}</span>
            <span class="prop-entry-text"><strong>${venue.propEntry.label}</strong><small>${venue.propEntry.sub}</small></span>
            <span class="prop-entry-cta">随心${icon('chevronRight')}</span>
          </button>

          <p class="panel-note">${icon('info')}<span>所有祈愿与练习永久免费。虚拟小物仅作氛围互动，量力而行。</span></p>
          <p class="panel-demo-note">${DEMO_NOTICE}</p>
        </div>
      </aside>
    </main>
  </div>`;
}

/**
 * 根据当前本机道具状态刷新场景中的香、烛、花、灯。
 * 每类视觉道具最多同时显示三件；达到上限后收银台会提示等待，不提供付款按钮。
 */
export function refreshSceneState(sceneEl: Element, state: AppState): void {
  const rawVenue = sceneEl.getAttribute('data-scene');
  if (!rawVenue || !isVenueId(rawVenue)) return;
  const now = Date.now();
  const count = (propId: string) =>
    state.offerings.filter(
      (offering) =>
        offering.venueId === rawVenue &&
        offering.propId === propId &&
        offering.expiresAt > now,
    ).length;

  sceneEl.classList.toggle('has-incense', count('free-incense') > 0);
  sceneEl.classList.toggle('has-premium', count('premium-incense') > 0);
  sceneEl.classList.toggle('has-candle', count('prayer-candle') > 0);
  sceneEl.classList.toggle('has-lily', count('lily') > 0);

  let lamps = 0;
  if (rawVenue === 'temple') lamps = count('lotus-lamp');
  if (rawVenue === 'tao') lamps = count('long-life-lamp');
  lamps = Math.min(lamps, 3);
  for (let i = 1; i <= 3; i += 1) {
    sceneEl.classList.toggle(`has-lamp-${i}`, i <= lamps);
  }
  sceneEl.setAttribute('data-lamps', String(lamps));

  const riverLanterns = Math.min(count('river-lantern'), 3);
  for (let i = 1; i <= 3; i += 1) {
    sceneEl.classList.toggle(`has-river-${i}`, i <= riverLanterns);
  }
  sceneEl.setAttribute('data-river-lanterns', String(riverLanterns));
}

export function refreshAllScenes(root: ParentNode, state: AppState): void {
  root.querySelectorAll('.scene').forEach((scene) => refreshSceneState(scene, state));
}
