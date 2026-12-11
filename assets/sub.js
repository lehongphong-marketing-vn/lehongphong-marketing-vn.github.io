// Language toggle (shared by Insights + Resources pages)
document.querySelectorAll('.lang button').forEach(function (b) {
  b.addEventListener('click', function () {
    var l = b.dataset.l;
    document.documentElement.lang = l;
    try { localStorage.setItem('lang', l); } catch (e) {}
    var u = new URL(location.href);
    if (l === 'vi') u.searchParams.set('lang', 'vi'); else u.searchParams.delete('lang');
    history.replaceState(null, '', u);
  });
});

// Print / save as PDF buttons
document.querySelectorAll('[data-print]').forEach(function (b) {
  b.addEventListener('click', function () { window.print(); });
});

// Checklist progress (kept only in this browser)
(function () {
  var box = document.querySelector('[data-checklist]');
  if (!box) return;
  var key = 'chk:' + location.pathname;
  var inputs = box.querySelectorAll('input[type=checkbox]');
  var out = document.querySelector('[data-progress]');
  var saved = [];
  try { saved = JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) {}
  inputs.forEach(function (c, i) { c.checked = saved.indexOf(i) > -1; });
  function update() {
    var on = [];
    inputs.forEach(function (c, i) { if (c.checked) on.push(i); });
    if (out) out.textContent = on.length + '/' + inputs.length;
    try { localStorage.setItem(key, JSON.stringify(on)); } catch (e) {}
  }
  inputs.forEach(function (c) { c.addEventListener('change', update); });
  update();
  var reset = document.querySelector('[data-reset]');
  if (reset) reset.addEventListener('click', function () {
    inputs.forEach(function (c) { c.checked = false; }); update();
  });
})();
