/* Nova video design system · preview engine
   Renders each graphic's .tsx source with React, the way Cardboard calls it:
   Graphic({ time, width, height, assets }) once per frame. The page ships with a
   still for every graphic; this script swaps each still for a live preview. */
(function () {
  'use strict';
  var W = 1080, H = 1920;
  // ?base= overrides the address shown, so a printout made from a local copy shows the live address.
  var base = new URLSearchParams(location.search).get('base') || location.href.split('#')[0].replace(/\?.*$/, '').replace(/index\.html$/, '');
  var sources = {};
  var graphics = {};
  var previews = [];
  var groundMode = 'auto';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ICON_PAUSE = '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="1.5" width="2.6" height="9" rx="0.8" fill="currentColor"/><rect x="7.4" y="1.5" width="2.6" height="9" rx="0.8" fill="currentColor"/></svg>';
  var ICON_PLAY = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.8v8.4c0 .5.5.8.9.5l6.4-4.2c.4-.2.4-.8 0-1L3.9 1.3C3.5 1 3 1.3 3 1.8z" fill="currentColor"/></svg>';

  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg || 'Copied';
    t.classList.add('on');
    clearTimeout(toast.h);
    toast.h = setTimeout(function () { t.classList.remove('on'); }, 1600);
  }
  function copy(text, msg) {
    var done = function () { toast(msg); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(text); done(); });
    } else { fallback(text); done(); }
  }
  function fallback(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }

  // Page addresses for the Start steps and the hero button.
  document.querySelectorAll('[data-url]').forEach(function (el) { el.textContent = base + el.getAttribute('data-url'); });
  document.querySelectorAll('[data-copy-url]').forEach(function (el) {
    el.addEventListener('click', function () { copy(base + el.getAttribute('data-copy-url'), 'Address copied'); });
  });

  // Skill text.
  fetch('skill.md').then(function (r) { return r.text(); }).then(function (t) {
    document.getElementById('skill-text').textContent = t;
    document.getElementById('copy-skill').addEventListener('click', function () { copy(t, 'Skill text copied'); });
  });

  if (!window.React || !window.ReactDOM || !window.Babel) return; // stills stay in place

  function compile(src) {
    var body = src.replace(/export\s+default\s+function\s+Graphic/, 'return function Graphic');
    var out = Babel.transform(body, { presets: ['react'], parserOpts: { allowReturnOutsideFunction: true } }).code;
    return new Function('React', out)(React);
  }

  function cardboardElement(c, src) {
    return '<code\n  name="Nova · ' + c.name + '"\n  start={0}\n  end={' + c.length + '}\n  codeComposition={{\n    width: 1080,\n    height: 1920,\n    source: ' + JSON.stringify(src) + ',\n  }}\n/>\n';
  }

  function fitStage(stage) {
    var inner = stage.querySelector('.inner');
    inner.style.transform = 'scale(' + stage.clientWidth / W + ')';
  }

  function makePreview(stage, ids, loop, poster) {
    var p = {
      stage: stage, ids: ids, loop: loop, root: ReactDOM.createRoot(stage.querySelector('.inner')),
      t0: performance.now(), playing: !reduceMotion, time: poster, visible: false, onTime: null
    };
    previews.push(p);
    fitStage(stage);
    draw(p, poster);
    stage.classList.add('live');
    io.observe(stage);
    return p;
  }

  function draw(p, time) {
    p.time = time;
    var kids = p.ids.map(function (id, i) {
      var el;
      try { el = graphics[id]({ time: time, width: W, height: H, assets: {} }); }
      catch (e) { el = React.createElement('div', { style: { color: '#f66', font: '32px monospace', padding: 40 } }, String(e)); }
      return React.createElement('div', { key: i, style: { position: 'absolute', left: 0, top: 0, width: W, height: H } }, el);
    });
    p.root.render(React.createElement(React.Fragment, null, kids));
    if (p.onTime) p.onTime(time);
  }

  function tick(now) {
    previews.forEach(function (p) {
      if (!p.visible || !p.playing) return;
      draw(p, ((now - p.t0) / 1000) % p.loop);
    });
    requestAnimationFrame(tick);
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      previews.forEach(function (p) {
        if (p.stage !== e.target) return;
        if (e.isIntersecting && !p.visible && p.playing) p.t0 = performance.now() - p.time * 1000;
        p.visible = e.isIntersecting;
      });
    });
  }, { rootMargin: '120px' });

  function groundFor(c) {
    if (groundMode !== 'auto') return c.ground === 'none' ? 'none' : groundMode;
    return c.ground;
  }
  function setGround(p) {
    var g = groundFor(p.comp);
    p.stage.querySelector('.ground').className = 'ground ' + (g === 'none' ? '' : g);
    p.stage.querySelector('.label').textContent = g === 'footage' ? 'A-roll stand-in' : '';
  }

  function hydrate(c) {
    var card = document.getElementById('c-' + c.id);
    if (!card) return;
    var body = card.querySelector('.body');
    var ctrl = document.createElement('div');
    ctrl.className = 'ctrl';
    ctrl.innerHTML = '<button class="play" aria-label="Pause">' + ICON_PAUSE + '</button>' +
      '<input type="range" min="0" max="' + c.loop + '" step="0.01" value="0" aria-label="Scrub ' + c.name + '"><span class="time">0.00 s</span>';
    var actions = document.createElement('div');
    actions.className = 'actions';
    actions.innerHTML = '<button class="btn primary sm" data-act="cb">Copy for Cardboard</button><button class="btn sm" data-act="src">Copy source</button>';
    body.appendChild(ctrl);
    body.appendChild(actions);

    var stage = card.querySelector('.stage');
    var p = makePreview(stage, [c.id], c.loop, Math.min(c.length * 0.6, c.loop - 0.1));
    p.comp = c;
    setGround(p);
    var range = ctrl.querySelector('input');
    var label = ctrl.querySelector('.time');
    var btn = ctrl.querySelector('.play');
    function setBtn() {
      btn.innerHTML = p.playing ? ICON_PAUSE : ICON_PLAY;
      btn.setAttribute('aria-label', p.playing ? 'Pause' : 'Play');
    }
    setBtn();
    p.onTime = function (t) { range.value = t; label.textContent = t.toFixed(2) + ' s'; };
    p.onTime(p.time);
    btn.addEventListener('click', function () {
      p.playing = !p.playing;
      if (p.playing) p.t0 = performance.now() - p.time * 1000;
      setBtn();
    });
    range.addEventListener('input', function () {
      p.playing = false; setBtn();
      draw(p, parseFloat(range.value));
    });
    actions.querySelector('[data-act="cb"]').addEventListener('click', function () {
      copy(cardboardElement(c, sources[c.id]), c.name + ' copied for Cardboard');
    });
    actions.querySelector('[data-act="src"]').addEventListener('click', function () {
      copy(sources[c.id], c.name + ' source copied');
    });
  }

  document.getElementById('ground-seg').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    groundMode = b.getAttribute('data-ground');
    this.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
    previews.forEach(function (p) { if (p.comp) setGround(p); });
  });
  document.getElementById('safe-toggle').addEventListener('click', function () {
    var on = document.getElementById('components').classList.toggle('show-safe');
    this.textContent = on ? 'Hide safe zone' : 'Show safe zone';
  });
  window.addEventListener('resize', function () { previews.forEach(function (p) { fitStage(p.stage); }); });

  fetch('components/index.json').then(function (r) { return r.json(); }).then(function (manifest) {
    return Promise.all(manifest.components.map(function (c) {
      return fetch('components/' + c.id + '.tsx').then(function (r) { return r.text(); }).then(function (src) {
        sources[c.id] = src;
        graphics[c.id] = compile(src);
      });
    })).then(function () {
      manifest.components.forEach(hydrate);
      document.querySelectorAll('[data-hero]').forEach(function (stage) {
        makePreview(stage, stage.getAttribute('data-hero').split(','), parseFloat(stage.getAttribute('data-loop')), 2.5);
      });
      requestAnimationFrame(tick);
    });
  }).catch(function (e) { console.error(e); });
})();
