/* FakU. Summer Rave: Cheat-Codes wie in Vice City.
   ALOVELYDAY  -> Day-Szene, NIGHTPROWLER -> Night-Szene.
   Am Handy: 5x schnell auf den Smiley tippen. */
(function () {
  var body = document.body, toast = document.querySelector('.sr-toast'), buf = '', t;
  function show(msg) {
    if (!toast) return;
    toast.innerHTML = '<b>Cheat activated</b>' + msg;
    toast.hidden = false;
    clearTimeout(t); t = setTimeout(function () { toast.hidden = true; }, 2600);
  }
  function day(on) {
    body.classList.toggle('sr-day', on);
    show(on ? 'ALOVELYDAY / Day Rave ab 14:00' : 'NIGHTPROWLER / Night Rave ab 22:00');
  }
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || !e.key || e.key.length !== 1) return;
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    buf = (buf + e.key.toUpperCase()).slice(-12);
    if (/ALOVELYDAY$/.test(buf)) { day(true); buf = ''; }
    else if (/NIGHTPROWLER$/.test(buf)) { day(false); buf = ''; }
  });
  var smiley = document.querySelector('.sr-band img'), taps = 0, tt;
  if (smiley) smiley.addEventListener('click', function () {
    taps++; clearTimeout(tt); tt = setTimeout(function () { taps = 0; }, 900);
    if (taps >= 5) { taps = 0; day(!body.classList.contains('sr-day')); }
  });
  if (/cheat=alovelyday/i.test(location.search)) day(true);
})();
