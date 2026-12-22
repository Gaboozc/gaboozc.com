const STORAGE_KEY = 'gz-lang';

export type Lang = 'en' | 'es';

export function getLang(): Lang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'es' || stored === 'en') return stored;
  } catch {
    /* ignore */
  }
  return 'en';
}

export function setLang(lang: Lang): void {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* ignore */
  }
  document.documentElement.setAttribute('data-lang', lang);
  document.documentElement.setAttribute('lang', lang);
  syncToggle(lang);
  syncDocumentTitle(lang);
  syncMeta(lang);
  syncAriaLabels(lang);
  syncDataLabels(lang);
  document.dispatchEvent(new CustomEvent('gz:lang', { detail: { lang } }));
}

function syncToggle(lang: Lang): void {
  document.querySelectorAll<HTMLButtonElement>('[data-lang-set]').forEach((btn) => {
    const value = btn.getAttribute('data-lang-set');
    const active = value === lang;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    btn.classList.toggle('is-active', active);
  });
}

function syncDocumentTitle(lang: Lang): void {
  const title = document.querySelector('title');
  if (!title) return;
  const en = title.getAttribute('data-title-en');
  const es = title.getAttribute('data-title-es');
  if (en && es) title.textContent = lang === 'es' ? es : en;
}

function syncMeta(lang: Lang): void {
  const desc = document.querySelector('meta[name="description"]');
  if (desc) {
    const en = desc.getAttribute('data-desc-en');
    const es = desc.getAttribute('data-desc-es');
    if (en && es) desc.setAttribute('content', lang === 'es' ? es : en);
  }
  document.querySelectorAll('[data-og-title-en]').forEach((el) => {
    const en = el.getAttribute('data-og-title-en');
    const es = el.getAttribute('data-og-title-es');
    if (en && es) el.setAttribute('content', lang === 'es' ? es : en);
  });
  document.querySelectorAll('[data-og-desc-en]').forEach((el) => {
    const en = el.getAttribute('data-og-desc-en');
    const es = el.getAttribute('data-og-desc-es');
    if (en && es) el.setAttribute('content', lang === 'es' ? es : en);
  });
}

function syncAriaLabels(lang: Lang): void {
  document.querySelectorAll<HTMLElement>('[data-i18n-aria-label-en]').forEach((el) => {
    const en = el.getAttribute('data-i18n-aria-label-en');
    const es = el.getAttribute('data-i18n-aria-label-es');
    if (en && es) el.setAttribute('aria-label', lang === 'es' ? es : en);
  });
}

function syncDataLabels(lang: Lang): void {
  document.querySelectorAll<HTMLElement>('[data-label-en]').forEach((el) => {
    const en = el.getAttribute('data-label-en');
    const es = el.getAttribute('data-label-es');
    if (!en || !es) return;
    if (el instanceof HTMLOptionElement || el instanceof HTMLButtonElement) {
      el.textContent = lang === 'es' ? es : en;
    } else {
      el.textContent = lang === 'es' ? es : en;
    }
  });
}

function bindToggle(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-lang-set]').forEach((btn) => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-lang-set');
      if (next === 'en' || next === 'es') setLang(next);
    });
  });
}

function init(): void {
  const lang = getLang();
  document.documentElement.setAttribute('data-lang', lang);
  document.documentElement.setAttribute('lang', lang);
  syncToggle(lang);
  syncDocumentTitle(lang);
  syncMeta(lang);
  syncAriaLabels(lang);
  syncDataLabels(lang);
  bindToggle();
}

init();
document.addEventListener('astro:page-load', init);
