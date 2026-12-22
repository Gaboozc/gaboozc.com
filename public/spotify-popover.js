(function () {
  var SPOTIFY_SRC =
    'https://open.spotify.com/embed/playlist/37i9dQZF1DXc8kgYqQLMfH?utm_source=generator&theme=0';
  var iframeMounted = false;

  function currentLang() {
    return document.documentElement.getAttribute('data-lang') === 'es' ? 'es' : 'en';
  }

  function buttonLabel(btn, open) {
    var lang = currentLang();
    var key = open ? 'close' : 'open';
    return (
      btn.getAttribute('data-label-' + key + '-' + lang) ||
      btn.getAttribute('data-label-' + key + '-en') ||
      ''
    );
  }

  function syncButtonLabel(btn, isOpen) {
    var label = buttonLabel(btn, isOpen);
    if (label) btn.setAttribute('aria-label', label);
  }

  function ensureIframe(mount) {
    if (iframeMounted || !mount) return;
    var iframe = document.createElement('iframe');
    iframe.src = SPOTIFY_SRC;
    iframe.title = 'Spotify playlist: slow living';
    iframe.loading = 'lazy';
    iframe.setAttribute(
      'allow',
      'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture'
    );
    iframe.setAttribute('allowfullscreen', '');
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.className = 'spotify-embed';
    mount.appendChild(iframe);
    iframeMounted = true;
  }

  function openPopover(btn, pop, mount) {
    ensureIframe(mount);
    pop.classList.add('is-open');
    pop.removeAttribute('hidden');
    pop.setAttribute('aria-hidden', 'false');
    btn.setAttribute('aria-expanded', 'true');
    btn.classList.add('is-open');
    syncButtonLabel(btn, true);
  }

  function closePopover(btn, pop) {
    pop.classList.remove('is-open');
    // Keep iframe in DOM after first open so playback can continue.
    // Prefer visibility hiding over [hidden]/display:none) once mounted.
    if (iframeMounted) {
      pop.removeAttribute('hidden');
      pop.setAttribute('aria-hidden', 'true');
    } else {
      pop.setAttribute('hidden', '');
      pop.setAttribute('aria-hidden', 'true');
    }
    btn.setAttribute('aria-expanded', 'false');
    btn.classList.remove('is-open');
    syncButtonLabel(btn, false);
  }

  function isOpen(btn) {
    return btn.getAttribute('aria-expanded') === 'true';
  }

  function bind() {
    var btn = document.querySelector('[data-spotify-toggle]');
    var pop = document.querySelector('[data-spotify-popover]');
    var mount = document.querySelector('[data-spotify-mount]');
    if (!btn || !pop || !mount) return;
    if (btn.getAttribute('data-bound') === '1') return;
    btn.setAttribute('data-bound', '1');

    btn.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      if (isOpen(btn)) closePopover(btn, pop);
      else openPopover(btn, pop, mount);
    });

    document.addEventListener('click', function (event) {
      if (!isOpen(btn)) return;
      var target = event.target;
      if (!(target instanceof Node)) return;
      if (pop.contains(target) || btn.contains(target)) return;
      closePopover(btn, pop);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isOpen(btn)) {
        closePopover(btn, pop);
        btn.focus();
      }
    });

    document.addEventListener('gz:lang', function () {
      syncButtonLabel(btn, isOpen(btn));
      var lang = currentLang();
      var popLabel =
        pop.getAttribute('data-i18n-aria-label-' + lang) ||
        pop.getAttribute('data-i18n-aria-label-en');
      if (popLabel) pop.setAttribute('aria-label', popLabel);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }
  document.addEventListener('astro:page-load', bind);
})();
