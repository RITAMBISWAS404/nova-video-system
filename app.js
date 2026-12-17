/* Nova video design system · preview engine
   Renders each component's .tsx source with React, the same way Cardboard calls it:
   Graphic({ time, width, height, assets }) once per frame. */
(function () {
  'use strict';
  var W = 1080, H = 1920;
  var base = location.href.split('#')[0].replace(/index\.html$/, '').replace(/\?.*$/, '');
  var sources = {};
  var graphics = {};
  var previews = [];
  var groundMode = 'auto';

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

  // Page addresses for the Start steps.
  document.querySelectorAll('[data-url]').forEach(function (el) { el.textContent = base + el.getAttribute('data-url'); });
  document.querySelectorAll('[data-copy-url]').forEach(function (el) {
    el.addEventListener('click', function () { copy(base + el.getAttribute('data-copy-url'), 'Address copied'); });
  });

  // Skill text.
  fetch('skill.md').then(function (r) { return r.text(); }).then(function (t) {
    document.getElementById('skill-text').textContent = t;
    document.getElementById('copy-skill').addEventListener('click', function () { copy(t, 'Skill text copied'); });
  });

  function compile(id, src) {
    var body = src.replace(/export\s+default\s+function\s+Graphic/, 'return function Graphic');
    var out = Babel.transform(body, { presets: ['react'], parserOpts: { allowReturnOutsideFunction: true } }).code;
    return new Function('React', out)(React);
  }

  function cardboardElement(c, src) {
    return '<code\n  name="Nova · ' + c.name + '"\n  start={0}\n  end={' + c.length + '}\n  codeComposition={{\n    width: 1080,\n    height: 1920,\n    source: ' + JSON.stringify(src) + ',\n  }}\n/>\n';
  }

  function fitStage(stage) {
    var inner = stage.querySelector('.inner');
    var s = stage.clientWidth / W;
    inner.style.transform = 'scale(' + s + ')';
  }

  function makePreview(stage, ids, loop) {
    var inner = stage.querySelector('.inner');
    var root = ReactDOM.createRoot(inner);
    var p = { stage: stage, ids: ids, loop: loop, root: root, t0: performance.now(), playing: true, time: 0, visible: false, onTime: null };
    previews.push(p);
    fitStage(stage);
    draw(p, 0);
    return p;
  }

  function draw(p, time) {
    p.time = time;
    var kids = p.ids.map(function (id, i) {
      var g = graphics[id];
      var el;
      try { el = g({ time: time, width: W, height: H, assets: {} }); }
      catch (e) { el = React.createElement('div', { style: { color: '#f66', font: '32px monospace', padding: 40 } }, String(e)); }
      return React.createElement('div', { key: i, style: { position: 'absolute', left: 0, top: 0, width: W, height: H } }, el);
    });
    p.root.render(React.createElement(React.Fragment, null, kids));
    if (p.onTime) p.onTime(time);
  }

  function tick(now) {
    previews.forEach(function (p) {
      if (!p.visible || !p.playing) return;
      var t = ((now - p.t0) / 1000) % p.loop;
      draw(p, t);
    });
    requestAnimationFrame(tick);
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      previews.forEach(function (p) { if (p.stage === e.target) p.visible = e.isIntersecting; });
    });
  }, { rootMargin: '120px' });

  function groundFor(c) {
    if (groundMode !== 'auto') return c.ground === 'none' ? 'none' : groundMode;
    return c.ground;
  }

  function buildCard(c) {
    var card = document.createElement('div');
    card.className = 'card comp';
    card.id = 'c-' + c.id;
    card.innerHTML =
      '<div class="viewer"><div class="stage"><div class="ground"></div><div class="inner"></div>' +
      '<div class="safe-ov"><div class="t"></div><div class="b"></div></div><div class="label"></div></div></div>' +
      '<div class="body">' +
      '<div class="row"><h3>' + c.name + '</h3><span class="when">' + c.when + '</span></div>' +
      '<p class="use">' + c.use + '</p>' +
      '<div class="ctrl"><button class="play" aria-label="Pause">❚❚</button><input type="range" min="0" max="' + c.loop + '" step="0.01" value="0"><span class="time">0.00 s</span></div>' +
      '<div class="actions"><button class="btn primary" data-act="cb">Copy for Cardboard</button><button class="btn" data-act="src">Copy source</button><a class="btn" href="components/' + c.id + '.tsx" target="_blank">.tsx</a></div>' +
      '</div>';
    document.getElementById('component-grid').appendChild(card);
    var stage = card.querySelector('.stage');
    var p = makePreview(stage, c.id === 'end-card' || c.id === 'nova-plate' ? [c.id] : [c.id], c.loop);
    p.comp = c;
    setGround(p);
    io.observe(stage);
    var range = card.querySelector('input');
    var label = card.querySelector('.time');
    var btn = card.querySelector('.play');
    p.onTime = function (t) { range.value = t; label.textContent = t.toFixed(2) + ' s'; };
    btn.addEventListener('click', function () {
      p.playing = !p.playing;
      if (p.playing) p.t0 = performance.now() - p.time * 1000;
      btn.textContent = p.playing ? '❚❚' : '▶';
      btn.setAttribute('aria-label', p.playing ? 'Pause' : 'Play');
    });
    range.addEventListener('input', function () {
      p.playing = false; btn.textContent = '▶'; btn.setAttribute('aria-label', 'Play');
      draw(p, parseFloat(range.value));
    });
    card.querySelector('[data-act="cb"]').addEventListener('click', function () {
      copy(cardboardElement(c, sources[c.id]), c.name + ' copied for Cardboard');
    });
    card.querySelector('[data-act="src"]').addEventListener('click', function () {
      copy(sources[c.id], c.name + ' source copied');
    });
  }

  function setGround(p) {
    var g = groundFor(p.comp);
    var el = p.stage.querySelector('.ground');
    el.className = 'ground ' + (g === 'none' ? '' : g);
    p.stage.querySelector('.label').textContent = g === 'footage' ? 'footage stand-in' : '';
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
        graphics[c.id] = compile(c.id, src);
      });
    })).then(function () {
      manifest.components.forEach(buildCard);
      document.querySelectorAll('[data-hero]').forEach(function (stage) {
        var p = makePreview(stage, stage.getAttribute('data-hero').split(','), parseFloat(stage.getAttribute('data-loop')));
        io.observe(stage);
      });
      requestAnimationFrame(tick);
    });
  }).catch(function (e) { console.error(e); });
})();
