/* Small shared helpers used by the backpack and the essay page. */
(function () {
  'use strict';
  var C = window.CONTENT;
  var W = (window.WIC = {});

  /* Wrap every [TODO: ...] in a highlight so it's easy to spot. */
  W.todo = function (s) {
    return String(s == null ? '' : s).replace(/\[TODO[^\]]*\]/g, function (m) {
      return '<mark class="todo">' + m + '</mark>';
    });
  };

  /* Text without HTML tags (for alt text, aria labels, announcements). */
  W.plain = function (s) {
    var d = document.createElement('div');
    d.innerHTML = String(s == null ? '' : s);
    return d.textContent;
  };

  /* Safe for use inside an HTML attribute. */
  W.attr = function (s) {
    return W.plain(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  };

  W.paras = function (arr) {
    if (!arr) return '';
    if (!Array.isArray(arr)) arr = [arr];
    return arr.filter(Boolean).map(function (p) {
      return /^\s*<(ul|ol)/.test(p) ? W.todo(p) : '<p>' + W.todo(p) + '</p>'; // lists stay lists
    }).join('');
  };

  W.reduced = function () {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  };

  W.chapter = function (id) {
    return C.chapters.filter(function (c) { return c.id === id; })[0];
  };

  W.objectsIn = function (chId) {
    return C.objects.filter(function (o) { return o.chapter === chId; });
  };

  /* Object 2's idea text contains {{shift}}: the sentence that changes. */
  W.idea = function (o, live) {
    var s = o.interaction && o.interaction.shift;
    return (o.idea || []).map(function (p) {
      if (!s || p.indexOf('{{shift}}') === -1) return p;
      var sentence = live
        ? '<span class="shift" data-shift>' + s.original + '</span>'
        : s.original;
      return p.replace('{{shift}}', sentence);
    });
  };

  W.sourcesHTML = function () {
    var S = C.sources;
    var list = function (arr) {
      return '<ul class="mla">' + arr.map(function (e) { return '<li>' + W.todo(e) + '</li>'; }).join('') + '</ul>';
    };
    var h = '<h2 class="src-h">Works cited</h2>' + list(S.main);
    if (S.supporting && S.supporting.length) {
      h += '<h2 class="src-h">Supporting thinkers</h2>' + list(S.supporting);
    }
    return h;
  };

  W.wait = function (ms) {
    return new Promise(function (r) { setTimeout(r, ms); });
  };
})();
