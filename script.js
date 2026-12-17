(function () {
  'use strict';

  var end = document.body.classList.contains('outro');
  var store = {
    get: function (k) {
      try { return localStorage.getItem(k); } catch (e) { return null; }
    },
    set: function (k, v) {
      try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ }
    }
  };

  var a = null;
  try {
    a = new Audio(end ? 'https://archive.org/download/BeethovenFrElise-Schnabel/Beethoven-FrEliseWoo59.mp3' : 'assets/music.mp3');
    a.loop = true;
    a.volume = 0.6;
    if (!end) {
      var saved = parseFloat(store.get('t'));
      if (isFinite(saved) && saved > 0) a.currentTime = saved;
    }
  } catch (e) {
    a = null;
  }

  var b = document.getElementById('snd');
  var on = store.get('snd') !== 'off';

  function label() {
    if (!b) return;
    var playing = !!(a && !a.paused);
    b.textContent = 'Music: ' + (playing ? 'On' : 'Off');
    b.setAttribute('aria-pressed', playing ? 'true' : 'false');
  }

  function play() {
    if (!a) { label(); return; }
    if (on) {
      var p = a.play();
      if (p && typeof p.then === 'function') p.then(label).catch(label);
      else label();
    } else {
      a.pause();
      label();
    }
  }

  if (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      on = a ? a.paused : false;
      store.set('snd', on ? 'on' : 'off');
      play();
    });
  }

  var v = document.querySelector('video');

  function first() {
    if (on && a && a.paused) play();
    if (v && v.paused) {
      var p = v.play();
      if (p && typeof p.catch === 'function') p.catch(function () {});
    }
  }

  window.addEventListener('click', first, { passive: true });
  window.addEventListener('keydown', first, { passive: true });
  window.addEventListener('pagehide', function () {
    if (!end && a) store.set('t', a.currentTime);
  });

  if (v) {
    v.addEventListener('error', function () {
      if (document.getElementById('warn')) return;
      var w = document.createElement('div');
      w.id = 'warn';
      w.setAttribute('role', 'alert');
      w.textContent = 'Live wallpaper not loaded. Extract the whole zip, then open index.html.';
      document.body.appendChild(w);
    }, { once: true });
  }

  if (a) {
    a.addEventListener('error', function () {
      on = false;
      label();
    }, { once: true });
  }

  play();

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { /* offline cache unavailable */ });
    });
  }
})();
