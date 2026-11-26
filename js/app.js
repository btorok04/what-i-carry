/* The backpack: routing, pockets, object pages, packing list, progress. */
(function () {
  'use strict';
  var C = window.CONTENT, D = window.DRAW, I = window.INTERACTIONS, W = window.WIC;
  var OBJ = C.objects;
  var view = document.getElementById('view');
  var KEY = 'what-i-carry:v1';

  function byId(id) { return OBJ.filter(function (o) { return o.id === id; })[0]; }

  /* ---------- saved progress (localStorage, always wrapped) ---------- */
  function load() {
    var empty = { packed: [], listOpen: false };
    try {
      var raw = window.localStorage.getItem(KEY);
      if (!raw) return empty;
      var d = JSON.parse(raw);
      var packed = Array.isArray(d.packed) ? d.packed.filter(function (n) { return !!byId(n); }) : [];
      return { packed: packed, listOpen: !!d.listOpen };
    } catch (e) { return empty; }
  }
  function save() {
    try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode etc. */ }
  }
  var state = load();
  var ui = { pockets: { 1: false, 2: false }, cleanup: null, lastObject: null, justOpened: false, fromPacking: false };

  function isPacked(id) { return state.packed.indexOf(id) !== -1; }
  function nextSuggested(after) {
    var list = OBJ.filter(function (o) { return !isPacked(o.id); });
    if (after) {
      var later = list.filter(function (o) { return o.id > after; });
      if (later.length) return later[0];
    }
    return list[0] || null;
  }
  function allPacked() { return OBJ.every(function (o) { return isPacked(o.id); }); }

  function announce(msg) {
    var a = document.getElementById('announcer');
    a.textContent = '';
    setTimeout(function () { a.textContent = msg; }, 60);
  }

  /* ---------- header height (for sticky offsets) ---------- */
  var header = document.querySelector('.site-header');
  function measureHeader() {
    document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
  }
  window.addEventListener('resize', measureHeader);

  /* ---------- progress dots ---------- */
  function renderDots(currentId) {
    var next = nextSuggested();
    document.getElementById('dots').innerHTML = OBJ.map(function (o) {
      var done = isPacked(o.id);
      var cls = ['dot', done ? 'done' : '', next && next.id === o.id ? 'next' : '', currentId === o.id ? 'current' : ''].join(' ');
      return '<li><a class="' + cls + '" href="#/object/' + o.id + '"' +
        (currentId === o.id ? ' aria-current="page"' : '') +
        ' aria-label="Object ' + o.id + ': ' + W.attr(o.name) + ', ' + (done ? 'packed' : 'not packed yet') + '"' +
        ' title="' + o.id + '. ' + W.attr(o.name) + '"></a></li>';
    }).join('');
  }

  /* ---------- packing list ---------- */
  var plist = {
    toggle: document.querySelector('.plist-toggle'),
    card: document.getElementById('plist-card'),
    items: document.getElementById('plist-items'),
    count: document.getElementById('plist-count'),
    foot: document.getElementById('plist-foot'),
    render: function () {
      this.items.innerHTML = OBJ.map(function (o) {
        var packed = isPacked(o.id);
        return '<li data-id="' + o.id + '"><span class="pl-num" aria-hidden="true">' + o.id + '.</span>' +
          '<span class="pl-text">' + (packed ? W.todo(o.carry) : '<span class="pl-empty" aria-hidden="true">. . . . . . .</span><span class="sr-only">Not packed yet</span>') + '</span></li>';
      }).join('');
      this.count.textContent = state.packed.length + '/9';
      this.toggle.setAttribute('aria-label', 'Packing list, ' + state.packed.length + ' of 9 packed');
      this.foot.innerHTML = allPacked()
        ? '<a href="#/end">Everything’s packed. See the final page →</a>'
        : 'Pack an object to write its line here.';
      this.setOpen(state.listOpen, true);
    },
    setOpen: function (open, quiet) {
      state.listOpen = open;
      this.card.hidden = !open;
      this.toggle.setAttribute('aria-expanded', String(open));
      if (!quiet) save();
    },
    write: function (id) {
      var o = byId(id);
      this.render();
      this.setOpen(true);
      var li = this.items.querySelector('li[data-id="' + id + '"] .pl-text');
      if (!li) return;
      var text = W.plain(o.carry);
      var chars = Array.prototype.map.call(text, function (ch, i) {
        return '<span class="ch" style="--i:' + i + '">' + (ch === ' ' ? ' ' : ch.replace(/&/g, '&amp;').replace(/</g, '&lt;')) + '</span>';
      }).join('');
      li.innerHTML = '<span aria-hidden="true">' + chars + '</span><span class="sr-only">' + W.attr(text) + '</span>';
      li.parentNode.scrollIntoView({ block: 'nearest' });
    }
  };
  plist.toggle.addEventListener('click', function () { plist.setOpen(!state.listOpen); });
  document.querySelector('.plist-close').addEventListener('click', function () { plist.setOpen(false); plist.toggle.focus(); });
  document.getElementById('plist').addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && state.listOpen) { plist.setOpen(false); plist.toggle.focus(); }
  });

  /* =================================================================
     VIEWS
     ================================================================= */

  function renderOpening() {
    view.innerHTML =
      '<section class="view view-opening">' +
        '<div>' +
          '<div class="bag-stage bag-stage--hero" id="bag">' + D.backpack('A closed backpack') +
            '<button class="zip-pull" type="button" aria-label="Unzip the backpack to open it"><span class="zip-tab" aria-hidden="true"></span></button>' +
          '</div>' +
          '<h1 class="tagline" tabindex="-1" data-autofocus>' + C.site.tagline + '</h1>' +
          '<p class="hint">Grab the zipper pull and drag it to open the backpack.</p>' +
          '<p class="hint hint-small">(Or click it, or Tab to it and press Enter.) You can also <a href="essay.html">read it as an essay</a>.</p>' +
        '</div>' +
      '</section>';
    var stage = view.querySelector('#bag');
    var svg = stage.querySelector('svg');
    var pull = view.querySelector('.zip-pull');
    var gap = stage.querySelector('.bp-gap-main');
    var peek = stage.querySelector('.bp-peek');
    gap.style.transition = 'none';
    peek.style.transition = 'opacity .4s';

    // The main zipper is a curve from its right end to its left end (SVG units).
    var P = [[304, 120], [260, 100], [140, 100], [96, 120]];
    function bez(t) {
      var u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
      return [a * P[0][0] + b * P[1][0] + c * P[2][0] + d * P[3][0], a * P[0][1] + b * P[1][1] + c * P[2][1] + d * P[3][1]];
    }
    var t = 0, done = false, drag = null, raf = 0, timer = null;
    function setT(v) {
      t = Math.max(0, Math.min(1, v));
      var p = bez(t);
      pull.style.left = (p[0] / 460 * 100) + '%';
      pull.style.top = (p[1] / 500 * 100) + '%';
      gap.style.strokeDashoffset = t < 0.01 ? '1.05' : String(1 - t);
      peek.style.opacity = t > 0.75 ? '1' : '0';
    }
    function tFromX(clientX) {
      var r = svg.getBoundingClientRect();
      var x = (clientX - r.left) / r.width * 460, lo = 0, hi = 1;
      for (var i = 0; i < 24; i++) { var mid = (lo + hi) / 2; if (bez(mid)[0] > x) lo = mid; else hi = mid; }
      return (lo + hi) / 2;
    }
    function animateTo(target, ms, cb) {
      cancelAnimationFrame(raf);
      if (W.reduced()) { setT(target); if (cb) cb(); return; }
      var from = t, start = performance.now();
      (function step(now) {
        var k = Math.min(1, (now - start) / ms), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        setT(from + (target - from) * e);
        if (k < 1) raf = requestAnimationFrame(step); else if (cb) cb();
      })(start);
    }
    function finish() {
      if (done) return;
      done = true; drag = null;
      pull.setAttribute('aria-disabled', 'true');
      announce('Unzipping the backpack.');
      animateTo(1, 250 + 1000 * (1 - t), function () {
        timer = setTimeout(function () { ui.justOpened = true; location.hash = '#/pack'; }, W.reduced() ? 100 : 450);
      });
    }
    pull.addEventListener('pointerdown', function (e) {
      if (done || (e.button !== undefined && e.button !== 0)) return;
      e.preventDefault();
      try { pull.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      cancelAnimationFrame(raf);
      drag = { x: e.clientX, moved: false };
      stage.classList.add('dragging');
    });
    pull.addEventListener('pointermove', function (e) {
      if (!drag) return;
      if (Math.abs(e.clientX - drag.x) > 3) drag.moved = true;
      if (drag.moved) setT(tFromX(e.clientX));   // the pull follows the mouse along the zipper
    });
    function release() {
      if (!drag) return;
      var moved = drag.moved;
      drag = null;
      stage.classList.remove('dragging');
      if (!moved || t > 0.55) finish();          // a plain click, or pulled far enough
      else animateTo(0, 450);                    // not far enough: it slides back
    }
    pull.addEventListener('pointerup', release);
    pull.addEventListener('pointercancel', release);
    pull.addEventListener('click', function (e) { e.stopPropagation(); if (e.detail === 0) finish(); }); // keyboard
    stage.addEventListener('click', finish);
    setT(0);
    ui.cleanup = function () { clearTimeout(timer); cancelAnimationFrame(raf); };
    return { name: 'opening', title: '' };
  }

  function card(o, next) {
    var packed = isPacked(o.id);
    return '<li><a class="obj-card' + (packed ? ' is-packed' : '') + (next && next.id === o.id ? ' is-next' : '') + '" href="#/object/' + o.id + '">' +
      '<span class="obj-num" aria-hidden="true">' + o.id + '</span>' +
      '<span class="sr-only">Object ' + o.id + ': </span>' +
      '<span class="obj-ico" aria-hidden="true">' + D.icon(o.icon) + '</span>' +
      '<span class="obj-name">' + o.name + '</span>' +
      '<span class="obj-who">' + o.thinkersShort + '</span>' +
      (packed ? '<span class="obj-packed">packed ✓</span>' : '') +
      (next && next.id === o.id ? '<span class="sr-only"> (suggested next)</span>' : '') +
    '</a></li>';
  }

  function tray(chId, next) {
    var ch = W.chapter(chId);
    var hidden = chId < 3 && !ui.pockets[chId];
    return '<section class="tray tint-' + chId + '" id="tray-' + chId + '" aria-labelledby="tray-' + chId + '-h"' + (hidden ? ' hidden' : '') + '>' +
      '<h2 id="tray-' + chId + '-h"><span class="tray-place">' + ch.place + '</span>Chapter ' + chId + ': ' + ch.title + '</h2>' +
      '<ol class="obj-row">' + W.objectsIn(chId).map(function (o) { return card(o, next); }).join('') + '</ol>' +
    '</section>';
  }

  function renderPack() {
    var next = nextSuggested();
    if (ui.lastObject) {
      var lo = byId(ui.lastObject);
      if (lo && lo.chapter < 3) ui.pockets[lo.chapter] = true;
      ui.lastObject = null;
    }
    var nextCh = next ? next.chapter : 0;
    view.innerHTML =
      '<section class="view view-pack">' +
        '<div class="pack-head">' +
          '<h1 tabindex="-1" data-autofocus>Inside the backpack</h1>' +
          '<p class="lede">Open a pocket and pick something up. Go in any order you like; the numbers mark a suggested path from 1 to 9, and every object you finish is written onto the packing list.</p>' +
        '</div>' +
        '<div class="pack-layout">' +
          '<div class="bag-col">' +
            '<div class="bag-stage is-open' + (ui.pockets[1] ? ' front-open' : '') + '" id="bag">' +
              D.backpack('An open backpack with a front pocket, a main compartment, and a second backpack clipped to the side') +
              '<button type="button" class="hotspot hs-main' + (nextCh === 2 ? ' is-next' : '') + '" data-pocket="2" aria-expanded="' + ui.pockets[2] + '" aria-controls="tray-2">' +
                '<span class="chip">Main compartment</span><span class="sr-only">: Chapter 2, How Should I Live? Objects 4 to 8.</span></button>' +
              '<button type="button" class="hotspot hs-front' + (nextCh === 1 ? ' is-next' : '') + '" data-pocket="1" aria-expanded="' + ui.pockets[1] + '" aria-controls="tray-1">' +
                '<span class="chip">Front pocket</span><span class="sr-only">: Chapter 1, What Can I Know? Objects 1 to 3.</span></button>' +
              '<a class="hotspot hs-second' + (nextCh === 3 ? ' is-next' : '') + '" href="#/object/9">' +
                '<span class="chip">Second backpack</span><span class="sr-only">, clipped to the outside: Chapter 3, What Do I Owe Other People? Object 9.</span></a>' +
            '</div>' +
            (next
              ? '<p class="next-hint">Suggested next: <a href="#/object/' + next.id + '">' + next.id + '. ' + next.name + '</a></p>'
              : '<p class="next-hint">Everything is packed. <a href="#/end">Zip it up →</a></p>') +
          '</div>' +
          '<div class="trays">' +
            '<p class="tray-empty" id="tray-empty"' + (ui.pockets[1] || ui.pockets[2] ? ' hidden' : '') + '>Open the front pocket or the main compartment to see what’s inside.</p>' +
            tray(1, next) + tray(2, next) + tray(3, next) +
          '</div>' +
        '</div>' +
      '</section>';

    var stage = view.querySelector('#bag');
    Array.prototype.forEach.call(view.querySelectorAll('[data-pocket]'), function (btn) {
      btn.addEventListener('click', function () {
        var ch = +btn.getAttribute('data-pocket');
        ui.pockets[ch] = !ui.pockets[ch];
        btn.setAttribute('aria-expanded', String(ui.pockets[ch]));
        var t = view.querySelector('#tray-' + ch);
        t.hidden = !ui.pockets[ch];
        if (ch === 1) stage.classList.toggle('front-open', ui.pockets[1]);
        view.querySelector('#tray-empty').hidden = ui.pockets[1] || ui.pockets[2];
        announce((ch === 1 ? 'Front pocket' : 'Main compartment') + (ui.pockets[ch] ? ' opened.' : ' closed.'));
        if (ui.pockets[ch] && window.innerWidth < 900) {
          t.scrollIntoView({ behavior: W.reduced() ? 'auto' : 'smooth', block: 'nearest' });
        }
      });
    });
    ui.justOpened = false;
    return { name: 'pack', title: 'Inside the backpack' };
  }

  function renderObject(o) {
    ui.lastObject = o.id;
    var ch = W.chapter(o.chapter);
    var prev = byId(o.id - 1), next = byId(o.id + 1);
    var packed = isPacked(o.id);
    var gated = o.interaction.type === 'secondBackpack';
    var hid = gated ? ' hidden' : '';
    var also = (o.also || []).map(function (a) {
      return '<div class="margin-note"><p class="mn-head">Also in this pocket:</p><p><strong>' + a.who + '</strong>: ' + W.todo(a.note) + '</p></div>';
    }).join('');

    view.innerHTML =
      '<article class="view view-object tint-' + o.chapter + '" data-obj="' + o.id + '">' +
        '<nav class="obj-top" aria-label="Object navigation">' +
          '<a class="back" href="#/pack">← Back to the backpack</a>' +
          '<span class="crumb">Chapter ' + ch.id + ' · ' + ch.place + ' · Object ' + o.id + ' of 9</span>' +
        '</nav>' +
        '<div class="sheet"><div class="obj-grid">' +
          '<header class="obj-head">' +
            '<div class="obj-head-ico" aria-hidden="true">' + D.icon(o.icon) + '</div>' +
            '<p class="kicker">Object ' + o.id + ' · ' + o.name + '</p>' +
            '<h1 class="question" tabindex="-1" data-autofocus>' + W.todo(o.question) + '</h1>' +
          '</header>' +
          (gated ? '<div class="gate-slot"></div>' : '') +
          '<section class="sec sec-thinkers" aria-labelledby="h-th"' + hid + '><h2 class="sec-label" id="h-th">Thinker' + (o.thinkers.length > 1 ? 's' : '') + '</h2>' +
            '<ul class="thinkers">' + o.thinkers.map(function (t) { return '<li><strong>' + t.name + '</strong> ' + W.todo(t.note) + '</li>'; }).join('') + '</ul></section>' +
          '<section class="sec sec-story" aria-labelledby="h-st"' + hid + '><h2 class="sec-label" id="h-st">My story</h2>' + W.paras(o.story) + '</section>' +
          '<section class="sec sec-idea" aria-labelledby="h-id"' + hid + '><h2 class="sec-label" id="h-id">The idea</h2>' + W.paras(W.idea(o, true)) + '</section>' +
          (also ? '<aside class="obj-margin" aria-label="Margin notes"' + hid + '>' + also + '</aside>' : '') +
          '<section class="sec sec-interaction" aria-labelledby="h-ix"' + hid + '><h2 class="sec-label" id="h-ix">Interaction</h2><div class="ix ix-' + o.interaction.type + '"></div></section>' +
          '<section class="sec sec-carry" aria-labelledby="h-ca"' + hid + '><h2 class="sec-label" id="h-ca">What I carry</h2>' +
            '<p class="carry-note">' + W.todo(o.carry) + '</p>' +
            '<div class="pack-row">' +
              '<button type="button" class="btn btn-primary btn-pack"' + (packed ? ' disabled' : '') + '>' + (packed ? 'Packed ✓' : 'Pack it') + '</button>' +
              '<p class="pack-status" aria-live="polite">' + (packed ? 'This one is already on your packing list.' : 'When you’re ready, put this in the backpack. Its line goes onto your packing list.') + '</p>' +
              '<div class="pack-next"' + (packed ? '' : ' hidden') + '>' + nextLinks(o) + '</div>' +
            '</div>' +
          '</section>' +
        '</div></div>' +
        '<nav class="obj-pager" aria-label="Previous and next object">' +
          (prev ? '<a href="#/object/' + prev.id + '">← ' + prev.id + '. ' + prev.name + '</a>' : '<span></span>') +
          (next ? '<a href="#/object/' + next.id + '">' + next.id + '. ' + next.name + ' →</a>' : '<a href="#/pack">Back to the backpack →</a>') +
        '</nav>' +
      '</article>';

    var page = view.querySelector('.view-object');
    var timers = [];
    var ctx = { page: page, announce: announce, reduced: W.reduced, packedCount: function () { return state.packed.length; } };
    var fn = I[o.interaction.type];
    var ixCleanup = fn ? fn(page.querySelector('.ix'), o, ctx) : null;

    var btn = page.querySelector('.btn-pack');
    btn.addEventListener('click', function () {
      if (isPacked(o.id)) return;
      state.packed.push(o.id);
      save();
      renderDots(o.id);
      plist.write(o.id);
      btn.disabled = true;
      btn.textContent = 'Packed ✓';
      var status = page.querySelector('.pack-status');
      var nx = page.querySelector('.pack-next');
      nx.innerHTML = nextLinks(o);
      nx.hidden = false;
      if (allPacked()) {
        status.textContent = 'Packed. That’s all nine. Zipping up the backpack…';
        timers.push(setTimeout(function () { ui.fromPacking = true; location.hash = '#/end'; }, W.reduced() ? 2500 : 4200));
      } else {
        status.textContent = 'Packed. “' + W.plain(o.carry) + '” is now on your packing list.';
      }
    });

    ui.cleanup = function () {
      timers.forEach(clearTimeout);
      if (typeof ixCleanup === 'function') ixCleanup();
    };
    return { name: 'object', title: o.id + '. ' + W.plain(o.name), current: o.id };
  }

  function nextLinks(o) {
    if (allPacked()) return '<a class="btn btn-primary" href="#/end">Zip up the backpack →</a>';
    var nx = nextSuggested(o.id);
    return (nx ? '<a class="btn" href="#/object/' + nx.id + '">Next: ' + nx.id + '. ' + nx.name + ' →</a>' : '') +
      '<a class="btn btn-quiet" href="#/pack">Back to the backpack</a>';
  }

  function renderEnd() {
    if (!allPacked()) {
      var left = OBJ.filter(function (o) { return !isPacked(o.id); });
      view.innerHTML =
        '<section class="view view-locked">' +
          '<h1 tabindex="-1" data-autofocus>Not packed yet</h1>' +
          '<p>The final page appears once all nine objects are on the packing list. Still to pack:</p>' +
          '<ul>' + left.map(function (o) { return '<li><a href="#/object/' + o.id + '">' + o.id + '. ' + o.name + '</a></li>'; }).join('') + '</ul>' +
          '<p><a href="#/pack">← Back to the backpack</a></p>' +
        '</section>';
      return { name: 'locked', title: 'Not packed yet' };
    }
    var groups = C.chapters.map(function (ch) {
      return '<h3>' + ch.place + ' · ' + ch.title + '</h3><ol>' +
        W.objectsIn(ch.id).map(function (o) {
          return '<li><span class="pl-num" aria-hidden="true">' + o.id + '.</span>' + W.todo(o.carry) + '</li>';
        }).join('') + '</ol>';
    }).join('');
    view.innerHTML =
      '<section class="view view-end">' +
        '<div class="bag-stage bag-stage--small is-open" id="bag">' + D.backpack('The backpack, zipped closed') +
          '<span class="zip-pull is-static" style="--x:20.9%" aria-hidden="true"><span class="zip-tab"></span></span></div>' +
        '<div class="reflection pending">' +
          '<h1 tabindex="-1" data-autofocus>What I carry</h1>' +
          '<p class="lede">Nine objects, nine questions. Here is everything on the packing list.</p>' +
          '<div class="final-list"><h2>Packing list</h2>' + groups + '</div>' +
          '<div class="conclusion">' + W.paras(C.conclusion) + '</div>' +
          '<p class="end-actions">' +
            '<a class="btn btn-primary" href="essay.html">Read it as an essay</a>' +
            '<a class="btn" href="#/sources">Sources</a>' +
            '<a class="btn btn-quiet" href="#/pack">Open the backpack again</a>' +
            '<button type="button" class="btn btn-quiet unpack">Unpack everything and start over</button>' +
          '</p>' +
        '</div>' +
      '</section>';
    var stage = view.querySelector('#bag');
    var refl = view.querySelector('.reflection');
    var t1, t2;
    // next frame: zip it closed, then reveal the reflection
    t1 = setTimeout(function () { stage.classList.add('closing'); announce('The backpack zips closed.'); }, W.reduced() ? 0 : 400);
    t2 = setTimeout(function () { refl.classList.remove('pending'); }, W.reduced() ? 50 : 1900);
    view.querySelector('.unpack').addEventListener('click', function () {
      if (!window.confirm('Unpack everything? This clears your packing list on this device.')) return;
      state.packed = [];
      save();
      ui.pockets = { 1: false, 2: false };
      location.hash = '#/';
    });
    ui.cleanup = function () { clearTimeout(t1); clearTimeout(t2); };
    return { name: 'end', title: 'What I carry' };
  }

  function renderSources() {
    view.innerHTML =
      '<section class="view view-sources">' +
        '<p style="max-width:780px;margin:0 auto"><a class="back" href="#/pack">← Back to the backpack</a></p>' +
        '<div class="tag">' +
          '<h1 tabindex="-1" data-autofocus>Sources</h1>' +
          '<p class="tag-sub">Sewn inside the backpack. Contents: borrowed ideas, carried with thanks.</p>' +
          W.sourcesHTML() +
        '</div>' +
      '</section>';
    return { name: 'sources', title: 'Sources' };
  }

  /* ---------- router ---------- */
  var first = true;
  function route() {
    if (ui.cleanup) { try { ui.cleanup(); } catch (e) { /* ignore */ } ui.cleanup = null; }
    var parts = location.hash.replace(/^#\/?/, '').split('/');
    var v;
    if (parts[0] === 'pack') v = renderPack();
    else if (parts[0] === 'object' && byId(+parts[1])) v = renderObject(byId(+parts[1]));
    else if (parts[0] === 'end') v = renderEnd();
    else if (parts[0] === 'sources') v = renderSources();
    else v = renderOpening();
    // on phones the open list would cover the page, so close it when moving on
    if (window.innerWidth < 700) state.listOpen = false;
    document.body.setAttribute('data-view', v.name);
    document.title = v.title ? v.title + ' · What I Carry' : 'What I Carry';
    renderDots(v.current);
    plist.render();
    measureHeader();
    window.scrollTo(0, 0);
    if (!first) {
      var f = view.querySelector('[data-autofocus]') || view;
      f.focus({ preventScroll: true });
    }
    first = false;
  }
  window.addEventListener('hashchange', route);
  route();
})();
