(function () {
  try {
    var lang = localStorage.getItem('gz-lang');
    if (lang !== 'en' && lang !== 'es') lang = 'en';
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang);
  } catch (e) {
    document.documentElement.setAttribute('data-lang', 'en');
    document.documentElement.setAttribute('lang', 'en');
  }
})();
