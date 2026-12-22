(function () {
  var root = document.documentElement;
  var reduce = false;
  try {
    reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (e) {}
  var stored = null;
  try {
    stored = localStorage.getItem('gz-fx');
  } catch (e) {}
  var reduced = reduce || stored === 'reduced';
  root.setAttribute('data-fx', reduced ? 'reduced' : 'on');
})();
