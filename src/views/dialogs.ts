import { CORE_FREE_COPY, DEMO_NOTICE, getVenue, isVenueId } from '../data';
import { icon } from '../icons';
import { escapeHtml, formatDateTime } from '../store';
import type { AppState, PropDef, VenueDef } from '../types';
import { confirmCtaLabel } from '../payment';

const TALISMAN_CHIPS = ['愿家人平安', '愿此心清静', '愿所念之人顺遂', '愿前路从容'];

export function closeButton(label = '关闭'): string {
  return `<button type="button" class="icon-btn modal-close" data-close aria-label="${label}">${icon('close')}</button>`;
}

/* ------------------------------------------------------------------ */
/*  Props                                                              */
/* ------------------------------------------------------------------ */

export function propsDialogHtml(venue: VenueDef): string {
  const freeProps = venue.props.filter((prop) => prop.free);
  const paidProps = venue.props.filter((prop) => !prop.free);
  const renderCard = (prop: PropDef): string => `
    <button type="button" class="prop-card${prop.free ? ' prop-card--free' : ''}" data-prop="${prop.id}" aria-label="${prop.name}，${prop.priceText}，${prop.durationLabel}">
      <span class="prop-card-icon">${icon(prop.icon)}</span>
      <span class="prop-card-main">
        <span class="prop-card-title">
          <strong>${prop.name}</strong>
          ${prop.badge ? `<em>${prop.badge}</em>` : ''}
          <span class="prop-price">${prop.priceText}</span>
        </span>
        <span class="prop-card-desc">${prop.description}</span>
        <span class="prop-card-meta">${prop.durationLabel}</span>
        ${prop.sheetNote ? `<span class="prop-card-small">${prop.sheetNote}</span>` : ''}
      </span>
      <span class="prop-card-arrow">${icon('chevronRight')}</span>
    </button>`;

  return `<div class="sheet-view props-sheet">
    <header class="sheet-head">
      <div>
        <p class="eyebrow">${venue.name} · 随心小物</p>
        <h2>${venue.propSheet.title}</h2>
      </div>
      ${closeButton()}
    </header>
    <p class="sheet-sub">${venue.propSheet.subtitle}</p>
    <div class="props-list">
      ${[...freeProps, ...paidProps].map(renderCard).join('')}
    </div>
    <div class="soft-note">${icon('info')}<span>核心祈愿与练习永久免费。以上均为虚拟互动道具，不代表真实宗教供奉，也不承诺任何效果。请量力而行。</span></div>
    <p class="sheet-demo">${DEMO_NOTICE}</p>
  </div>`;
}

/* ------------------------------------------------------------------ */
/*  Checkout                                                           */
/* ------------------------------------------------------------------ */

export function checkoutDialogHtml(
  venue: VenueDef,
  prop: PropDef,
  options: { atLimit?: boolean } = {},
): string {
  if (options.atLimit) {
    return `<div class="sheet-view checkout-sheet">
      <header class="sheet-head">
        <div>
          <p class="eyebrow">${venue.name} · 确认心意</p>
          <h2>${prop.name}已满三件</h2>
        </div>
        ${closeButton()}
      </header>
      <div class="checkout-card">
        <span class="checkout-icon">${icon(prop.icon)}</span>
        <div class="checkout-card-text"><strong>${prop.name}</strong><p>${prop.durationLabel} · 虚拟道具</p></div>
        <span class="checkout-price">${prop.priceText}</span>
      </div>
      <div class="checkout-notice checkout-notice--limit">
        ${icon('info')}
        <div>
          <strong>不必重复购买</strong>
          <p>这个场景里的「${prop.name}」最多同时亮着 3 件，现在已经满了。请等其中一件自然熄灭后再来，本次不会产生任何费用。</p>
        </div>
      </div>
      <button type="button" class="btn btn-primary btn-wide" data-close data-autofocus>知道了</button>
    </div>`;
  }
  return `<div class="sheet-view checkout-sheet">
    <header class="sheet-head">
      <div>
        <p class="eyebrow">${venue.name} · 确认心意</p>
        <h2>请${prop.name}</h2>
      </div>
      ${closeButton()}
    </header>
    <button type="button" class="back-inline" data-back-props>${icon('arrowLeft')}返回小物</button>
    <div class="checkout-card">
      <span class="checkout-icon">${icon(prop.icon)}</span>
      <div class="checkout-card-text"><strong>${prop.name}</strong><p>${prop.durationLabel} · 虚拟道具</p></div>
      <span class="checkout-price">${prop.priceText}</span>
    </div>
    <p class="checkout-desc">${prop.description}</p>
    <div class="checkout-notice">
      ${icon('info')}
      <div>
        <strong>请确认你已了解</strong>
        <p>这是虚拟互动道具，不是真实宗教法器或供奉，不承诺任何现实功效。${prop.oneTime ? '心愿符亮起并化烟后，本次体验即完成。' : '点亮后会在场景中显示，到期自动熄灭。'} 体验版不会真实扣款。</p>
      </div>
    </div>
    <button type="button" class="btn btn-primary btn-wide pay-btn" data-pay data-autofocus>${confirmCtaLabel(prop)}${icon('arrowRight')}</button>
    <button type="button" class="btn btn-quiet btn-wide" data-close>再想一想</button>
    <p class="checkout-total">本次心意 <strong>${prop.priceText}</strong> · 单次确认，不会自动续费</p>
  </div>`;
}

