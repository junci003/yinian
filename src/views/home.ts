import { DISCLAIMER, PRICE_LADDER, PRINCIPLES, STEPS, SITE_NAME, VENUE_LIST } from '../data';
import { heroArt, heroHills, sceneArt } from '../art';
import { LOGO_SEAL, icon } from '../icons';
import type { AppState } from '../types';

function periodLabel(now = new Date()): string {
  const hour = now.getHours();
  if (hour < 5) return '夜深';
  if (hour < 8) return '清晨';
  if (hour < 12) return '上午';
  if (hour < 14) return '午后';
  if (hour < 18) return '午后';
  if (hour < 20) return '傍晚';
  if (hour < 23) return '入夜';
  return '夜深';
}

function soundButton(sound: boolean): string {
  return `<button type="button" class="icon-btn sound-btn${sound ? ' is-on' : ''}" data-action="toggle-sound" aria-pressed="${sound}" aria-label="${sound ? '关闭环境声音' : '开启环境声音'}" title="环境声音">
    ${icon('soundOn', 'sound-on')}${icon('soundOff', 'sound-off')}
  </button>`;
}

export function renderHome(state: AppState): string {
  const wishCount = state.wishes.length;
  const year = new Date().getFullYear();
  return `
  <div class="page page--home">
    <header class="site-header" data-header>
      <a class="brand" href="#/" aria-label="一念 · 回到首页">
        ${LOGO_SEAL}<span class="brand-name">一念</span>
      </a>
      <nav class="site-nav" aria-label="主页导航">
        <button type="button" class="nav-link" data-scroll="venues">四境</button>
        <button type="button" class="nav-link" data-scroll="why">初心</button>
        <button type="button" class="nav-link" data-scroll="offerings">小物</button>
      </nav>
      <div class="header-actions">
        <button type="button" class="header-pill" data-action="open-wishes" aria-label="打开心愿笺，共 ${wishCount} 条心愿">
          ${icon('note')}<span class="pill-text">心愿笺</span>
          <span class="wish-badge" data-wish-count data-zero="${wishCount === 0}">${wishCount}</span>
        </button>
        ${soundButton(state.sound)}
      </div>
    </header>

    <main id="main-content" tabindex="-1">
      <section class="hero" aria-labelledby="hero-title">
        ${heroHills()}
        <div class="hero-inner">
          <div class="hero-copy">
            <p class="eyebrow hero-kicker"><span class="eyebrow-dot"></span>此刻 · ${periodLabel()} · 宜静心</p>
            <h1 id="hero-title">把心愿，<br><em>轻轻放下。</em></h1>
            <p class="hero-lead">一个不需要登录的静心角落。<br>入寺、访道、进堂，或只是坐一会儿。</p>
            <div class="hero-actions">
              <button type="button" class="btn btn-primary" data-scroll="venues">择一处，安静下来${icon('arrowRight')}</button>
              <button type="button" class="btn btn-quiet" data-action="open-about">我们的坚持</button>
            </div>
            <ul class="hero-assurances" aria-label="体验承诺">
              <li>${icon('check')}无需登录</li>
              <li>${icon('lock')}心愿不公开</li>
              <li>${icon('spark')}核心体验永久免费</li>
            </ul>
          </div>
          ${heroArt()}
        </div>
        <div class="hero-side-note" aria-hidden="true">
          <span>随时可入</span><i></i><span>不必说话</span><i></i><span>不必留下姓名</span>
        </div>
      </section>

      <section class="section venues" id="venues" aria-labelledby="venues-title">
        <div class="section-head">
          <p class="eyebrow">四境 · FOUR QUIET PLACES</p>
          <h2 id="venues-title">今日，想去哪里坐坐</h2>
          <p class="section-lead">四处安静的地方，四种靠近内心的方式。<br>没有门槛，也不必选得正确。</p>
        </div>
        <div class="venue-grid">
          ${VENUE_LIST.map(
            (venue, index) => `
          <a class="venue-card venue-card--${venue.id}" href="#/hall/${venue.id}" aria-label="进入${venue.name} · ${venue.title}" style="--card-delay:${index * 70}ms">
            <div class="venue-card-art">${sceneArt(venue.id)}</div>
            <div class="venue-card-wash" aria-hidden="true"></div>
            <div class="venue-card-top"><span class="venue-order">${venue.order}</span><span class="venue-latin">${venue.latin}</span></div>
            <div class="venue-card-body">
              <div class="venue-card-tags">${venue.rituals.map((ritual) => `<span>${ritual.label}</span>`).join('')}</div>
              <h3>${venue.name}<span> · ${venue.title}</span></h3>
              <p>${venue.cardLine}</p>
              <div class="venue-card-foot">
                <span>${venue.tag}</span>
                <span class="venue-enter">入此境${icon('arrowRight')}</span>
              </div>
            </div>
          </a>`,
          ).join('')}
        </div>
        <p class="section-note">${icon('lock')}<span>所有场所免费进入，不必注册，不会公开你的到访。</span></p>
      </section>

      <section class="steps-band" aria-label="如何开始">
        <ol class="steps">
          ${STEPS.map(
            (step) => `
          <li class="step">
            <span class="step-no">${step.no}</span>
            <div><h3>${step.title}</h3><p>${step.copy}</p></div>
          </li>`,
          ).join('')}
        </ol>
      </section>

      <section class="verse-band" aria-label="一句祝福">
        <div class="verse-band-stars" aria-hidden="true"></div>
        <p class="eyebrow">写在最后的一句祝福</p>
        <blockquote>愿所念之人平安，<br>愿所行之路从容。</blockquote>
        <span class="verse-sign">一 念</span>
      </section>

      <section class="section offerings" id="offerings" aria-labelledby="offerings-title">
        <div class="offerings-copy">
          <p class="eyebrow">随心小物 · SMALL THINGS</p>
          <h2 id="offerings-title">不卖功效，<br>只添一点光。</h2>
          <p class="section-lead">所有祈愿、静坐、跪拜与祷告永久免费。若你愿意，可以用 ¥1–¥3 的虚拟小物，为这个小站添一缕香、一盏灯。</p>
          <div class="offering-nots" aria-label="我们不会做的事">
            <span>没有“多花钱更灵”</span>
            <span>没有排行榜</span>
            <span>没有自动续费</span>
            <span>没有假倒计时</span>
          </div>
          <button type="button" class="btn btn-ink" data-scroll="venues">去挑一处小坐${icon('arrowRight')}</button>
        </div>
        <div class="price-board">
          <div class="price-board-head"><span>小物价目</span><span>演示版 · 不真实扣款</span></div>
          ${PRICE_LADDER.map(
            (row) => `
          <div class="price-row${row.featured ? ' is-featured' : ''}">
            <span class="price-figure">${row.price}</span>
            <div><strong>${row.label}</strong><p>${row.items}</p></div>
          </div>`,
          ).join('')}
          <p class="price-board-note">${icon('info')}<span>虚拟香烛、心愿符等仅作氛围互动，不代表宗教法器，不承诺任何现实功效。</span></p>
        </div>
      </section>

      <section class="section principles" id="why" aria-labelledby="why-title">
        <div class="section-head">
          <p class="eyebrow">初心 · OUR INTENTIONS</p>
          <h2 id="why-title">我们的一点坚持</h2>
          <p class="section-lead">一个可以安心停留的地方，应该先学会不打扰。</p>
        </div>
        <div class="principle-grid">
          ${PRINCIPLES.map(
            (principle, index) => `
          <article class="principle-card">
            <span class="principle-index">0${index + 1}</span>
            <span class="principle-mark">${principle.mark}</span>
            <h3>${principle.title}</h3>
            <p>${principle.copy}</p>
          </article>`,
          ).join('')}
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="brand brand--light" href="#/" aria-label="一念 · 回到首页">${LOGO_SEAL}<span class="brand-name">一念</span></a>
          <p>一个安静的文化互动角落。</p>
        </div>
        <div class="footer-links">
          <button type="button" data-action="open-about">关于与隐私</button>
          <button type="button" data-scroll="venues">四境</button>
          <button type="button" data-action="open-wishes">心愿笺</button>
        </div>
      </div>
      <p class="footer-disclaimer">${DISCLAIMER}</p>
      <div class="footer-bottom">
        <span>© ${year} ${SITE_NAME} · 静心祈愿</span>
        <span>无需登录 · 不设排行 · 不卖功效</span>
      </div>
    </footer>
  </div>`;
}
