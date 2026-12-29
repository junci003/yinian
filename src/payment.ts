import type { PropDef } from './types';

/**
 * 支付边界说明
 * ----------------
 * 当前版本刻意只实现“演示支付”：点击确认后等待片刻即点亮，不会真实扣款。
 * 正式上线时，应把 processPayment 替换为：
 *   1. 服务端创建订单并返回支付参数 / 收银台地址；
 *   2. 用户在微信支付或支付宝完成付款；
 *   3. 服务端验签并接收支付回调后，由服务端发放道具、写入数据库；
 *   4. 客户端只拉取订单状态，绝不依赖 localStorage 里的“已支付”标记。
 * 不要只改前端文案就把演示流程当成真实收款。
 */

export const PAYMENT_MODE: 'demo' | 'live' =
  import.meta.env.VITE_PAYMENT_MODE === 'live' ? 'live' : 'demo';

export interface PaymentOutcome {
  ok: boolean;
  message?: string;
}

export function confirmCtaLabel(prop: PropDef): string {
  return PAYMENT_MODE === 'demo'
    ? `确认点亮 · ${prop.priceText}（演示）`
    : `确认点亮 · ${prop.priceText}`;
}

export async function processPayment(prop: PropDef): Promise<PaymentOutcome> {
  if (prop.price <= 0) return { ok: true };
  if (PAYMENT_MODE === 'live') {
    return {
      ok: false,
      message: '线上支付尚未接入，本次不会扣款。请配置支付服务端后再试。',
    };
  }
  await new Promise<void>((resolve) => {
    window.setTimeout(resolve, 820);
  });
  return { ok: true };
}