export function payingHtml(venue: VenueDef, prop: PropDef): string {
  return `<div class="sheet-view paying-sheet" role="status" aria-live="polite">
    <div class="paying-ring" aria-hidden="true"></div>
    <p class="eyebrow">${venue.name} · 体验版</p>
    <h2>正在为你点亮…</h2>
    <p class="sheet-sub">${prop.name} · ${prop.priceText}<br>演示流程不会真实扣款。</p>
  </div>`;
}

/* ------------------------------------------------------------------ */
/*  Talisman editor                                                    */
/* ------------------------------------------------------------------ */

export function talismanEditorHtml(venue: VenueDef, draft = ''): string {
  return `<div class="sheet-view talisman-sheet">
    <header class="sheet-head">
      <div>
        <p class="eyebrow">${venue.name} · 心愿符</p>
        <h2>写一句心愿，随烟散去</h2>
      </div>
      ${closeButton()}
    </header>
    <div class="talisman-layout">
      <div class="talisman-preview-wrap" aria-hidden="true">
        <div class="talisman-preview">
          <span class="talisman-seal">念</span>
          <p class="talisman-preview-text" data-preview-text>${escapeHtml(draft)}</p>
          <span class="talisman-sign">一 念 · 心 愿 笺</span>
        </div>
        <p class="talisman-preview-label">虚拟心愿笺预览</p>
      </div>
      <div class="talisman-form">
        <p class="ritual-lead">写一句短短的心愿，它会被写在一张虚拟心愿笺上。点亮后，纸笺会随烟散去。</p>
        <label class="field-label" for="talisman-input">写下心愿</label>
        <textarea id="talisman-input" class="talisman-input" data-talisman-input rows="3" maxlength="24" placeholder="愿家人平安" aria-describedby="talisman-count">${escapeHtml(draft)}</textarea>
        <div class="pray-field-foot">
          <span>最多 24 个字</span>
          <span data-talisman-count>0 / 24</span>
        </div>
        <div class="chip-label">或者点一句：</div>
        <div class="pray-chips">
          ${TALISMAN_CHIPS.map((chip) => `<button type="button" class="pray-chip" data-talisman-chip="${chip}">${chip}</button>`).join('')}
        </div>
        <div class="soft-note">${icon('info')}<span>心愿符是一份用来表达与放下的虚拟心愿笺，不是宗教法器，也不是真实符箓。它需要 ¥2（演示版不扣款），下一步确认。</span></div>
        <button type="button" class="btn btn-primary btn-wide" data-talisman-next disabled>下一步 · 确认心意${icon('arrowRight')}</button>
        <button type="button" class="btn btn-quiet btn-wide" data-back-props>返回小物</button>
      </div>
    </div>
  </div>`;
}

export function burnDialogHtml(venue: VenueDef, text: string): string {
  const safe = escapeHtml(text);
  return `<div class="burn-view">
    <header class="burn-top">
      <div>
        <p class="eyebrow">${venue.name} · 心愿符</p>
        <span>心愿化烟</span>
      </div>
      <button type="button" class="icon-btn burn-close" data-close aria-label="关闭">${icon('close')}</button>
    </header>
    <div class="burn-stage">
      <div class="burn-halo" aria-hidden="true"></div>
      <canvas class="burn-canvas" data-burn-canvas role="img" aria-label="写有“${safe}”的虚拟心愿笺正在化作轻烟"></canvas>
      <p class="burn-caption" data-burn-caption aria-live="polite"><span class="burn-dot"></span>心愿正随烟散去……</p>
    </div>
    <div class="burn-actions" data-burn-actions hidden>
      <div class="burn-emblem" aria-hidden="true">${icon('spark')}</div>
      <p class="burn-done">烟散了。愿这一句，被轻轻放下。</p>
      <div class="burn-buttons">
        <button type="button" class="btn btn-primary" data-close>回到${venue.name}</button>
        <button type="button" class="btn btn-outline" data-burn-save>把这句话收进心愿笺</button>
      </div>
      <p class="burn-saved" data-burn-saved hidden>已收进心愿笺 · 仅保存在这台设备</p>
    </div>
    <button type="button" class="burn-skip" data-burn-skip>跳过动画</button>
  </div>`;
}

/* ------------------------------------------------------------------ */
/*  Wishes drawer                                                      */
/* ------------------------------------------------------------------ */

function totalCalmLabel(seconds: number): string {
  if (seconds <= 0) return '0 分钟';
  if (seconds < 60) return '不到 1 分钟';
  return `${Math.round(seconds / 60)} 分钟`;
}

