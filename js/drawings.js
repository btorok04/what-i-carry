/* All drawings are inline SVG strings. Colours come from CSS variables
   (see css/style.css), and the "rough" filter gives the hand-drawn wobble. */
(function () {
  'use strict';
  var D = (window.DRAW = {});
  var INK = 'stroke="var(--ink)" stroke-linecap="round" stroke-linejoin="round"';

  /* ---------- The main backpack (with the second one clipped on) ---------- */
  D.backpack = function (label) {
    return '' +
    '<svg class="bp" viewBox="0 0 460 500" role="img" aria-label="' + (label || 'A backpack') + '">' +
    '<g filter="url(#rough)" ' + INK + ' stroke-width="3">' +
      // shoulder straps peeking out behind
      '<path d="M90 150 C58 210 60 320 80 400" fill="none" stroke-width="16" stroke="var(--bag-dark)"/>' +
      '<path d="M90 150 C58 210 60 320 80 400" fill="none" stroke-width="3" opacity=".7"/>' +
      // handle
      '<path d="M172 72 C166 26 234 26 228 72" fill="none" stroke-width="10" stroke="var(--bag-dark)"/>' +
      '<path d="M172 72 C166 26 234 26 228 72" fill="none" stroke-width="3"/>' +
      // body
      '<path class="bp-body" d="M82 118 C80 80 120 64 200 64 C280 64 320 80 318 118 L330 428 C332 466 300 480 200 480 C100 480 68 466 70 428 Z" fill="var(--bag)"/>' +
      // stitching
      '<path d="M96 136 C150 124 250 124 304 136" fill="none" stroke-width="1.6" stroke-dasharray="3 7" opacity=".55"/>' +
      '<path d="M88 160 L84 420 C84 450 110 464 200 466 C290 464 316 450 316 420 L312 160" fill="none" stroke-width="1.6" stroke-dasharray="3 7" opacity=".45"/>' +
      // main zipper
      '<path d="M96 120 C140 100 260 100 304 120" fill="none" stroke-width="8"/>' +
      '<path d="M96 120 C140 100 260 100 304 120" fill="none" stroke="var(--paper)" stroke-width="3" stroke-dasharray="1.5 4" stroke-linecap="butt"/>' +
      '<path class="bp-gap bp-gap-main" pathLength="1" d="M304 120 C260 100 140 100 96 120" fill="none" stroke="var(--bag-inside)" stroke-width="26"/>' +
      // a hint of things inside the main compartment
      '<g class="bp-peek">' +
        '<path d="M150 112 l6 -22 l12 2 l-4 22" fill="var(--paper)" stroke-width="2.5"/>' +
        '<circle cx="236" cy="102" r="9" fill="var(--accent-soft)" stroke-width="2.5"/>' +
      '</g>' +
      // front pocket
      '<path class="bp-pocket" d="M112 300 C110 282 130 276 200 276 C270 276 290 282 288 300 L294 418 C295 444 276 452 200 452 C124 452 105 444 106 418 Z" fill="var(--bag-dark)"/>' +
      '<path d="M120 318 L116 416 C117 436 140 440 200 440 C260 440 283 436 284 416 L280 318" fill="none" stroke-width="1.6" stroke-dasharray="3 7" opacity=".5"/>' +
      '<path d="M124 300 C170 290 230 290 276 300" fill="none" stroke-width="7"/>' +
      '<path d="M124 300 C170 290 230 290 276 300" fill="none" stroke="var(--paper)" stroke-width="2.5" stroke-dasharray="1.5 4" stroke-linecap="butt"/>' +
      '<path class="bp-gap bp-gap-front" pathLength="1" d="M276 300 C230 290 170 290 124 300" fill="none" stroke="var(--bag-inside)" stroke-width="20"/>' +
      // front pocket zipper pull (decorative)
      '<path d="M276 300 l8 16" stroke-width="3"/><rect x="278" y="314" width="12" height="18" rx="4" fill="var(--paper)" stroke-width="2.5" transform="rotate(-25 284 323)"/>' +
      // side loop + carabiner + second backpack
      '<path d="M316 168 C330 166 332 186 318 188" fill="none" stroke-width="5" stroke="var(--bag-dark)"/>' +
      '<ellipse cx="346" cy="196" rx="22" ry="9" fill="none" stroke-width="4.5" stroke="var(--slate)" transform="rotate(32 346 196)"/>' +
      '<g class="bp-second">' +
        '<path d="M366 224 C360 200 396 196 396 222" fill="none" stroke-width="6" stroke="var(--bag2-dark)"/>' +
        '<path d="M366 224 C360 200 396 196 396 222" fill="none" stroke-width="2.5"/>' +
        '<path d="M340 238 C340 222 358 214 382 214 C406 214 424 222 424 238 L430 346 C431 362 414 368 382 368 C350 368 333 362 334 346 Z" fill="var(--bag2)"/>' +
        '<path d="M344 250 C368 240 398 240 420 250" fill="none" stroke-width="4"/>' +
        '<path d="M352 300 C352 292 360 290 382 290 C404 290 412 292 412 300 L414 344 C414 352 404 356 382 356 C360 356 350 352 350 344 Z" fill="var(--bag2-dark)" stroke-width="2.5"/>' +
        '<path d="M356 302 C372 298 392 298 408 302" fill="none" stroke-width="3"/>' +
      '</g>' +
    '</g></svg>';
  };

  /* ---------- Object icons (100 x 100) ---------- */
  var icons = {
    question:
      '<path d="M34 36 C33 14 68 10 70 32 C71 46 52 50 51 62 L51 70" fill="none" stroke-width="9" stroke="var(--accent)"/>' +
      '<path d="M34 36 C33 14 68 10 70 32 C71 46 52 50 51 62 L51 70" fill="none" stroke-width="2.5"/>' +
      '<circle cx="51" cy="84" r="6" fill="var(--accent)"/>',
    eye:
      '<path d="M10 52 C30 24 70 24 90 52 C70 80 30 80 10 52 Z" fill="var(--paper)" stroke-width="3"/>' +
      '<circle cx="50" cy="52" r="15" fill="var(--slate)" stroke-width="2.5"/><circle cx="50" cy="52" r="6" fill="var(--ink)"/>' +
      '<circle cx="45" cy="47" r="2.5" fill="var(--paper)" stroke="none"/>' +
      '<path d="M66 14 l10 0 l-10 10 l10 0 M80 4 l7 0 l-7 7 l7 0" fill="none" stroke-width="2.2"/>',
    mask:
      '<path d="M18 30 C34 20 66 20 82 30 C84 56 70 78 50 84 C30 78 16 56 18 30 Z" fill="var(--paper)" stroke-width="3"/>' +
      '<path d="M30 44 C34 38 42 38 45 44 C41 48 34 48 30 44 Z M55 44 C58 38 66 38 70 44 C66 48 59 48 55 44 Z" fill="var(--ink)"/>' +
      '<path d="M40 64 C46 68 54 68 60 64" fill="none" stroke-width="2.5"/>' +
      '<path d="M18 32 L4 26 M82 32 L96 26" stroke-width="2.5"/>' +
      '<path d="M26 28 C30 26 34 26 38 28" stroke="var(--accent)" stroke-width="3" fill="none"/>',
    compass:
      '<circle cx="50" cy="50" r="38" fill="var(--paper)" stroke-width="3"/><circle cx="50" cy="50" r="31" fill="none" stroke-width="1.5" stroke-dasharray="2 4"/>' +
      '<path d="M50 18 L58 50 L50 50 Z" fill="var(--accent)" stroke-width="2"/><path d="M50 82 L42 50 L50 50 Z" fill="var(--slate)" stroke-width="2"/>' +
      '<circle cx="50" cy="50" r="4" fill="var(--ink)"/><path d="M47 6 l0 -0 M46 9 l0 -8 l6 8 l0 -8" fill="none" stroke-width="2"/>',
    rulebook:
      '<path d="M20 16 L74 12 L80 84 L26 88 Z" fill="var(--slate)" stroke-width="3"/>' +
      '<path d="M28 16 L32 87" stroke-width="2.5"/>' +
      '<path d="M42 30 L68 28 M43 40 L69 38 M44 50 L62 49" stroke="var(--paper)" stroke-width="2.5"/>' +
      '<path d="M62 12 L62 34 L67 29 L72 33 L71 12" fill="var(--accent)" stroke-width="2"/>',
    boots:
      '<path d="M28 14 L54 12 L56 52 C68 54 84 60 86 70 L87 80 L22 82 L22 58 Z" fill="var(--bag)" stroke-width="3"/>' +
      '<path d="M20 82 L89 80 L89 88 L20 90 Z" fill="var(--ink)"/>' +
      '<path d="M32 24 L48 30 M48 24 L32 30 M33 36 L50 42 M50 36 L33 42 M34 48 L52 54" stroke="var(--paper)" stroke-width="2.2"/>' +
      '<path d="M26 14 C34 8 48 8 56 12" fill="none" stroke-width="2.5"/>',
    stone:
      '<path d="M8 74 C24 68 36 80 52 74 C68 68 80 80 94 74" fill="none" stroke="var(--slate)" stroke-width="3"/>' +
      '<path d="M14 86 C30 80 44 92 60 86 C74 80 84 90 92 86" fill="none" stroke="var(--slate)" stroke-width="2" opacity=".7"/>' +
      '<path d="M18 56 C16 36 40 24 58 26 C80 28 88 42 84 56 C80 68 62 70 46 70 C30 70 19 66 18 56 Z" fill="var(--stone)" stroke-width="3"/>' +
      '<path d="M36 38 C44 33 54 32 62 35" fill="none" stroke="var(--paper)" stroke-width="3" opacity=".8"/>',
    bowl:
      '<path d="M50 8 L50 52 M36 22 L64 22" stroke="var(--slate)" stroke-width="7"/>' +
      '<path d="M50 8 L50 52 M36 22 L64 22" stroke-width="2"/>' +
      '<path d="M14 56 L86 56 C84 78 68 88 50 88 C32 88 16 78 14 56 Z" fill="var(--bag)" stroke-width="3"/>' +
      '<path d="M12 56 L88 56" stroke-width="4"/><path d="M24 66 C36 72 64 72 76 66" fill="none" stroke-width="1.6" stroke-dasharray="2 5"/>',
    backpack2:
      '<path d="M40 18 C38 4 62 4 60 18" fill="none" stroke-width="4"/>' +
      '<path d="M22 32 C22 20 34 16 50 16 C66 16 78 20 78 32 L82 82 C82 92 70 94 50 94 C30 94 18 92 18 82 Z" fill="var(--bag2)" stroke-width="3"/>' +
      '<path d="M26 40 C40 32 60 32 74 40" fill="none" stroke-width="3"/>' +
      '<path d="M30 60 C30 54 36 52 50 52 C64 52 70 54 70 60 L71 82 C71 86 64 88 50 88 C36 88 29 86 29 82 Z" fill="var(--bag2-dark)" stroke-width="2.5"/>' +
      '<ellipse cx="80" cy="22" rx="10" ry="5" fill="none" stroke="var(--slate)" stroke-width="3" transform="rotate(40 80 22)"/>'
  };

  D.icon = function (name) {
    return '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><g filter="url(#rough)" ' + INK + ' stroke-width="3">' +
      (icons[name] || '') + '</g></svg>';
  };

  /* Your own backpack, small (object 9 gate and the dimmed dock). */
  D.myBag = function () {
    return '<svg viewBox="0 0 100 110" aria-hidden="true" focusable="false"><g filter="url(#rough)" ' + INK + ' stroke-width="3">' +
      '<path d="M40 18 C37 4 63 4 60 18" fill="none" stroke-width="4"/>' +
      '<path d="M20 30 C20 18 34 14 50 14 C66 14 80 18 80 30 L84 92 C84 102 70 106 50 106 C30 106 16 102 16 92 Z" fill="var(--bag)"/>' +
      '<path d="M24 34 C40 26 60 26 76 34" fill="none" stroke-width="3.5"/>' +
      '<path d="M28 64 C28 58 36 56 50 56 C64 56 72 58 72 64 L73 94 C73 98 64 100 50 100 C36 100 27 98 27 94 Z" fill="var(--bag-dark)" stroke-width="2.5"/>' +
      '<path d="M31 66 C42 62 58 62 69 66" fill="none" stroke-width="3"/>' +
      '</g></svg>';
  };

  /* Their backpack, larger, can be opened (object 9 gate). */
  D.theirBag = function () {
    return '<svg viewBox="0 0 120 130" aria-hidden="true" focusable="false"><g filter="url(#rough)" ' + INK + ' stroke-width="3">' +
      '<path d="M48 20 C45 4 75 4 72 20" fill="none" stroke-width="4"/>' +
      '<path d="M24 34 C24 20 40 16 60 16 C80 16 96 20 96 34 L100 110 C100 122 84 126 60 126 C36 126 20 122 20 110 Z" fill="var(--bag2)"/>' +
      '<path class="their-gap" pathLength="1" d="M92 38 C76 28 44 28 28 38" fill="none" stroke="var(--bag-inside)" stroke-width="14"/>' +
      '<path d="M28 38 C44 28 76 28 92 38" fill="none" stroke-width="3.5"/>' +
      '<path d="M34 76 C34 68 44 66 60 66 C76 66 86 68 86 76 L87 110 C87 116 76 118 60 118 C44 118 33 116 33 110 Z" fill="var(--bag2-dark)" stroke-width="2.5"/>' +
      '</g></svg>';
  };

  /* Simple human figure for the labels (object 3). */
  D.figure = function () {
    return '<svg viewBox="0 0 200 320" role="img" aria-label="A simple drawn person, covered in word labels"><g filter="url(#rough)" ' + INK + ' stroke-width="3.5">' +
      '<circle cx="100" cy="62" r="36" fill="var(--paper)"/>' +
      '<path d="M86 58 l0 4 M114 58 l0 4" stroke-width="4"/><path d="M90 80 C96 84 104 84 110 80" fill="none"/>' +
      '<path d="M100 98 L100 112" />' +
      '<path d="M46 312 C44 200 64 118 100 112 C136 118 156 200 154 312 Z" fill="var(--paper-2)"/>' +
      '<path d="M66 150 C44 190 38 230 40 262 M134 150 C156 190 162 230 160 262" fill="none"/>' +
      '</g></svg>';
  };

  /* Mountain for object 6 (tall, so it can be climbed by scrolling). */
  D.mountain = function () {
    return '<svg class="mountain" viewBox="0 0 400 560" role="img" aria-label="A mountain with a winding trail to the summit">' +
      '<g class="next-peak" filter="url(#rough)" ' + INK + ' stroke-width="2.5">' +
        '<path d="M262 236 L338 64 L400 186 L400 236 Z" fill="var(--far-peak)" opacity=".9"/>' +
        '<path d="M322 100 L338 64 L356 100 L346 94 L338 104 L330 94 Z" fill="var(--paper)"/>' +
      '</g>' +
      '<g filter="url(#rough)" ' + INK + ' stroke-width="3">' +
        '<path d="M0 560 L0 470 L60 420 L110 300 L150 330 L210 140 L260 260 L300 230 L400 420 L400 560 Z" fill="var(--mountain)"/>' +
        '<path d="M188 200 L210 140 L234 196 L222 188 L210 204 L198 186 Z" fill="var(--paper)"/>' +
        '<path d="M210 140 L210 116 L228 122 L210 128" fill="var(--accent)" stroke-width="2.5"/>' +
      '</g>' +
      '<path class="trail" d="M110 545 C180 530 250 515 258 495 C266 470 150 472 142 446 C134 420 250 422 254 396 C258 366 164 370 164 342 C164 312 238 316 234 286 C230 258 186 262 190 232 C194 208 222 202 218 178 C215 162 211 152 210 142" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-dasharray="2 8" stroke-linecap="round"/>' +
      '<g class="climber"><circle r="9" fill="var(--accent)" stroke="var(--ink)" stroke-width="2.5"/><circle r="3" fill="var(--paper)"/></g>' +
    '</svg>';
  };

  /* Drawn stand-in for the Schäfler photo. */
  D.summitSketch = function () {
    return '<svg viewBox="0 0 320 180" role="img" aria-label="Drawing: a view from a summit over a ridge of peaks"><g filter="url(#rough)" ' + INK + ' stroke-width="2.5">' +
      '<rect x="2" y="2" width="316" height="176" fill="var(--paper-2)" stroke="none"/>' +
      '<path d="M0 120 L50 70 L80 96 L130 40 L170 90 L210 60 L260 100 L320 66 L320 180 L0 180 Z" fill="var(--far-peak)"/>' +
      '<path d="M0 150 L70 118 L120 140 L190 108 L250 140 L320 120 L320 180 L0 180 Z" fill="var(--mountain)"/>' +
      '<circle cx="262" cy="34" r="14" fill="var(--accent-soft)"/>' +
      '</g></svg>';
  };

  /* River for object 7. */
  D.river = function () {
    var flow = '';
    for (var i = 0; i < 4; i++) {
      var y = 60 + i * 22;
      flow += '<path class="flow" style="--i:' + i + '" d="M-60 ' + y + ' C40 ' + (y - 8) + ' 140 ' + (y + 8) + ' 240 ' + y + ' S440 ' + (y - 8) + ' 660 ' + y + '" />';
    }
    return '<svg class="river-svg" viewBox="0 0 600 180" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
      '<rect x="0" y="0" width="600" height="180" fill="var(--water)"/>' +
      '<g class="flows" fill="none" stroke="var(--paper)" stroke-width="3" stroke-linecap="round">' + flow + '</g>' +
      '<g filter="url(#rough)" ' + INK + ' stroke-width="3">' +
        '<path d="M0 34 C100 22 200 44 300 30 C400 16 500 38 600 28 L600 0 L0 0 Z" fill="var(--bank)"/>' +
        '<path d="M0 150 C120 162 220 140 320 154 C420 166 520 146 600 158 L600 180 L0 180 Z" fill="var(--bank)"/>' +
      '</g></svg>';
  };

  D.stone = function () {
    return '<svg viewBox="0 0 80 56" aria-hidden="true" focusable="false"><g filter="url(#rough)" ' + INK + ' stroke-width="3">' +
      '<path d="M6 32 C4 14 26 4 42 5 C64 6 76 18 74 32 C72 46 56 52 40 52 C22 52 7 46 6 32 Z" fill="var(--stone)"/>' +
      '<path d="M24 16 C32 12 42 11 50 13" fill="none" stroke="var(--paper)" stroke-width="3" opacity=".8"/>' +
      '</g></svg>';
  };

  /* Crowd for object 5: 12 x 5 figures with lines of trust between them. */
  D.crowd = function (cols, rows) {
    var gx = 40, gy = 40, ox = 20, oy = 24, links = '', people = '';
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var x = ox + c * gx, y = oy + r * gy;
        if (c < cols - 1) links += '<line class="link" x1="' + x + '" y1="' + y + '" x2="' + (x + gx) + '" y2="' + y + '"/>';
        if (r < rows - 1) links += '<line class="link" x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + gy) + '"/>';
      }
    }
    for (var r2 = 0; r2 < rows; r2++) {
      for (var c2 = 0; c2 < cols; c2++) {
        var px = ox + c2 * gx, py = oy + r2 * gy;
        people += '<g class="p" data-c="' + c2 + '" data-r="' + r2 + '" transform="translate(' + px + ' ' + py + ')">' +
          '<g class="p-inner"><circle cy="-8" r="5"/><path d="M-7 10 C-7 0 -4 -2 0 -2 C4 -2 7 0 7 10 Z"/>' +
          '<rect class="p-tag" x="4" y="-20" width="12" height="8" rx="2"/></g></g>';
      }
    }
    return '<svg class="crowd" viewBox="0 0 ' + (ox * 2 + gx * (cols - 1)) + ' ' + (oy + gy * (rows - 1) + 20) + '" role="img" aria-label="A crowd of ' + (cols * rows) + ' small people connected by lines of trust">' +
      '<g class="links">' + links + '</g><g class="people">' + people + '</g></svg>';
  };

  /* Dial face for object 4. Zones are drawn as arcs along a half circle. */
  D.dial = function (zones) {
    var cx = 150, cy = 160, r = 120, n = zones.length, arcs = '', labels = '', ticks = '';
    function pt(v, rad) {
      var t = Math.PI - (v / 100) * Math.PI;
      return [cx + rad * Math.cos(t), cy - rad * Math.sin(t)];
    }
    for (var k = 0; k < n; k++) {
      var a = pt(k * 100 / n, r), b = pt((k + 1) * 100 / n, r);
      arcs += '<path class="dial-zone dz-' + k + '" d="M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + ' A' + r + ' ' + r + ' 0 0 1 ' + b[0].toFixed(1) + ' ' + b[1].toFixed(1) + '"/>';
      var m = pt((k + 0.5) * 100 / n, r + 22);
      labels += '<text class="dial-label dl-' + k + '" x="' + m[0].toFixed(1) + '" y="' + (m[1] + 4).toFixed(1) + '" text-anchor="middle">' + zones[k] + '</text>';
    }
    for (var t = 0; t <= 20; t++) {
      var p1 = pt(t * 5, r - 8), p2 = pt(t * 5, r - (t % 5 === 0 ? 20 : 14));
      ticks += '<line x1="' + p1[0].toFixed(1) + '" y1="' + p1[1].toFixed(1) + '" x2="' + p2[0].toFixed(1) + '" y2="' + p2[1].toFixed(1) + '"/>';
    }
    return '<svg class="dial-svg" viewBox="-30 0 360 186" aria-hidden="true" focusable="false">' +
      '<g filter="url(#rough)" ' + INK + '>' +
        '<path d="M30 160 A120 120 0 0 1 270 160 Z" fill="var(--paper)" stroke-width="3"/>' +
        '<g class="dial-zones" fill="none" stroke-width="14" stroke-linecap="butt">' + arcs + '</g>' +
        '<g stroke-width="1.6" opacity=".6">' + ticks + '</g>' +
      '</g>' +
      '<g class="dial-labels">' + labels + '</g>' +
      '<g class="needle" ' + INK + '>' +
        '<path d="M150 160 L144 150 L150 54 L156 150 Z" fill="var(--accent)" stroke-width="2.5"/>' +
        '<circle cx="150" cy="54" r="9" fill="var(--paper)" stroke-width="3" class="needle-knob"/>' +
        '<circle cx="150" cy="160" r="9" fill="var(--ink)"/>' +
      '</g></svg>';
  };

  /* Ring for the press-and-hold button (object 8). */
  D.ring = function () {
    return '<svg class="ring" viewBox="0 0 100 100" aria-hidden="true" focusable="false">' +
      '<circle cx="50" cy="50" r="44" fill="none" stroke="var(--line)" stroke-width="7"/>' +
      '<circle class="ring-fill" cx="50" cy="50" r="44" pathLength="1" fill="none" stroke="var(--accent)" stroke-width="7" stroke-linecap="round" transform="rotate(-90 50 50)"/>' +
      '</svg>';
  };
})();
