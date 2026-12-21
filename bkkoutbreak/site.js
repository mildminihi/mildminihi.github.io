(function () {
  var d = document.documentElement, KEY = 'bkk-lang';
  function pick() {
    var q = /[?&]lang=(en|th)/.exec(location.search);
    if (q) return q[1];
    try { var s = localStorage.getItem(KEY); if (s === 'en' || s === 'th') return s; } catch (e) {}
    return /^th/i.test(navigator.language || '') ? 'th' : 'en';
  }
  function apply(l, save) {
    d.setAttribute('data-lang', l);
    d.setAttribute('lang', l);
    if (save) { try { localStorage.setItem(KEY, l); } catch (e) {} }
    var b = document.querySelectorAll('.langsw button');
    for (var i = 0; i < b.length; i++) b[i].setAttribute('aria-pressed', String(b[i].getAttribute('data-set') === l));
  }
  apply(pick(), false);
  document.addEventListener('DOMContentLoaded', function () {
    apply(d.getAttribute('data-lang'), false);
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('.langsw button');
      if (t) apply(t.getAttribute('data-set'), true);
    });
  });
})();
