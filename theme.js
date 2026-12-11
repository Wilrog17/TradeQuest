/* Appearance, applied in <head> before the page paints, so a saved light theme never flashes dark first.
   The choice is kept in this browser; signed-in learners also keep it on their account (app.js syncs it). Dark is the default. */
(function () {
  if (typeof document === 'undefined') return;
  var KEY = 'tq-theme', root = document.documentElement, mq = window.matchMedia ? matchMedia('(prefers-color-scheme: light)') : null;
  var valid = function (p) { return p === 'dark' || p === 'light' || p === 'system'; };
  function read() { try { var v = localStorage.getItem(KEY); return valid(v) ? v : 'dark'; } catch (e) { return 'dark'; } }
  function apply(p) {
    var light = p === 'light' || (p === 'system' && !!mq && mq.matches);
    root.setAttribute('data-theme', light ? 'light' : 'dark'); root.setAttribute('data-pref', p); root.style.colorScheme = light ? 'light' : 'dark';
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', light ? '#eef3f9' : '#0a1224');
  }
  var pref = read(); apply(pref);
  var follow = function () { if (pref === 'system') apply(pref); };
  if (mq) { if (mq.addEventListener) mq.addEventListener('change', follow); else if (mq.addListener) mq.addListener(follow); }
  /* Another tab changed it: follow along. */
  window.addEventListener('storage', function (e) { if (e.key === KEY && valid(e.newValue)) { pref = e.newValue; apply(pref); } });
  window.TQTheme = {
    get: function () { return pref; },
    applied: function () { return root.getAttribute('data-theme'); },
    set: function (p) { if (!valid(p)) return false; pref = p; try { localStorage.setItem(KEY, p); } catch (e) {} apply(p); return true; }
  };
})();
