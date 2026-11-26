/* "Read as essay": every section in chapter order, no interactions. */
(function () {
  'use strict';
  var C = window.CONTENT, W = window.WIC, D = window.DRAW, t = W.todo;

  function transcript(lines, speakers) {
    return '<div class="transcript">' + lines.map(function (L) {
      return '<p><strong>' + t(speakers[L.who]) + ':</strong> ' + t(L.text) + '</p>';
    }).join('') + '</div>';
  }

  /* What each interaction contributes to the written essay. */
  function fromInteraction(o) {
    var d = o.interaction, h = '';
    switch (d.type) {
      case 'dialogue':
        h += '<p class="eo-sub">The snow-day dialogue</p>' + transcript(d.lines, d.speakers);
        h += '<p>Believed ✓ · True ✓ · Justified ✗. ' + t(d.conclusion) + '</p>';
        break;
      case 'labels':
        h += '<ul class="eo-list">' + d.labels.map(function (l) { return '<li><strong>“' + t(l.word) + '”</strong>: ' + t(l.note) + '</li>'; }).join('') + '</ul>';
        h += '<p>' + t(d.allPeeled) + '</p>';
        break;
      case 'compass':
        h += '<p class="eo-sub">' + t(d.ladder.example) + '</p><ul class="eo-list">' + d.ladder.zones.map(function (z) {
          return '<li><strong>' + t(z.label) + ':</strong> ' + t(z.note) + '</li>';
        }).join('') + '</ul>';
        break;
      case 'universalize':
        h += '<ul class="eo-list">' + d.maxims.map(function (m) { return '<li><strong>' + t(m.maxim) + '</strong> ' + t(m.world) + '</li>'; }).join('') + '</ul>';
        break;
      case 'climb':
        h += '<p><em>' + t(d.summitNote) + '</em></p>';
        break;
      case 'river':
        h += '<p class="eo-sub">Haikus</p>' + d.haikus.map(function (hk) {
          return '<p class="eo-haiku">' + hk.map(t).join('<br>') + '</p>';
        }).join('');
        break;
      case 'hold':
        h += W.paras(d.locked);
        break;
      case 'secondBackpack':
        h += '<p class="eo-sub">The conversation</p>' + transcript(d.scored.concat(d.opened), d.speakers);
        break;
    }
    return h;
  }

  function objectHTML(o) {
    var also = (o.also || []).map(function (a) {
      return '<aside class="eo-margin"><span>Also in this pocket:</span> <strong>' + a.who + '</strong>: ' + t(a.note) + '</aside>';
    }).join('');
    return '<article class="essay-obj" id="obj-' + o.id + '">' +
      '<div class="eo-head"><span class="eo-ico" aria-hidden="true">' + D.icon(o.icon) + '</span>' +
        '<div><p class="eo-kicker">Object ' + o.id + ' · ' + o.name + '</p><h3 class="eo-q">' + t(o.question) + '</h3></div></div>' +
      '<h4>Thinker' + (o.thinkers.length > 1 ? 's' : '') + '</h4>' +
      '<ul class="eo-list">' + o.thinkers.map(function (x) { return '<li><strong>' + x.name + '</strong> ' + t(x.note) + '</li>'; }).join('') + '</ul>' +
      '<h4>My story</h4>' + W.paras(o.story) +
      '<h4>The idea</h4>' + W.paras(W.idea(o, false)) +
      (o.quote ? '<blockquote class="eo-quote"><p>“' + t(o.quote.text) + '”</p><cite>(' + t(o.quote.cite) + ')</cite></blockquote>' : '') +
      also +
      '<h4>Interaction</h4><p class="eo-note">' + t(o.interaction.essay) + '</p>' + fromInteraction(o) +
      '<h4>What I carry</h4><p class="eo-carry">' + t(o.carry) + '</p>' +
    '</article>';
  }

  var html = '<header class="essay-head">' +
    '<p class="eo-kicker">' + t(C.site.course) + '</p>' +
    '<h1>' + C.site.title + '</h1>' +
    '<p class="essay-sub">' + C.site.tagline + '</p>' +
    '<p class="essay-author">' + t(C.site.author) + '</p></header>';

  html += '<nav class="toc" aria-label="Contents"><h2>Contents</h2><ol>' +
    '<li><a href="#intro">Introduction</a></li>' +
    C.chapters.map(function (ch) {
      return '<li><a href="#ch-' + ch.id + '">Chapter ' + ch.id + ': ' + ch.title + '</a><ol>' +
        W.objectsIn(ch.id).map(function (o) { return '<li><a href="#obj-' + o.id + '">' + o.id + '. ' + o.name + '</a></li>'; }).join('') + '</ol></li>';
    }).join('') +
    '<li><a href="#conclusion">Conclusion</a></li><li><a href="#sources">Sources</a></li></ol></nav>';

  html += '<section id="intro" class="essay-sec"><h2>Introduction</h2>' + W.paras(C.intro) + '</section>';

  C.chapters.forEach(function (ch) {
    html += '<section class="essay-chapter tint-' + ch.id + '" id="ch-' + ch.id + '">' +
      '<h2 class="chapter-h"><span>' + ch.place + '</span>Chapter ' + ch.id + ': ' + ch.title + '</h2>' +
      W.objectsIn(ch.id).map(objectHTML).join('') + '</section>';
  });

  html += '<section id="conclusion" class="essay-sec"><h2>Conclusion</h2>' +
    '<div class="eo-packlist"><p class="eo-sub">The packing list</p><ol>' +
      C.objects.map(function (o) { return '<li>' + t(o.carry) + '</li>'; }).join('') + '</ol></div>' +
    W.paras(C.conclusion) + '</section>';

  html += '<section id="sources" class="essay-sec essay-sources"><h2>Sources</h2>' + W.sourcesHTML() + '</section>';

  document.getElementById('essay').innerHTML = html;
})();
