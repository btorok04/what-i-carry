/* One function per interaction type. Each gets (container, object, ctx)
   and may return a cleanup function that runs when the visitor leaves. */
(function () {
  'use strict';
  var W = window.WIC, D = window.DRAW;
  var I = (window.INTERACTIONS = {});
  var t = W.todo;

  function $(root, sel) { return root.querySelector(sel); }
  function $$(root, sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function capture(node, e) { try { node.setPointerCapture(e.pointerId); } catch (err) { /* synthetic or lost pointer */ } }

  /* ================================================================ 1
     Snow-day dialogue → prediction → Believed / True / Justified      */
  I.dialogue = function (el, o, ctx) {
    var d = o.interaction, timers = [];
    el.innerHTML =
      '<p class="ix-intro">' + t(d.intro) + '</p>' +
      '<div class="chat" role="log" aria-label="Snow-day dialogue"></div>' +
      '<div class="chat-controls"><button type="button" class="btn next-line">Play the conversation</button></div>' +
      '<div class="predict" hidden><p class="predict-q">' + t(d.prompt) + '</p>' +
        '<div class="predict-choices">' + d.choices.map(function (c, i) {
          return '<button type="button" class="btn btn-choice" data-i="' + i + '">' + t(c.label) + '</button>';
        }).join('') + '</div></div>' +
      '<ul class="checks" hidden aria-label="Is it knowledge?">' + d.checks.map(function (c) {
        return '<li class="check ' + (c.ok ? 'ok' : 'no') + '"><span class="box" aria-hidden="true">' + (c.ok ? '✓' : '✗') + '</span>' +
          '<strong>' + c.label + '<span class="sr-only">: ' + (c.ok ? 'yes' : 'no') + '</span></strong><span class="check-note">' + t(c.note) + '</span></li>';
      }).join('') + '</ul>' +
      '<p class="ix-conclusion" hidden>' + t(d.conclusion) + '</p>' +
      '<button type="button" class="btn btn-quiet replay" hidden>Play again</button>';

    var chat = $(el, '.chat'), nextBtn = $(el, '.next-line'), predict = $(el, '.predict');
    var checks = $(el, '.checks'), concl = $(el, '.ix-conclusion'), replay = $(el, '.replay');
    var i = 0;

    function bubble(who, text, name) {
      var b = document.createElement('div');
      b.className = 'bubble bubble-' + who;
      b.innerHTML = (name ? '<span class="bubble-who">' + t(name) + '</span>' : '') + '<p>' + t(text) + '</p>';
      chat.appendChild(b);
      return b;
    }
    nextBtn.addEventListener('click', function () {
      if (i < d.lines.length) {
        var L = d.lines[i++];
        bubble(L.who, L.text, d.speakers[L.who]);
        nextBtn.textContent = i < d.lines.length ? 'Next line' : 'Your turn';
      } else {
        nextBtn.parentNode.hidden = true;
        predict.hidden = false;
        $(predict, '.btn-choice').focus();
      }
    });
    $$(el, '.btn-choice').forEach(function (b) {
      b.addEventListener('click', function () {
        var c = d.choices[+b.getAttribute('data-i')];
        $$(el, '.btn-choice').forEach(function (x) { x.disabled = true; });
        bubble('you', c.label, 'You');
        var fast = ctx.reduced();
        timers.push(setTimeout(function () {
          bubble('narrator', c.outcome);
          checks.hidden = false;
          $$(checks, '.check').forEach(function (li, k) {
            timers.push(setTimeout(function () { li.classList.add('in'); }, fast ? 0 : 500 + k * 800));
          });
          timers.push(setTimeout(function () {
            concl.hidden = false; replay.hidden = false;
            ctx.announce('Believed: yes. True: yes. Justified: no. ' + W.plain(d.conclusion));
          }, fast ? 0 : 500 + d.checks.length * 800));
        }, fast ? 0 : 700));
      });
    });
    replay.addEventListener('click', function () {
      timers.forEach(clearTimeout);
      chat.innerHTML = ''; i = 0;
      nextBtn.parentNode.hidden = false; nextBtn.textContent = 'Play the conversation';
      predict.hidden = true; checks.hidden = true; concl.hidden = true; replay.hidden = true;
      $$(el, '.btn-choice').forEach(function (x) { x.disabled = false; });
      $$(checks, '.check').forEach(function (li) { li.classList.remove('in'); });
      nextBtn.focus();
    });
    return function () { timers.forEach(clearTimeout); };
  };

  /* ================================================================ 2
     "Are you awake?": blur + one already-read sentence changes        */
  I.dream = function (el, o, ctx) {
    var d = o.interaction, page = ctx.page, changed = false, timer = null;
    el.innerHTML =
      '<p class="ix-intro">' + t(d.intro) + '</p>' +
      '<div class="switch-row">' +
        '<span class="switch-label" id="awake-label">' + t(d.label) + '</span>' +
        '<button type="button" class="switch" role="switch" aria-checked="true" aria-labelledby="awake-label">' +
          '<span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>' +
          '<span class="switch-text" aria-hidden="true">Yes, awake</span></button>' +
      '</div>' +
      '<div class="notice" hidden><p>' + t(d.notice) + '</p><button type="button" class="btn btn-quiet show-me">' + t(d.reveal) + '</button></div>';
    var sw = $(el, '.switch'), txt = $(el, '.switch-text'), notice = $(el, '.notice');
    var span = page.querySelector('[data-shift]');

    function showNotice() {
      if (!notice.hidden) return;
      notice.hidden = false;
      ctx.announce(W.plain(d.notice));
    }
    sw.addEventListener('click', function () {
      var awake = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', String(awake));
      txt.textContent = awake ? 'Yes, awake' : 'Dreaming…';
      page.classList.toggle('dreaming', !awake);
      if (!awake && !changed && span) {
        // swap the sentence while everything is blurry
        timer = setTimeout(function () { span.innerHTML = d.shift.changed; changed = true; }, ctx.reduced() ? 0 : 700);
      }
      if (awake && changed) showNotice();
      if (!awake) {
        clearTimeout(this._n);
        this._n = setTimeout(function () { if (changed) showNotice(); }, 6000);
      }
    });
    $(el, '.show-me').addEventListener('click', function () {
      if (!span) return;
      if (sw.getAttribute('aria-checked') === 'false') sw.click();
      span.classList.add('reveal');
      if (!span.parentNode.querySelector('.shift-was')) {
        var was = document.createElement('span');
        was.className = 'shift-was';
        was.textContent = 'Before you dreamed, it said: “' + W.plain(d.shift.original) + '”';
        span.insertAdjacentElement('afterend', was);
      }
      span.scrollIntoView({ behavior: ctx.reduced() ? 'auto' : 'smooth', block: 'center' });
    });
    return function () { clearTimeout(timer); clearTimeout(sw._n); page.classList.remove('dreaming'); };
  };

  /* ================================================================ 3
     Word labels peel off a figure                                     */
  I.labels = function (el, o, ctx) {
    var d = o.interaction;
    var pos = [
      { x: 50, y: 11, r: -6 }, { x: 24, y: 42, r: 5 }, { x: 77, y: 47, r: -4 },
      { x: 50, y: 62, r: 3 },  { x: 30, y: 82, r: -3 }, { x: 72, y: 86, r: 6 }
    ];
    el.innerHTML =
      '<p class="ix-intro">' + t(d.intro) + '</p>' +
      '<div class="labelled">' + D.figure() +
        '<ul class="stickers" aria-label="Labels">' + d.labels.slice(0, 6).map(function (l, i) {
          var p = pos[i];
          return '<li style="--x:' + p.x + '%;--y:' + p.y + '%;--r:' + p.r + 'deg">' +
            '<button type="button" class="sticker" data-i="' + i + '" aria-describedby="peel-note">' + t(l.word) + '</button></li>';
        }).join('') + '</ul></div>' +
      '<div class="peel-note" id="peel-note" aria-live="polite"><p>Peel a label to see what it leaves out.</p></div>' +
      '<p class="peel-count" aria-hidden="true"></p>';
    var note = $(el, '.peel-note'), count = $(el, '.peel-count'), peeled = {};
    var stickers = $$(el, '.sticker');

    function peel(b) {
      var l = d.labels[+b.getAttribute('data-i')];
      stickers.forEach(function (s) { s.classList.remove('is-active'); });
      b.classList.add('peeled', 'is-active');
      peeled[b.getAttribute('data-i')] = true;
      var n = Object.keys(peeled).length;
      note.innerHTML = '<p><span class="peel-word">“' + t(l.word) + '”</span><br>' + t(l.note) + '</p>' +
        (n === stickers.length ? '<p style="margin-top:.6rem"><em>' + t(d.allPeeled) + '</em></p>' : '');
      count.textContent = n + ' of ' + stickers.length + ' labels peeled';
    }
    stickers.forEach(function (b) {
      b.addEventListener('mouseenter', function () { peel(b); });
      b.addEventListener('focus', function () { peel(b); });
      b.addEventListener('click', function () { peel(b); });
      b.addEventListener('mouseleave', function () { b.classList.remove('is-active'); });
      b.addEventListener('blur', function () { b.classList.remove('is-active'); });
    });
  };

  /* ================================================================ 4
     Compass: golden-mean needle, then bad → good → better → best      */
  function makeDial(host, opts) {
    // opts: { zones:[labels], discrete:bool, value, label, onZone(k) }
    host.innerHTML = '<div class="dial ' + opts.cls + '" role="slider" tabindex="0" aria-label="' + W.attr(opts.label) + '" aria-valuemin="0" aria-valuemax="100">' + D.dial(opts.zones) + '</div>';
    var dial = $(host, '.dial'), svg = $(host, 'svg'), needle = $(host, '.needle');
    var n = opts.zones.length, value = opts.value, zone = -1, dragging = false;
    function centre(k) { return (k + 0.5) * 100 / n; }
    function set(v, fromKey) {
      v = clamp(v, 0, 100);
      if (opts.discrete) v = centre(clamp(Math.floor(v / (100 / n)), 0, n - 1));
      value = v;
      needle.setAttribute('transform', 'rotate(' + (v * 1.8 - 90).toFixed(1) + ' 150 160)');
      var k = clamp(Math.floor(v / (100 / n)), 0, n - 1);
      dial.setAttribute('aria-valuenow', String(Math.round(v)));
      dial.setAttribute('aria-valuetext', W.plain(opts.zones[k]));
      $$(host, '.dial-label').forEach(function (lab, j) { lab.classList.toggle('active', j === k); });
      if (k !== zone) { zone = k; opts.onZone(k); }
    }
    function fromPointer(e) {
      var r = svg.getBoundingClientRect();
      // svg viewBox is -30..330 x 0..186; centre at (150,160)
      var sx = (e.clientX - r.left) / r.width * 360 - 30;
      var sy = (e.clientY - r.top) / r.height * 186;
      var ang = Math.atan2(160 - sy, sx - 150); // 0 = right, PI = left
      if (ang < 0) ang = sx < 150 ? Math.PI : 0;
      set((1 - ang / Math.PI) * 100);
    }
    dial.addEventListener('pointerdown', function (e) {
      dragging = true; capture(dial, e); fromPointer(e); e.preventDefault(); dial.focus({ preventScroll: true });
    });
    dial.addEventListener('pointermove', function (e) { if (dragging) fromPointer(e); });
    function stop() { dragging = false; }
    dial.addEventListener('pointerup', stop);
    dial.addEventListener('pointercancel', stop);
    dial.addEventListener('keydown', function (e) {
      var step = opts.discrete ? 100 / n : 4, k = e.key;
      if (k === 'ArrowRight' || k === 'ArrowUp') set(value + step);
      else if (k === 'ArrowLeft' || k === 'ArrowDown') set(value - step);
      else if (k === 'PageUp') set(value + 20);
      else if (k === 'PageDown') set(value - 20);
      else if (k === 'Home') set(0);
      else if (k === 'End') set(100);
      else return;
      e.preventDefault();
    });
    set(value);
    return { set: set, relabel: function (zones) {
      opts.zones = zones;
      $$(host, '.dial-label').forEach(function (lab, j) { lab.textContent = W.plain(zones[j]); });
      zone = -1; set(value);
    } };
  }

  I.compass = function (el, o) {
    var d = o.interaction, tri = 0;
    el.innerHTML =
      '<div class="dial-block">' +
        '<p class="ix-intro">' + t(d.intro) + '</p>' +
        '<fieldset class="seg"><legend>Choose a virtue</legend>' + d.triads.map(function (x, i) {
          return '<button type="button" data-t="' + i + '" aria-pressed="' + (i === 0) + '">' + t(x.name) + '</button>';
        }).join('') + '</fieldset>' +
        '<div class="dial-host dh-mean"></div>' +
        '<p class="dial-help">Deficiency ← the mean → excess</p>' +
        '<div class="dial-out out-mean" aria-live="polite"></div>' +
        '<p class="dial-help">' + t(d.meanNote) + '</p>' +
      '</div>' +
      '<div class="dial-block">' +
        '<p class="ix-intro">' + t(d.ladder.intro) + '</p>' +
        '<p class="ladder-example">' + t(d.ladder.example) + '</p>' +
        '<div class="dial-host dh-ladder"></div>' +
        '<div class="dial-out out-ladder" aria-live="polite"></div>' +
      '</div>';
    var outMean = $(el, '.out-mean'), outLad = $(el, '.out-ladder');
    function zonesOf(i) { return d.triads[i].zones.map(function (z) { return z.label; }); }
    function showMean(k) {
      var z = d.triads[tri].zones[k];
      outMean.innerHTML = '<p class="dial-kind">' + z.kind + '</p><p class="dial-name">' + t(z.label) + '</p><p class="dial-note">' + t(z.note) + '</p>';
    }
    var mean = makeDial($(el, '.dh-mean'), {
      cls: 'dial--mean', zones: zonesOf(0), value: 16, label: 'Golden mean compass needle', onZone: showMean
    });
    $$(el, '.seg button').forEach(function (b) {
      b.addEventListener('click', function () {
        tri = +b.getAttribute('data-t');
        $$(el, '.seg button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        mean.relabel(zonesOf(tri));
      });
    });
    makeDial($(el, '.dh-ladder'), {
      cls: 'dial--ladder', discrete: true, zones: d.ladder.zones.map(function (z) { return z.label; }), value: 12.5,
      label: 'Bad, good, better, best dial',
      onZone: function (k) {
        var z = d.ladder.zones[k];
        outLad.innerHTML = '<p class="dial-kind">' + (k + 1) + ' of ' + d.ladder.zones.length + '</p><p class="dial-name">' + t(z.label) + '</p><p class="dial-note">' + t(z.note) + '</p>';
      }
    });
  };

  /* ================================================================ 5
     Universalize a maxim across a crowd                               */
  I.universalize = function (el, o, ctx) {
    var d = o.interaction, timers = [];
    var COLS = el.clientWidth < 520 ? 7 : 12, ROWS = 5, ME = { c: Math.floor((COLS - 1) / 2), r: 2 };
    var MAXD = Math.max(ME.c, COLS - 1 - ME.c) + 2;
    el.innerHTML =
      '<p class="ix-intro">' + t(d.intro) + '</p>' +
      '<fieldset class="maxims"><legend>My maxim (my personal rule)</legend>' + d.maxims.map(function (m, i) {
        return '<label class="maxim"><input type="radio" name="maxim" value="' + i + '"> <span>' + t(m.maxim) + '</span></label>';
      }).join('') + '</fieldset>' +
      '<div class="uni-actions"><button type="button" class="btn btn-primary go" disabled>Universalize</button>' +
        '<button type="button" class="btn btn-quiet reset" hidden>Reset the world</button></div>' +
      D.crowd(COLS, ROWS) +
      '<div class="world" aria-live="polite"><p class="dial-help" style="text-align:left">Pick a maxim to begin. You are the orange figure in the middle.</p></div>';
    var go = $(el, '.go'), reset = $(el, '.reset'), crowd = $(el, '.crowd'), world = $(el, '.world');
    var people = $$(crowd, '.p');
    people.forEach(function (p) {
      var c = +p.getAttribute('data-c'), r = +p.getAttribute('data-r');
      if (c === ME.c && r === ME.r) p.classList.add('me');
      p.style.setProperty('--tilt', ((Math.random() * 50) - 25).toFixed(0) + 'deg');
    });
    function choice() { var c = $(el, 'input[name=maxim]:checked'); return c ? d.maxims[+c.value] : null; }
    $$(el, 'input[name=maxim]').forEach(function (r) {
      r.addEventListener('change', function () { clear(); go.disabled = false; });
    });
    function clear() {
      timers.forEach(clearTimeout); timers = [];
      crowd.classList.remove('broken', 'whole');
      people.forEach(function (p) { p.classList.remove('adopt'); p.style.removeProperty('--d'); });
    }
    go.addEventListener('click', function () {
      var m = choice(); if (!m) return;
      clear();
      var fast = ctx.reduced();
      people.forEach(function (p) {
        var c = +p.getAttribute('data-c'), r = +p.getAttribute('data-r');
        var dist = Math.abs(c - ME.c) + Math.abs(r - ME.r);
        p.style.setProperty('--d', (fast ? 0 : dist * 160) + 'ms');
        p.classList.add('adopt');
      });
      world.innerHTML = '<p><em>Everyone now follows the rule: “' + t(m.maxim) + '”</em></p>';
      var total = fast ? 0 : MAXD * 160 + 400;
      timers.push(setTimeout(function () {
        crowd.classList.add(m.outcome);
        world.innerHTML = '<p><span class="world-verdict ' + m.outcome + '">' +
          (m.outcome === 'broken' ? 'The world stops working.' : 'The world holds together.') + '</span>' + t(m.world) + '</p>';
      }, total));
      reset.hidden = false;
    });
    reset.addEventListener('click', function () {
      clear(); reset.hidden = true;
      world.innerHTML = '<p class="dial-help" style="text-align:left">The world is back to normal. Try another maxim.</p>';
      go.focus();
    });
    return function () { timers.forEach(clearTimeout); };
  };

  /* ================================================================ 6
     Scroll to climb; the next peak appears at the summit              */
  I.climb = function (el, o, ctx) {
    var d = o.interaction;
    el.innerHTML =
      '<p class="ix-intro">' + t(d.intro) + ' <button type="button" class="btn btn-quiet skip" style="margin-left:.4rem">Skip to the summit</button></p>' +
      '<div class="climb"><div class="climb-sticky">' + D.mountain() +
        '<p class="climb-status" aria-live="polite">Trailhead</p></div></div>' +
      '<p class="summit-note" hidden>' + t(d.summitNote) + '</p>' +
      '<figure class="photo"><img alt="' + W.attr(d.photo.alt) + '" hidden>' +
        '<div class="photo-fallback">' + D.summitSketch() + '</div>' +
        '<figcaption>' + t(d.photo.caption) + '</figcaption></figure>';
    var box = $(el, '.climb'), path = $(el, '.trail'), climber = $(el, '.climber');
    var status = $(el, '.climb-status'), svgM = $(el, '.mountain'), note = $(el, '.summit-note');
    var len = path.getTotalLength(), stage = '', summited = false, raf = 0;

    var img = $(el, '.photo img'), fb = $(el, '.photo-fallback');
    img.addEventListener('load', function () { img.hidden = false; fb.hidden = true; });
    img.addEventListener('error', function () { img.hidden = true; fb.hidden = false; });
    img.src = d.photo.src;

    function update() {
      raf = 0;
      var r = box.getBoundingClientRect(), vh = window.innerHeight;
      var p = clamp((vh * 0.35 - r.top) / (r.height - vh * 0.75), 0, 1);
      var pt = path.getPointAtLength(p * len);
      climber.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ' ' + pt.y.toFixed(1) + ')');
      var s = p < 0.03 ? 'Trailhead' : p < 0.5 ? 'Climbing…' : p < 0.97 ? 'Almost there…' : 'Summit!';
      if (s !== stage) { stage = s; status.textContent = s; }
      if (p >= 0.97 && !summited) {
        summited = true;
        svgM.parentNode.classList.add('at-summit');
        note.hidden = false;
      }
    }
    function onScroll() { if (!raf) raf = requestAnimationFrame(update); }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    $(el, '.skip').addEventListener('click', function () {
      var r = box.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + r.bottom - window.innerHeight + 10, behavior: ctx.reduced() ? 'auto' : 'smooth' });
      setTimeout(function () { note.setAttribute('tabindex', '-1'); note.focus({ preventScroll: true }); }, ctx.reduced() ? 50 : 900);
    });
    update();
    return function () {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  };

  /* ================================================================ 7
     River stone, haikus, breathing pacer                              */
  I.river = function (el, o, ctx) {
    var d = o.interaction, timers = [], START = 14, END = 86;
    el.innerHTML =
      '<p class="ix-intro">' + t(d.intro) + '</p>' +
      '<p class="river-help">Mouse or touch: drag the stone. Keyboard: focus the stone, press ← to push upstream, Enter to let go.</p>' +
      '<div class="river">' + D.river() +
        '<span class="current-label" aria-hidden="true">current →</span>' +
        '<button type="button" class="stone" aria-label="River stone" aria-describedby="river-msg">' + D.stone() + '</button></div>' +
      '<p class="river-msg" id="river-msg" aria-live="polite">The stone is waiting at the top of the river.</p>' +
      '<button type="button" class="btn btn-quiet put-back" hidden>Put the stone back upstream</button>' +
      '<h3 class="sec-label" style="margin-top:1.8rem">Haikus</h3>' +
      '<div class="haikus">' + d.haikus.map(function (h) {
        return '<p class="haiku">' + h.map(function (line) { return '<span class="hl">' + t(line) + '</span>'; }).join('') + '</p>';
      }).join('') + '</div>' +
      '<h3 class="sec-label">Breathing pacer (optional)</h3>' +
      '<div class="breath-wrap"><button type="button" class="btn breath-toggle" aria-pressed="false">Start breathing pacer</button>' +
        '<div class="breath" hidden><div class="breath-circle" aria-hidden="true"><span class="breath-word">In</span></div>' +
        '<p class="breath-text" style="margin:0">Breathe in for 4, out for 6. Your mind will wander. Notice, and come back.</p></div></div>';

    var river = $(el, '.river'), stone = $(el, '.stone'), msg = $(el, '.river-msg'), putBack = $(el, '.put-back');
    var pos = START, drag = null, lastDragAt = 0;
    function place(p, cls) {
      stone.classList.remove('spring', 'dragging');
      if (cls) stone.classList.add(cls);
      pos = p;
      stone.style.setProperty('--pos', p + '%');
    }
    function say(s) { msg.textContent = s; }
    function drift() {
      if (pos >= END - 1) { say('It’s already resting downstream.'); return; }
      stone.classList.add('drifting');
      place(END);
      say('You let go. The current carries it.');
      timers.push(setTimeout(function () {
        stone.classList.remove('drifting');
        say('It went where the water was going, and it got there without a fight.');
        putBack.hidden = false;
      }, ctx.reduced() ? 0 : 5000));
    }
    function slideBack(from) {
      stone.classList.add('strain');
      place(from, 'spring');
      say('Against the current, the stone just slides back.');
      timers.push(setTimeout(function () { stone.classList.remove('strain'); }, 800));
    }
    stone.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      capture(stone, e);
      drag = { x: e.clientX, from: pos, minDx: 0, moved: false };
      stone.classList.add('dragging');
      stone.classList.remove('drifting');
    });
    stone.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var w = river.clientWidth, dx = e.clientX - drag.x;
      if (Math.abs(dx) > 4) drag.moved = true;
      drag.minDx = Math.min(drag.minDx, dx);
      var p = dx < 0 ? drag.from + Math.max(dx * 0.12, -40) / w * 100 // heavy resistance upstream
                     : drag.from + dx / w * 100;
      pos = clamp(p, 4, END);
      stone.style.setProperty('--pos', pos + '%');
    });
    function release() {
      if (!drag) return;
      var dr = drag; drag = null; lastDragAt = Date.now();
      stone.classList.remove('dragging');
      if (dr.minDx < -12) {
        slideBack(dr.from);
        timers.push(setTimeout(drift, ctx.reduced() ? 0 : 1400));
      } else {
        drift();
      }
    }
    stone.addEventListener('pointerup', release);
    stone.addEventListener('pointercancel', release);
    stone.addEventListener('click', function () { if (Date.now() - lastDragAt < 500) return; drift(); });
    stone.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        var from = pos;
        place(clamp(pos - 3, 4, END), 'spring');
        timers.push(setTimeout(function () { slideBack(from); }, 150));
      } else if (e.key === 'ArrowRight') { e.preventDefault(); drift(); }
    });
    putBack.addEventListener('click', function () {
      place(START, 'spring'); putBack.hidden = true; say('Back at the top of the river.'); stone.focus();
    });

    // haikus: one line at a time once they scroll into view
    var lines = $$(el, '.hl');
    function revealLines() {
      if (ctx.reduced()) { lines.forEach(function (l) { l.classList.add('in'); }); return; }
      lines.forEach(function (l, k) { timers.push(setTimeout(function () { l.classList.add('in'); }, k * 1100)); });
    }
    var io = null;
    if ('IntersectionObserver' in window && !ctx.reduced()) {
      io = new IntersectionObserver(function (entries) {
        if (entries.some(function (en) { return en.isIntersecting; })) { io.disconnect(); revealLines(); }
      }, { threshold: 0.4 });
      io.observe($(el, '.haikus'));
    } else { revealLines(); }

    // breathing pacer
    var bt = $(el, '.breath-toggle'), breath = $(el, '.breath'), circle = $(el, '.breath-circle'), word = $(el, '.breath-word');
    var bTimer = null, on = false;
    function cycle(inhale) {
      circle.classList.toggle('inhale', inhale);
      circle.classList.toggle('exhale', !inhale);
      word.textContent = inhale ? 'In' : 'Out';
      bTimer = setTimeout(function () { cycle(!inhale); }, inhale ? 4000 : 6000);
    }
    bt.addEventListener('click', function () {
      on = !on;
      bt.setAttribute('aria-pressed', String(on));
      bt.textContent = on ? 'Stop breathing pacer' : 'Start breathing pacer';
      breath.hidden = !on;
      clearTimeout(bTimer);
      if (on) { circle.className = 'breath-circle'; void circle.offsetWidth; cycle(true); }
    });

    return function () { timers.forEach(clearTimeout); clearTimeout(bTimer); if (io) io.disconnect(); };
  };

  /* ================================================================ 8
     Press and hold (3 s) to open: a small cost                        */
  I.hold = function (el, o, ctx) {
    var d = o.interaction, DURATION = 3000;
    el.innerHTML =
      '<p class="ix-intro">' + t(d.intro) + '</p>' +
      '<div class="hold-wrap">' +
        '<button type="button" class="hold-btn" aria-describedby="hold-help">' + D.ring() +
          '<span class="hold-icon" aria-hidden="true">' + D.icon('bowl') + '</span><span class="hold-label">Press and hold</span></button>' +
        '<p class="hold-help" id="hold-help"></p>' +
        '<p class="hold-msg" aria-live="polite"></p>' +
      '</div>' +
      '<div class="locked" hidden>' + W.paras(d.locked) + '</div>';
    var btn = $(el, '.hold-btn'), fill = $(el, '.ring-fill'), label = $(el, '.hold-label');
    var help = $(el, '.hold-help'), msg = $(el, '.hold-msg'), locked = $(el, '.locked');
    var p = 0, holding = false, last = 0, raf = 0, opened = false;

    function setHelp() {
      help.textContent = ctx.reduced()
        ? 'Reduced motion is on, so a single click (or Enter) opens it.'
        : 'Hold for about three seconds: mouse, finger, or hold the Space bar.';
    }
    setHelp();
    function draw() { fill.style.strokeDashoffset = String(1 - p); }
    function tick(now) {
      var dt = now - last; last = now;
      p = holding ? p + dt / DURATION : p - dt / 900;
      p = clamp(p, 0, 1);
      draw();
      if (p >= 1) { open(); return; }
      if (holding || p > 0) raf = requestAnimationFrame(tick); else raf = 0;
    }
    function start() {
      if (opened || holding) return;
      holding = true; btn.classList.add('holding'); label.textContent = 'Keep holding…'; msg.textContent = '';
      last = performance.now();
      if (!raf) raf = requestAnimationFrame(tick);
    }
    function stop() {
      if (!holding) return;
      holding = false; btn.classList.remove('holding');
      if (!opened) { label.textContent = 'Press and hold'; msg.textContent = 'Not yet. It asks a little more of you.'; }
    }
    function open() {
      opened = true; holding = false; p = 1; draw();
      if (raf) cancelAnimationFrame(raf); raf = 0;
      btn.classList.remove('holding'); btn.classList.add('opened');
      btn.setAttribute('aria-disabled', 'true');
      label.textContent = 'Opened';
      msg.textContent = 'You paid a small cost. It’s open.';
      locked.hidden = false;
      ctx.announce('Opened. ' + W.plain(d.locked[0] || ''));
    }
    btn.addEventListener('pointerdown', function (e) {
      if (ctx.reduced() || (e.button !== undefined && e.button !== 0)) return;
      e.preventDefault(); capture(btn, e); start();
    });
    btn.addEventListener('pointerup', stop);
    btn.addEventListener('pointercancel', stop);
    btn.addEventListener('pointerleave', stop);
    btn.addEventListener('lostpointercapture', stop);
    btn.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    btn.addEventListener('keydown', function (e) {
      if (e.key !== ' ' && e.key !== 'Enter') return;
      e.preventDefault();
      if (ctx.reduced()) { if (!opened) open(); return; }
      if (!e.repeat) start();
    });
    btn.addEventListener('keyup', function (e) {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); stop(); }
    });
    btn.addEventListener('click', function () { if (ctx.reduced() && !opened) open(); });
    return function () { if (raf) cancelAnimationFrame(raf); };
  };

  /* ================================================================ 9
     Set down your backpack → open theirs → scoreboard conversation    */
  I.secondBackpack = function (el, o, ctx) {
    var d = o.interaction, page = ctx.page, timers = [];
    var slot = page.querySelector('.gate-slot');
    var packed = ctx.packedCount();
    slot.innerHTML =
      '<div class="gate">' +
        '<p class="gate-text">' + t(d.gateText) + '</p>' +
        '<div class="gate-stage">' +
          '<div class="my-bag-slot"><div class="my-bag" role="img" aria-label="Your backpack, with ' + packed + ' of 9 objects packed">' + D.myBag() +
            '<span class="my-bag-label" aria-hidden="true">Your backpack · ' + packed + '/9</span></div></div>' +
          '<div class="their-bag" role="img" aria-label="Their backpack, still closed">' + D.theirBag() + '</div>' +
        '</div>' +
        '<button type="button" class="btn btn-primary set-down">Set down your backpack</button>' +
      '</div>';
    var gate = $(slot, '.gate'), myBag = $(slot, '.my-bag'), setDown = $(slot, '.set-down');

    setDown.addEventListener('click', function () {
      var fast = ctx.reduced();
      // FLIP: move my bag into the dock at the side, animating from where it was
      var before = myBag.getBoundingClientRect();
      document.body.appendChild(myBag); // dock it at the side of the window
      myBag.classList.add('docked');
      myBag.setAttribute('aria-label', 'Your backpack, set down beside you. It is still here.');
      $(myBag, '.my-bag-label').textContent = 'Your backpack (set down, still here)';
      var pick = document.createElement('button');
      pick.type = 'button'; pick.className = 'pickup'; pick.textContent = 'Pick it back up';
      pick.setAttribute('aria-label', 'Pick your backpack back up and return to it');
      pick.addEventListener('click', function () { location.hash = '#/pack'; });
      myBag.appendChild(pick);
      myBag.removeAttribute('role');
      if (!fast && myBag.animate) {
        var after = myBag.getBoundingClientRect();
        myBag.animate([
          { transform: 'translate(' + (before.left - after.left) + 'px,' + (before.top - after.top) + 'px) scale(' + (before.width / after.width) + ')', opacity: 1, filter: 'none' },
          { transform: 'none' }
        ], { duration: 1100, easing: 'cubic-bezier(.4,.1,.2,1)' });
      }
      setDown.remove();
      gate.classList.add('is-unlocked');
      $(gate, '.gate-text').textContent = W.plain(d.afterSetDown);
      $(gate, '.their-bag').setAttribute('aria-label', 'Their backpack, now open');

      timers.push(setTimeout(function () {
        var q = document.createElement('blockquote');
        q.className = 'big-quote'; q.setAttribute('tabindex', '-1');
        q.innerHTML = '<p>“' + t(o.quote.text) + '”</p><cite>(' + t(o.quote.cite) + ')</cite>';
        gate.insertAdjacentElement('afterend', q);
        $$(page, '.sec, .obj-margin').forEach(function (s) { s.hidden = false; });
        q.focus({ preventScroll: true });
        q.scrollIntoView({ behavior: fast ? 'auto' : 'smooth', block: 'center' });
        ctx.announce('You set your backpack down. It stays beside you. ' + W.plain(o.quote.text));
      }, fast ? 0 : 1300));
    });

    // --- the conversation with a scoreboard ---
    var sp = d.speakers;
    el.innerHTML =
      '<p class="ix-intro">' + t(d.intro) + '</p>' +
      '<div class="scoreboard" role="group" aria-label="Scoreboard">' +
        '<h3>Who’s winning?</h3>' +
        '<div class="score"><span class="score-who">' + t(sp.a) + '</span> <b class="s-a">0</b> <span aria-hidden="true">–</span> <b class="s-b">0</b> <span class="score-who">' + t(sp.b) + '</span></div>' +
        '<button type="button" class="btn btn-quiet put-away">Put the scoreboard away</button>' +
      '</div>' +
      '<p class="board-gone" hidden>Scoreboard put away.</p>' +
      '<div class="convo" role="log" aria-label="Conversation">' +
        '<div class="col col-a"><h4>' + t(sp.a) + '</h4></div>' +
        '<div class="col col-b"><h4>' + t(sp.b) + '</h4></div>' +
      '</div>' +
      '<div class="convo-actions"><button type="button" class="btn next-line">Start the conversation</button></div>' +
      '<p class="convo-msg" aria-live="polite"></p>';
    var board = $(el, '.scoreboard'), convo = $(el, '.convo'), next = $(el, '.next-line'), cmsg = $(el, '.convo-msg');
    var score = { a: 0, b: 0 }, i = 0, away = false;
    function addLine(L, scored, open) {
      var col = $(convo, '.col-' + L.who);
      var div = document.createElement('div');
      div.className = 'cline' + (open ? ' open' : '');
      div.innerHTML = '<p><span class="sr-only">' + W.attr(sp[L.who]) + ': </span>' + t(L.text) + '</p>' + (scored ? '<span class="point" aria-hidden="true">+1</span>' : '');
      col.appendChild(div);
      if (scored) { score[L.who]++; $(board, '.s-' + L.who).textContent = score[L.who]; }
    }
    next.addEventListener('click', function () {
      if (i < d.scored.length) {
        addLine(d.scored[i++], !away, false);
        next.textContent = 'Next line';
        if (i === d.scored.length) {
          next.disabled = true;
          if (!away) cmsg.textContent = W.plain(d.stuck);
        }
      }
    });
    $(el, '.put-away').addEventListener('click', function () {
      if (away) return;
      away = true;
      var fast = ctx.reduced();
      board.classList.add('away');
      timers.push(setTimeout(function () {
        board.hidden = true;
        $(el, '.board-gone').hidden = false;
        convo.classList.add('points-faded', 'together');
        while (i < d.scored.length) addLine(d.scored[i++], false, false);
        next.parentNode.hidden = true;
        cmsg.textContent = W.plain(d.putAway);
        d.opened.forEach(function (L, k) {
          timers.push(setTimeout(function () { addLine(L, false, true); }, fast ? 0 : 400 + k * 900));
        });
      }, fast ? 0 : 700));
    });
    return function () {
      timers.forEach(clearTimeout);
      if (myBag.parentNode === document.body) document.body.removeChild(myBag);
    };
  };
})();
