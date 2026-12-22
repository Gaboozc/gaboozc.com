(function () {
  var STORAGE_KEY = 'gz-lang';

  function getLang() {
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'es' || stored === 'en') return stored;
    } catch (e) {
      /* ignore */
    }
    return 'en';
  }

  function setLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* ignore */
    }
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang);
    syncToggle(lang);
    syncDocumentTitle(lang);
    syncMeta(lang);
    syncAriaLabels(lang);
    syncDataLabels(lang);
    document.dispatchEvent(new CustomEvent('gz:lang', { detail: { lang: lang } }));
  }

  function syncToggle(lang) {
    document.querySelectorAll('[data-lang-set]').forEach(function (btn) {
      var value = btn.getAttribute('data-lang-set');
      var active = value === lang;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.classList.toggle('is-active', active);
    });
  }

  function syncDocumentTitle(lang) {
    var title = document.querySelector('title');
    if (!title) return;
    var en = title.getAttribute('data-title-en');
    var es = title.getAttribute('data-title-es');
    if (en && es) title.textContent = lang === 'es' ? es : en;
  }

  function syncMeta(lang) {
    var desc = document.querySelector('meta[name="description"]');
    if (desc) {
      var en = desc.getAttribute('data-desc-en');
      var es = desc.getAttribute('data-desc-es');
      if (en && es) desc.setAttribute('content', lang === 'es' ? es : en);
    }
    document.querySelectorAll('[data-og-title-en]').forEach(function (el) {
      var en = el.getAttribute('data-og-title-en');
      var es = el.getAttribute('data-og-title-es');
      if (en && es) el.setAttribute('content', lang === 'es' ? es : en);
    });
    document.querySelectorAll('[data-og-desc-en]').forEach(function (el) {
      var en = el.getAttribute('data-og-desc-en');
      var es = el.getAttribute('data-og-desc-es');
      if (en && es) el.setAttribute('content', lang === 'es' ? es : en);
    });
  }

  function syncAriaLabels(lang) {
    document.querySelectorAll('[data-i18n-aria-label-en]').forEach(function (el) {
      var en = el.getAttribute('data-i18n-aria-label-en');
      var es = el.getAttribute('data-i18n-aria-label-es');
      if (en && es) el.setAttribute('aria-label', lang === 'es' ? es : en);
    });
  }

  function syncDataLabels(lang) {
    document.querySelectorAll('[data-label-en]').forEach(function (el) {
      var en = el.getAttribute('data-label-en');
      var es = el.getAttribute('data-label-es');
      if (!en || !es) return;
      el.textContent = lang === 'es' ? es : en;
    });
  }

  function bindToggle() {
    document.querySelectorAll('[data-lang-set]').forEach(function (btn) {
      if (btn.getAttribute('data-bound') === '1') return;
      btn.setAttribute('data-bound', '1');
      btn.addEventListener('click', function (event) {
        event.preventDefault();
        var next = btn.getAttribute('data-lang-set');
        if (next === 'en' || next === 'es') setLang(next);
      });
    });
  }

  function init() {
    var lang = getLang();
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang);
    syncToggle(lang);
    syncDocumentTitle(lang);
    syncMeta(lang);
    syncAriaLabels(lang);
    syncDataLabels(lang);
    bindToggle();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  document.addEventListener('astro:page-load', init);

  // Expose for debugging / tests.
  window.gzSetLang = setLang;
  window.gzGetLang = getLang;
})();
