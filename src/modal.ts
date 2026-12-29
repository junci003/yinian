export type DialogSize = 'sm' | 'md' | 'lg' | 'wish' | 'effect';

export interface DialogContent {
  label: string;
  html: string;
  size?: DialogSize;
  onMount?: (root: HTMLElement) => void | (() => void);
  onClose?: () => void;
}

type Cleanup = () => void;

/**
 * 单例原生 <dialog> 管理器。使用 showModal() 获得焦点陷阱与 Esc 关闭，
 * 替换内容时不关闭对话框，避免 close 事件把新内容清掉。
 */
export class DialogManager {
  private dialog: HTMLDialogElement;
  private cleanup: Cleanup | null = null;
  private onCloseCallback: (() => void) | null = null;
  private active = false;
  private pointerDownOnBackdrop = false;

  constructor(dialog: HTMLDialogElement) {
    this.dialog = dialog;

    dialog.addEventListener('pointerdown', (event) => {
      this.pointerDownOnBackdrop = event.target === dialog;
    });
    dialog.addEventListener('click', (event) => {
      const target = event.target as HTMLElement;
      const closer = target.closest<HTMLElement>('[data-close]');
      if (closer) {
        event.preventDefault();
        this.close();
        return;
      }
      if (event.target === dialog && this.pointerDownOnBackdrop) {
        this.close();
      }
      this.pointerDownOnBackdrop = false;
    });
    dialog.addEventListener('close', () => {
      if (!this.active) return;
      this.active = false;
      this.runCleanup();
      const callback = this.onCloseCallback;
      this.onCloseCallback = null;
      dialog.className = 'app-dialog';
      dialog.removeAttribute('data-size');
      dialog.removeAttribute('aria-label');
      dialog.innerHTML = '';
      callback?.();
    });
  }

  get isOpen(): boolean {
    return this.dialog.open;
  }

  open(content: DialogContent): void {
    const wasOpen = this.dialog.open;
    this.runCleanup();
    this.onCloseCallback = null;

    const dialog = this.dialog;
    dialog.className = 'app-dialog';
    dialog.dataset.size = content.size ?? 'md';
    dialog.setAttribute('aria-label', content.label);
    dialog.innerHTML = `<div class="dialog-card">${content.html}</div><div class="dialog-toast-region" aria-live="polite" aria-atomic="false"></div>`;

    if (!wasOpen) {
      dialog.showModal();
      this.active = true;
    } else {
      this.active = true;
    }

    const root = dialog.querySelector<HTMLElement>('.dialog-card');
    if (!root) return;
    const mounted = content.onMount?.(root);
    this.cleanup = typeof mounted === 'function' ? mounted : null;
    this.onCloseCallback = content.onClose ?? null;

    const explicit = root.querySelector<HTMLElement>('[data-autofocus]');
    const heading = root.querySelector<HTMLElement>('h2');
    const target = explicit ?? heading ?? root;
    if (!target.hasAttribute('tabindex') && !/^(BUTTON|INPUT|TEXTAREA|A|SELECT)$/.test(target.tagName)) {
      target.setAttribute('tabindex', '-1');
    }
    window.requestAnimationFrame(() => {
      if (!this.active) return;
      target.focus({ preventScroll: true });
    });
  }

  close(): void {
    if (this.dialog.open) this.dialog.close();
  }

  private runCleanup(): void {
    const fn = this.cleanup;
    this.cleanup = null;
    try {
      fn?.();
    } catch (error) {
      console.error('dialog cleanup failed', error);
    }
  }
}