export function wishesDialogHtml(state: AppState): string {
  const wishes = state.wishes;
  const items = wishes
    .map((wish) => {
      const venue = isVenueId(wish.venueId) ? getVenue(wish.venueId) : null;
      const safeText = wish.text
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('\n', '<br>');
      return `<article class="wish-item wish-item--${venue?.id ?? 'quiet'}">
        <div class="wish-item-head">
          <span class="wish-venue">${venue ? `${venue.name} · ${venue.title}` : '一念'}</span>
          <time datetime="${new Date(wish.createdAt).toISOString()}">${formatDateTime(wish.createdAt)}</time>
          <button type="button" class="icon-btn wish-delete" data-delete-wish="${wish.id}" aria-label="删除这句心愿">${icon('trash')}</button>
        </div>
        <p class="wish-item-text">${safeText}</p>
      </article>`;
    })
    .join('');

  const hasStats = state.stats.calmSeconds > 0 || state.stats.bows > 0 || state.stats.prayers > 0;

  return `<div class="wishes-view">
    <header class="sheet-head">
      <div>
        <p class="eyebrow">仅此设备可见</p>
        <h2>心愿笺 <span class="wishes-count">${wishes.length}</span></h2>
      </div>
      ${closeButton()}
    </header>
    <p class="sheet-sub">默默祈福，不必公开。这里的话只留给你自己。</p>
    ${
      wishes.length
        ? `<div class="wishes-list">${items}</div>`
        : `<div class="wishes-empty">
            <span class="wishes-empty-icon">${icon('quill')}</span>
            <h3>还没有写下心愿</h3>
            <p>去任意一境，留一句只属于自己的话。<br>不保存也可以，默默祈福就好。</p>
            <button type="button" class="btn btn-primary" data-empty-go>去择一处静心${icon('arrowRight')}</button>
          </div>`
    }
    <div class="wishes-foot">
      ${
        hasStats
          ? `<p class="wishes-stats"><span>在这台设备上</span><span>静心 ${totalCalmLabel(state.stats.calmSeconds)}</span><i></i><span>俯身 / 跪祷 ${state.stats.bows} 次</span><i></i><span>写下 ${state.stats.prayers} 次心愿</span></p>`
          : ''
      }
      <p class="wishes-lock">${icon('lock')}只保存在当前浏览器，不上传，不公开。清除浏览器数据会失去它们。</p>
    </div>
  </div>`;
}

/* ------------------------------------------------------------------ */
/*  About                                                              */
/* ------------------------------------------------------------------ */

export function aboutDialogHtml(state: AppState): string {
  const hasStats = state.stats.calmSeconds > 0 || state.stats.bows > 0 || state.stats.prayers > 0;
  return `<div class="sheet-view about-sheet">
    <header class="sheet-head">
      <div>
        <p class="eyebrow">关于一念</p>
        <h2>一座安静的小站</h2>
      </div>
      ${closeButton()}
    </header>
    <div class="about-body">
      <p>一念是一次关于静心的文化实验。我们把佛寺、道观、礼拜堂与无宗派的静心室，做成四个可以自由进入的网页场景。你可以坐一会儿、俯身、祷告，或者只是发呆。</p>
      <p>它不属于任何宗教团体，也不替代真实的宗教生活、心理支持或医疗建议。各信仰传统非常丰富，我们只以克制、概括的意象表达；场景与短句均为原创或通用表达，并非各宗教的官方仪轨或经文。</p>
      <h3>免费与道具</h3>
      <p>${CORE_FREE_COPY} 虚拟香烛与心愿符是可选的支持方式，价格 ¥1–¥3，一次确认、无自动续费，不承诺任何现实效果，也不按金额排列或展示心愿。</p>
      <h3>数据与隐私</h3>
      <p>无需注册或登录。心愿、练习记录与道具状态只保存在当前浏览器（localStorage），不会上传到服务器。本站不接入统计、广告或第三方脚本。清除站点数据或点击下方按钮会删除这些记录。</p>
      <h3>当前为体验版</h3>
      <p>${DEMO_NOTICE} 这里没有连接任何支付机构或服务器；正式上线需要接入支付服务端，并完成内容、隐私与所在地合规审查。</p>
      ${
        hasStats
          ? `<div class="about-stats">
              <span>静心 ${totalCalmLabel(state.stats.calmSeconds)}</span><i></i>
              <span>俯身 / 跪祷 ${state.stats.bows} 次</span><i></i>
              <span>写下 ${state.stats.prayers} 次心愿</span>
            </div>`
          : ''
      }
      <div class="about-actions">
        <button type="button" class="btn btn-primary btn-wide" data-close>回到一念</button>
        <button type="button" class="btn btn-quiet btn-wide about-clear" data-clear-data>清除这台设备上的全部记录</button>
      </div>
      <p class="about-sign">一念 · 愿你在此安静片刻</p>
    </div>
  </div>`;
}
