/**
 * Copy buttons on code blocks. integrations/article.mjs renders them hidden, so a page without
 * this script never shows a button that does nothing; here they appear and copy the block's text.
 */
document.querySelectorAll<HTMLButtonElement>('[data-code-copy]').forEach((btn) => {
  const figure = btn.closest('figure')!;
  const wrap = document.createElement('button');
  wrap.type = 'button';
  wrap.className = 'code-copy';
  wrap.textContent = document.documentElement.lang.startsWith('zh') ? '自动换行' : 'Wrap lines';
  wrap.setAttribute('aria-pressed', 'false');
  wrap.addEventListener('click', () => {
    wrap.setAttribute('aria-pressed', String(figure.toggleAttribute('data-wrap')));
  });
  btn.before(wrap);
  btn.hidden = false;
  const label = btn.querySelector<HTMLElement>('[data-label]');
  const resting = label?.textContent ?? '';
  let timer = 0;
  btn.addEventListener('click', async () => {
    const text = figure.querySelector('pre')?.textContent?.replace(/\n$/, '') ?? '';
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      ok = false;
    }
    const message = ok ? (btn.dataset.copied ?? '✓') : (document.body.dataset.copyFailedLabel ?? 'Copy failed');
    if (label) label.textContent = message;
    btn.toggleAttribute('data-done', ok);
    const status = document.querySelector<HTMLElement>('[data-status]');
    if (status) status.textContent = message;
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      if (label) label.textContent = resting;
      btn.removeAttribute('data-done');
      if (status) status.textContent = '';
    }, 1800);
  });
});

export {};
