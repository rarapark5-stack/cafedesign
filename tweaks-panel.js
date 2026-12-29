/* 그래비티 편집 패널 v2
   - 내 컴퓨터에서 index.html 을 열면(또는 주소 끝에 #edit) 왼쪽 아래 '✎ 편집' 버튼이 보여요. Shift + E 로도 열고 닫아요.
   - 글씨 하나를 고르고(목록 또는 '화면에서 고르기') 내용·크기·굵기·자간·행간·정렬·위치·색을 바꿔요.
   - 위쪽 [PC | 모바일] 을 누르면 모바일 화면 미리보기가 열리고, 그때 바꾼 값은 모바일에만 적용돼요.
   - 바꾼 값은 이 브라우저에 자동 저장되고, '설정 파일 받기'로 tweaks.js 를 받아 폴더에 덮어쓰면 어디서나 적용돼요. */
(function () {
  var KEY = 'gravity-tweaks';
  var BP = 860;                                        /* 이 너비 이하 = 모바일 (index.html 의 @media 와 같음) */
  var root = document.documentElement;
  var IN_FRAME = window.parent !== window && /gtwframe/.test(location.hash);

  /* ---------- 편집할 수 있는 글씨 목록 ----------
     sel  : 모양을 바꿀 요소      text : 내용 편집 방식 (html | ln | each | false)
     hl   : *별표* 로 감쌀 때 쓰는 태그   v : PC 크기를 담는 기존 변수   cap : 'each' 에서 ' / ' 뒤 글자가 들어갈 태그
     only : 이 항목에서 보여줄 속성만 */
  var GOLD = { tag: 'span', cls: 'gold' };
  var ITEMS = [
    { g: '첫 화면 (장면 1)', jump: 's1' },
    { id: 'c1', l: '글씨 묶음 (메인+서브 함께 이동)', sel: '#c1', text: false, only: ['al', 'x', 'y'] },
    { id: 'c1h', l: '메인 카피', sel: '#c1 h1', text: 'html', hl: GOLD, v: '--t-c1' },
    { id: 'c1s', l: '서브 카피', sel: '#c1 p', text: 'html', v: '--t-c1-s' },
    { g: '장면 2 · 스페셜티', jump: 's2' },
    { id: 'c2', l: '글씨 묶음 (제목+설명 함께 이동)', sel: '#c2', text: false, only: ['al', 'x', 'y'] },
    { id: 'c2h', l: '큰 제목', sel: '#c2 h2', text: 'html', hl: GOLD, v: '--t-c2-h' },
    { id: 'c2p', l: '설명', sel: '#c2 p', text: 'html', v: '--t-c2-p' },
    { id: 'info', l: '인포그래픽 글씨 (한 줄에 하나)', sel: '#info > div', text: 'each', v: '--t-info', only: ['size', 'w', 'ls', 'c'] },
    { g: '장면 5 · 커피와 디저트', jump: 's5' },
    { id: 'c5', l: '글씨 묶음 (함께 이동)', sel: '#c5', text: false, only: ['al', 'x', 'y'] },
    { id: 'c5h', l: '큰 문구 (3줄, 셋째 줄 첫 단어가 먼저 나와요)', sel: '#c5 h2', text: 'ln', v: '--t-c5-h' },
    { id: 'c5b', l: '큰 문구 굵은 부분 (커피와 디저트처럼.)', sel: '#c5 h2 b', text: false, only: ['w', 'c'] },
    { id: 'c5p', l: '설명', sel: '#c5sub', text: 'html', v: '--t-c5-p' },
    { id: 'c5btn', l: '버튼', sel: '#c5cta .btn', text: 'html' },
    { g: '맨 위 메뉴', jump: 's1' },
    { id: 'nav', l: '메뉴 글씨 (한 줄에 하나)', sel: '.hd__nav a', text: 'each' },
    { id: 'hdcta', l: '오른쪽 위 버튼', sel: '.hd__cta', text: 'html' },
    { g: '섹션 1 · 메뉴', jump: 'menu' },
    { id: 'mEy', l: 'MENU (작은 영문)', sel: '#menu .eyebrow', text: 'html' },
    { id: 'mH', l: '제목', sel: '#menu .h2', text: 'html' },
    { id: 'mTab', l: '탭 글씨 (한 줄에 하나)', sel: '.tabs button', text: 'each', only: ['size', 'w', 'ls', 'c'] },
    { id: 'mCt', l: '카드 이름 (커피 4 + 디저트 3, 한 줄에 하나)', sel: '.card__body strong', text: 'each' },
    { id: 'mCs', l: '카드 설명 (한 줄에 하나)', sel: '.card__body span', text: 'each' },
    { g: '섹션 2 · 로스팅', jump: 'roast' },
    { id: 'rEy', l: 'ROASTERY (작은 영문)', sel: '#roast .eyebrow', text: 'html' },
    { id: 'rH', l: '큰 카피', sel: '.roast__copy h2', text: 'html', hl: { tag: 'em' }, v: '--t-roast' },
    { id: 'rBox', l: '카피 묶음 위치', sel: '.roast__copy', text: false, only: ['al', 'x', 'y'] },
    { g: '섹션 2 · 원두 판매', jump: 'beans' },
    { id: 'pB', l: 'TAKE GRAVITY HOME (*별표* = 아웃라인)', sel: '.pick__big', text: 'html', hl: { tag: 'span' }, v: '--t-pick' },
    { id: 'pP', l: '설명', sel: '.pick p', text: 'html' },
    { id: 'pBtn', l: '버튼', sel: '.pick .line', text: 'html' },
    { g: '섹션 3 · 가맹점', jump: 'stores' },
    { id: 'sH', l: '제목', sel: '#stores .h2', text: 'html' },
    { id: 'sSub', l: '부제', sel: '#stores .sub', text: 'html' },
    { id: 'sBtn', l: '버튼', sel: '#stores .dbtn', text: 'html' },
    { id: 'sCap', l: '매장 카드 (한 줄에 하나: 이름 / 주소)', sel: '.store figcaption', text: 'each', cap: 'small', cycle: 4 },
    { g: '섹션 4 · 창업문의', jump: 'franchise' },
    { id: 'fH', l: '제목', sel: '.fr__in h2', text: 'html', v: '--t-fr' },
    { id: 'fP', l: '설명', sel: '.fr__in p', text: 'html' },
    { id: 'fBtn', l: '버튼', sel: '.fbtn', text: 'html' },
    { id: 'fQ', l: '오른쪽 빠른 메뉴 (한 줄에 하나: 글씨 / 굵은 글씨)', sel: '.quick a', text: 'each', cap: 'b', only: ['size', 'w', 'ls', 'lh', 'c'] },
    { g: '맨 아래', jump: 'footer' },
    { id: 'ftA', l: '주소 (*별표* = 굵게)', sel: '.ft__in > div:nth-child(2)', text: 'html', hl: { tag: 'strong' } },
    { id: 'ftC', l: '저작권 문구', sel: '.ft__copy', text: 'html' }
  ];
  /* 장면 배치 (PC 전용, 기존 변수) */
  var LAYOUT = [
    { g: '장면 배치 · PC (화면 비율 기준)' },
    { k: '--t-c1-top', l: '장면1 문구 세로 위치', u: '%', min: 20, max: 80, step: 0.1 },
    { k: '--t-c2-left', l: '장면2 글씨 가로 위치', u: '%', min: 0, max: 60, step: 0.1 },
    { k: '--t-c2-top', l: '장면2 글씨 세로 위치', u: '%', min: 20, max: 80, step: 0.1 },
    { k: '--t-info-left', l: '인포그래픽 가로 위치', u: '%', min: 20, max: 80, step: 0.1 },
    { k: '--t-info-w', l: '인포그래픽 너비', u: '%', min: 10, max: 60, step: 0.1 },
    { k: '--t-info-top', l: '인포그래픽 세로 위치', u: '%', min: 5, max: 70, step: 0.1 },
    { k: '--t-info-h', l: '인포그래픽 높이', u: '%', min: 10, max: 70, step: 0.1 },
    { k: '--t-c5-left', l: '장면5 글씨 가로 위치', u: '%', min: 0, max: 60, step: 0.1 },
    { k: '--t-c5-top', l: '장면5 글씨 세로 위치', u: '%', min: 20, max: 80, step: 0.1 },
    { k: '--t-h2', l: '메뉴·가맹점 제목 기본 크기', u: 'pt', min: 24, max: 120, step: 1 },
    { k: '--gold', l: '포인트 색', type: 'color' }
  ];
  var PROPS = [
    { p: 'size', l: '글씨 크기', pc: { u: 'pt', min: 8, max: 220, step: 0.5 }, mo: { u: 'px', min: 8, max: 120, step: 0.5 } },
    { p: 'w', l: '굵기', pc: { u: '', min: 100, max: 900, step: 10 }, mo: { u: '', min: 100, max: 900, step: 10 } },
    { p: 'ls', l: '자간', pc: { u: 'em', min: -0.15, max: 0.5, step: 0.005 }, mo: { u: 'em', min: -0.15, max: 0.5, step: 0.005 } },
    { p: 'lh', l: '행간', pc: { u: '배', min: 0.7, max: 2.6, step: 0.01 }, mo: { u: '배', min: 0.7, max: 2.6, step: 0.01 } },
    { p: 'al', l: '정렬', type: 'align' },
    { p: 'x', l: '가로 이동 (+ 오른쪽)', pc: { u: 'pt', min: -900, max: 900, step: 1 }, mo: { u: 'px', min: -300, max: 300, step: 1 } },
    { p: 'y', l: '세로 이동 (+ 아래)', pc: { u: 'pt', min: -600, max: 600, step: 1 }, mo: { u: 'px', min: -500, max: 500, step: 1 } },
    { p: 'c', l: '색', type: 'color' }
  ];
  var BYID = {}; ITEMS.forEach(function (it) { if (it.id) BYID[it.id] = it; });
  var VKEYS = LAYOUT.filter(function (f) { return f.k; }).map(function (f) { return f.k; });
  ITEMS.forEach(function (it) { if (it.v && VKEYS.indexOf(it.v) < 0) VKEYS.push(it.v); });

  /* ---------- 상태: { v: {변수}, pc: {id: {속성}}, mo: {...}, t: {id: 글씨} } ---------- */
  function norm(o) {
    var s = { v: {}, pc: {}, mo: {}, t: {} };
    if (!o || typeof o !== 'object') return s;
    Object.keys(o).forEach(function (k) { if (k.indexOf('--') === 0) s.v[k] = String(o[k]); });   /* 예전 tweaks.js 형식 */
    ['v', 'pc', 'mo', 't'].forEach(function (k) { if (o[k] && typeof o[k] === 'object') Object.assign(s[k], o[k]); });
    return s;
  }
  function merge(a, b) {
    var s = norm(a); b = norm(b);
    Object.assign(s.v, b.v); Object.assign(s.t, b.t);
    ['pc', 'mo'].forEach(function (m) { Object.keys(b[m]).forEach(function (id) { s[m][id] = Object.assign({}, s[m][id] || {}, b[m][id]); }); });
    return s;
  }
  var local = {}; try { local = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
  var cur = merge(window.GRAVITY_TWEAKS || {}, local);
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cur)); } catch (e) {} }

  var DEFV = {}; var cs0 = getComputedStyle(root);
  VKEYS.forEach(function (k) { DEFV[k] = cs0.getPropertyValue(k).trim(); });
  function vval(k) { return cur.v[k] != null && cur.v[k] !== '' ? String(cur.v[k]) : DEFV[k]; }

  /* ---------- 글씨 내용 ---------- */
  function $$(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function hlOpen(h) { return '<' + h.tag + (h.cls ? ' class="' + h.cls + '"' : '') + '>'; }
  function htmlToText(html, it) {
    var s = html.replace(/\s+/g, ' ');
    s = s.replace(/<br\s*\/?>/gi, '\n');
    if (it.hl) { var re = new RegExp('<' + it.hl.tag + '(\\s[^>]*)?>(.*?)</' + it.hl.tag + '>', 'gi'); s = s.replace(re, '*$2*'); }
    s = s.replace(/<[^>]+>/g, '');
    var d = document.createElement('textarea'); d.innerHTML = s; s = d.value;
    return s.split('\n').map(function (x) { return x.trim(); }).join('\n').trim();
  }
  function textToHtml(t, it) {
    var s = esc(t);
    if (it.hl) s = s.replace(/\*([^*\n]+)\*/g, function (_, x) { return hlOpen(it.hl) + x + '</' + it.hl.tag + '>'; });
    else s = s.replace(/\*([^*\n]+)\*/g, '$1');
    return s.replace(/\n/g, '<br>');
  }
  function capGet(el, it) {
    if (!it.cap) return el.textContent.trim();
    var sub = el.querySelector(it.cap), main = '';
    Array.prototype.forEach.call(el.childNodes, function (n) { if (n.nodeType === 3) main += n.nodeValue; });
    return main.trim() + (sub ? ' / ' + sub.textContent.trim() : '');
  }
  function capSet(el, it, line) {
    if (!it.cap) { el.textContent = line; return; }
    var parts = line.split(' / '), sub = el.querySelector(it.cap);
    Array.prototype.slice.call(el.childNodes).forEach(function (n) { if (n.nodeType === 3) n.remove(); });
    el.insertBefore(document.createTextNode(parts[0].trim()), sub || null);
    if (sub) sub.textContent = parts.slice(1).join(' / ').trim();
  }
  var ORIG = {};
  ITEMS.forEach(function (it) {
    if (!it.id || !it.text) return;
    var els = $$(it.sel); if (!els.length) return;
    if (it.text === 'html') ORIG[it.id] = { html: els[0].innerHTML, text: htmlToText(els[0].innerHTML, it) };
    else if (it.text === 'ln') {
      var ln = $$(it.sel + ' .ln').map(function (x) { return x.textContent; });
      ORIG[it.id] = { ln: ln, text: [ln[0], ln[1], ln.slice(2).join(' ')].join('\n') };
    } else if (it.text === 'each') {
      var n = it.cycle || els.length;
      ORIG[it.id] = { each: els.map(function (e) { return { html: e.innerHTML }; }), text: els.slice(0, n).map(function (e) { return capGet(e, it); }).join('\n') };
    }
  });
  function applyText(id) {
    var it = BYID[id], o = ORIG[id]; if (!it || !o) return;
    var t = cur.t[id], els = $$(it.sel);
    if (it.text === 'html') {
      var h = t == null ? o.html : textToHtml(t, it);
      els.forEach(function (e) { if (e.innerHTML !== h) e.innerHTML = h; });
    } else if (it.text === 'ln') {
      var lns = $$(it.sel + ' .ln'), want;
      if (t == null) want = o.ln;
      else { var L = t.split('\n'); var third = (L.slice(2).join(' ') || '').trim(); var sp = third.indexOf(' ');
        want = [L[0] || '', L[1] || '', sp < 0 ? third : third.slice(0, sp), sp < 0 ? '' : third.slice(sp + 1)]; }
      lns.forEach(function (e, i) { if (want[i] != null && e.textContent !== want[i]) e.textContent = want[i]; });
    } else if (it.text === 'each') {
      var lines = t == null ? null : t.split('\n'), n = it.cycle || o.each.length;
      els.forEach(function (e, i) {
        if (!lines || lines[i % n] == null || lines[i % n].trim() === '') { if (o.each[i] && e.innerHTML !== o.each[i].html) e.innerHTML = o.each[i].html; }
        else capSet(e, it, lines[i % n]);
      });
    }
  }

  /* ---------- 모양 (스타일시트로 만들어 넣기) ---------- */
  var sheet = document.createElement('style'); sheet.id = 'gtw-style'; document.head.appendChild(sheet);
  function num(v) { return Math.round(parseFloat(v) * 1000) / 1000; }
  /* 크기·위치는 화면마다 따로, 굵기·자간·행간·정렬·색은 PC 값이 모바일에도 내려가요(모바일에서 바꾸면 모바일만) */
  function decls(it, o, m) {
    var share = [], own = [], u = function (x) { return m === 'pc' ? 'calc(' + num(x) + ' * var(--u, 1px))' : num(x) + 'px'; };
    if (o.size != null && o.size !== '') own.push('font-size:' + (m === 'pc' ? 'clamp(' + num(o.size * 0.5) + 'px, calc(' + num(o.size) + ' * var(--u, 1px)), ' + num(o.size * 1.6) + 'px)' : num(o.size) + 'px'));
    if (o.w != null && o.w !== '') share.push('font-weight:' + num(o.w));
    if (o.ls != null && o.ls !== '') share.push('letter-spacing:' + num(o.ls) + 'em');
    if (o.lh != null && o.lh !== '') share.push('line-height:' + num(o.lh));
    if (o.al) share.push('text-align:' + o.al);
    if (o.c) share.push('color:' + o.c);
    var x = o.x != null && o.x !== '' ? num(o.x) : 0, y = o.y != null && o.y !== '' ? num(o.y) : 0;
    if (x || y) {
      var el = document.querySelector(it.sel), pos = el ? getComputedStyle(el).position : 'static';
      if (pos === 'absolute' || pos === 'fixed') own.push('margin-left:' + u(x), 'margin-right:' + u(-x), 'margin-top:' + u(y), 'margin-bottom:' + u(-y));
      else own.push('position:relative', 'left:' + u(x), 'top:' + u(y));
    }
    var imp = function (a) { return a.map(function (q) { return q + ' !important'; }).join(';'); };
    return m === 'pc' ? { share: imp(share), own: imp(own) } : { share: '', own: imp(share.concat(own)) };
  }
  function applyAll() {
    VKEYS.forEach(function (k) { if (cur.v[k] != null && cur.v[k] !== '') root.style.setProperty(k, cur.v[k]); else root.style.removeProperty(k); });
    var base = [], media = { pc: [], mo: [] };
    ['pc', 'mo'].forEach(function (m) {
      Object.keys(cur[m]).forEach(function (id) {
        var it = BYID[id]; if (!it) return;
        var d = decls(it, cur[m][id], m), s = 'html body ' + it.sel.split(',').join(', html body ');
        if (d.share) base.push(s + '{' + d.share + '}');
        if (d.own) media[m].push(s + '{' + d.own + '}');
      });
    });
    var out = base.slice();
    if (media.pc.length) out.push('@media (min-width: ' + (BP + 1) + 'px){\n' + media.pc.join('\n') + '\n}');
    if (media.mo.length) out.push('@media (max-width: ' + BP + 'px){\n' + media.mo.join('\n') + '\n}');
    sheet.textContent = out.join('\n');
    Object.keys(ORIG).forEach(applyText);
  }
  applyAll();

  /* ---------- 측정 (지금 보이는 값) ---------- */
  function hex(c) {
    var m = String(c).match(/\d+(\.\d+)?/g); if (!m || m.length < 3) return '#000000';
    return '#' + m.slice(0, 3).map(function (x) { return ('0' + Math.round(+x).toString(16)).slice(-2); }).join('');
  }
  function measure(id, m) {
    var it = BYID[id], el = it && document.querySelector(it.sel); if (!el) return null;
    var c = getComputedStyle(el), fs = parseFloat(c.fontSize) || 16;
    var al = c.textAlign; if (al === 'start') al = 'left'; if (al === 'end') al = 'right';
    return {
      size: m === 'mo' ? num(fs) : (it.v ? num(vval(it.v)) : Math.round(fs * 1920 / Math.max(innerWidth, 1) * 2) / 2),
      w: num(c.fontWeight), ls: c.letterSpacing === 'normal' ? 0 : num(parseFloat(c.letterSpacing) / fs),
      lh: c.lineHeight === 'normal' ? 1.2 : Math.round(parseFloat(c.lineHeight) / fs * 100) / 100,
      al: al, x: 0, y: 0, c: hex(c.color)
    };
  }

  /* ---------- 화면에서 고르기 ---------- */
  var pickOn = false, hoverBox = null, pickCss = null;
  function opacityOf(el) { var o = 1; while (el && el.nodeType === 1) { var c = getComputedStyle(el); if (c.visibility === 'hidden' || c.display === 'none') return 0; o *= +c.opacity; el = el.parentElement; } return o; }
  function findItem(x, y) {
    var stack = document.elementsFromPoint(x, y);
    for (var i = 0; i < stack.length; i++) {
      var node = stack[i]; if (node.closest && node.closest('.gtw, .gtw-btn, .gtw-mo')) return null;
      if (opacityOf(node) < 0.1) continue;
      var best = null, bestEl = null;
      ITEMS.forEach(function (it) {
        if (!it.id || (it.only && it.only.length <= 3 && !it.text)) return;            /* 묶음 항목은 목록에서만 */
        var hit = node.closest(it.sel);
        if (hit && (!bestEl || bestEl.contains(hit))) { best = it; bestEl = hit; }
      });
      if (best) return { it: best, el: bestEl };
    }
    return null;
  }
  function setPick(on) {
    pickOn = on;
    if (!pickCss) { pickCss = document.createElement('style'); document.head.appendChild(pickCss);
      hoverBox = document.createElement('div'); hoverBox.style.cssText = 'position:fixed;z-index:999;pointer-events:none;border:2px solid #F5962F;border-radius:4px;box-shadow:0 0 0 9999px rgba(0,0,0,.18);display:none;transition:all .08s';
      document.body.appendChild(hoverBox); }
    pickCss.textContent = on ? '#hc *, #c5cta, #c5cta * { pointer-events: auto !important; } body { cursor: crosshair !important; } a { cursor: crosshair !important; }' : '';
    if (!on) hoverBox.style.display = 'none';
  }
  function showBox(el) {
    if (!el) { hoverBox.style.display = 'none'; return; }
    var r = el.getBoundingClientRect();
    Object.assign(hoverBox.style, { display: 'block', left: r.left - 4 + 'px', top: r.top - 4 + 'px', width: r.width + 8 + 'px', height: r.height + 8 + 'px' });
  }
  addEventListener('mousemove', function (e) { if (!pickOn) return; var f = findItem(e.clientX, e.clientY); showBox(f && f.el); }, true);
  addEventListener('click', function (e) {
    if (!pickOn) return;
    var f = findItem(e.clientX, e.clientY); if (!f) return;
    e.preventDefault(); e.stopPropagation();
    setPick(false);
    onPicked(f.it.id);
  }, true);
  var onPicked = function () {};

  /* ---------- 점프 ---------- */
  function jump(where) {
    var B = window.GRAVITY_B, H = innerHeight;
    if (where === 's1') return scrollTo(0, 0);
    if (where === 's2' && B) return scrollTo(0, (B.hold2[0] + (B.hold2[1] - B.hold2[0]) * 0.45) * H);
    if (where === 's5' && B) return scrollTo(0, (B.hold5[1] - 0.05) * H);
    if (where === 'footer') return scrollTo(0, document.documentElement.scrollHeight);
    var el = document.getElementById(where); if (el) el.scrollIntoView();
  }

  /* ---------- 모바일 미리보기 안쪽 ---------- */
  if (IN_FRAME) {
    onPicked = function (id) { parent.postMessage({ gtw: 'picked', id: id }, '*'); };
    addEventListener('message', function (e) {
      var d = e.data; if (!d || !d.gtw) return;
      if (d.gtw === 'state') { cur = norm(d.state); applyAll(); }
      if (d.gtw === 'jump') jump(d.where);
      if (d.gtw === 'pick') setPick(!!d.on);
      if (d.gtw === 'measure') parent.postMessage({ gtw: 'measured', id: d.id, vals: measure(d.id, 'mo') }, '*');
      if (d.gtw === 'flash') { var it = BYID[d.id], el = it && document.querySelector(it.sel); if (el) { setPick(false); hoverBox.style.boxShadow = 'none'; showBox(el); setTimeout(function () { showBox(null); hoverBox.style.boxShadow = '0 0 0 9999px rgba(0,0,0,.18)'; }, 900); } }
    });
    parent.postMessage({ gtw: 'ready' }, '*');
    return;
  }

  var editable = location.protocol === 'file:' || /^(localhost|127\.)/.test(location.hostname) || /edit/.test(location.hash + location.search);
  if (!editable) return;

  /* ====================== 편집 패널 ====================== */
  var F = '"Pretendard Variable",Pretendard,system-ui,sans-serif';
  var css = document.createElement('style');
  css.textContent = [
    '.gtw-btn{position:fixed;left:16px;bottom:16px;z-index:1000;font:600 13px/1 ' + F + ';color:#0B0908;background:#F5962F;border:0;border-radius:999px;padding:11px 16px;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,.4)}',
    '.gtw{position:fixed;right:16px;top:16px;z-index:1003;width:360px;max-height:calc(100vh - 32px);display:flex;flex-direction:column;background:rgba(21,17,14,.98);color:#F4EFE6;border:1px solid rgba(245,150,47,.35);border-radius:14px;box-shadow:0 20px 50px rgba(0,0,0,.55);font:13px/1.4 ' + F + ';word-break:keep-all}',
    '.gtw[hidden],.gtw-mo[hidden]{display:none}',
    '.gtw__hd{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid rgba(245,150,47,.2)}',
    '.gtw__hd b{font-size:15px}.gtw__x{margin-left:auto;background:none;border:0;color:#F4EFE6;font-size:20px;cursor:pointer;line-height:1}',
    '.gtw__seg{display:inline-flex;background:#0B0908;border-radius:999px;padding:3px;margin-left:6px}',
    '.gtw__seg button{font:600 12px/1 ' + F + ';color:#CFC6B8;background:none;border:0;border-radius:999px;padding:7px 12px;cursor:pointer}',
    '.gtw__seg button.is-on{background:#F5962F;color:#0B0908}',
    '.gtw__tabs{display:flex;border-bottom:1px solid rgba(255,255,255,.08)}',
    '.gtw__tabs button{flex:1;font:600 13px/1 ' + F + ';color:#A39886;background:none;border:0;border-bottom:2px solid transparent;padding:11px 0;cursor:pointer}',
    '.gtw__tabs button.is-on{color:#F4EFE6;border-color:#F5962F}',
    '.gtw__body{overflow:auto;flex:1}',
    '.gtw__pick{display:grid;grid-template-columns:1fr auto;gap:8px;padding:12px 14px 4px}',
    '.gtw select,.gtw textarea,.gtw input[type=number],.gtw input[type=text]{background:#0B0908;color:#F4EFE6;border:1px solid rgba(255,255,255,.15);border-radius:6px;padding:6px 8px;font:13px/1.4 ' + F + '}',
    '.gtw select{width:100%}',
    '.gtw__sbtn{font:600 12px/1 ' + F + ';color:#F4EFE6;background:rgba(255,255,255,.08);border:0;border-radius:6px;padding:0 10px;cursor:pointer;white-space:nowrap}',
    '.gtw__sbtn.is-on{background:#F5962F;color:#0B0908}',
    '.gtw__links{display:flex;gap:6px;padding:4px 14px 2px}',
    '.gtw__links button{font:600 12px/1 ' + F + ';color:#CFC6B8;background:none;border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:6px 10px;cursor:pointer}',
    '.gtw__sec{margin:14px 14px 4px;color:#F5962F;font-weight:700;font-size:12px;display:flex;justify-content:space-between;align-items:center}',
    '.gtw__sec small{color:#A39886;font-weight:400}',
    '.gtw textarea{width:100%;min-height:66px;resize:vertical;margin:0 14px;width:calc(100% - 28px);box-sizing:border-box}',
    '.gtw__hint{margin:4px 14px 0;color:#A39886;font-size:11.5px}',
    '.gtw__r{display:grid;grid-template-columns:1fr 70px 26px 22px;align-items:center;gap:3px 6px;padding:5px 14px}',
    '.gtw__r label{grid-column:1/-1;color:#D6CEC2;display:flex;justify-content:space-between}',
    '.gtw__r label i{font-style:normal;color:#F5962F;font-size:11px}',
    '.gtw__r input[type=range]{width:100%;accent-color:#F5962F}',
    '.gtw__r input[type=number],.gtw__r input[type=text]{width:70px;box-sizing:border-box;padding:4px 6px}',
    '.gtw__r em{font-style:normal;color:#A39886;font-size:12px}',
    '.gtw__r input[type=color]{width:100%;height:28px;border:0;background:none;padding:0}',
    '.gtw__al{display:flex;gap:4px;grid-column:1/3}',
    '.gtw__al button{flex:1;font:600 12px/1 ' + F + ';color:#CFC6B8;background:#0B0908;border:1px solid rgba(255,255,255,.15);border-radius:6px;padding:7px 0;cursor:pointer}',
    '.gtw__al button.is-on{background:#F5962F;color:#0B0908;border-color:#F5962F}',
    '.gtw__rs{background:none;border:0;color:#A39886;cursor:pointer;font-size:14px;padding:0}',
    '.gtw__rs:hover{color:#F5962F}',
    '.gtw__ft{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;padding:12px 14px;border-top:1px solid rgba(245,150,47,.2)}',
    '.gtw__ft button{font:600 12px/1.2 ' + F + ';padding:9px 4px;border-radius:8px;border:1px solid rgba(255,255,255,.18);background:none;color:#F4EFE6;cursor:pointer}',
    '.gtw__ft .is-main{grid-column:1/-1;background:#F5962F;border-color:#F5962F;color:#0B0908;font-size:13px;padding:10px}',
    '.gtw__note{grid-column:1/-1;margin:0;color:#A39886;font-size:11.5px}',
    '.gtw__toast{position:fixed;left:50%;bottom:28px;translate:-50% 0;z-index:1005;background:#F5962F;color:#0B0908;font:600 13px/1 ' + F + ';padding:12px 18px;border-radius:999px;opacity:0;transition:opacity .25s;pointer-events:none}',
    '.gtw__toast.is-on{opacity:1}',
    '.gtw-mo{position:fixed;inset:0;right:0;z-index:1002;background:rgba(8,6,5,.86);backdrop-filter:blur(6px)}',
    '.gtw-mo__stage{position:absolute;left:0;top:0;bottom:0;right:392px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}',
    '.gtw-mo__bar{display:flex;gap:8px;align-items:center;color:#CFC6B8;font:13px/1 ' + F + '}',
    '.gtw-mo__bar select{background:#15110E;color:#F4EFE6;border:1px solid rgba(255,255,255,.2);border-radius:6px;padding:6px 8px;font:inherit}',
    '.gtw-mo__phone{position:relative;border-radius:34px;border:10px solid #000;box-shadow:0 0 0 1px rgba(255,255,255,.18),0 30px 60px rgba(0,0,0,.6);overflow:hidden;background:#000;transform-origin:50% 50%}',
    '.gtw-mo__phone iframe{display:block;border:0;background:#0A0807}',
    '@media (max-width:900px){.gtw{width:auto;left:8px;right:8px;top:auto;bottom:8px;max-height:60vh}.gtw-mo__stage{right:0;bottom:60vh}}'
  ].join('\n');
  document.head.appendChild(css);

  var mode = 'pc', tab = 'text', selId = 'c1', frame = null, frameReady = false, measured = { pc: {}, mo: {} };
  var btn = document.createElement('button'); btn.className = 'gtw-btn'; btn.type = 'button'; btn.textContent = '✎ 편집';
  var box = document.createElement('aside'); box.className = 'gtw'; box.hidden = true; box.setAttribute('aria-label', '편집');
  var toast = document.createElement('div'); toast.className = 'gtw__toast';
  var mo = document.createElement('div'); mo.className = 'gtw-mo'; mo.hidden = true;
  mo.innerHTML = '<div class="gtw-mo__stage"><div class="gtw-mo__bar">모바일 미리보기 <select data-dev><option value="390x844">iPhone 13·14 (390)</option><option value="430x932">iPhone Pro Max (430)</option><option value="360x780">Galaxy S (360)</option><option value="375x667">iPhone SE (375)</option></select></div><div class="gtw-mo__phone"><iframe title="모바일 미리보기"></iframe></div></div>';
  document.body.appendChild(btn); document.body.appendChild(mo); document.body.appendChild(box); document.body.appendChild(toast);
  frame = mo.querySelector('iframe');

  function say(t) { toast.textContent = t; toast.classList.add('is-on'); clearTimeout(say.t); say.t = setTimeout(function () { toast.classList.remove('is-on'); }, 1600); }
  function post(msg) { if (frame && frame.contentWindow && frameReady) frame.contentWindow.postMessage(msg, '*'); }
  function push() { save(); applyAll(); post({ gtw: 'state', state: cur }); }

  function sizePhone() {
    var dv = mo.querySelector('[data-dev]').value.split('x'), w = +dv[0], h = +dv[1];
    frame.style.width = w + 'px'; frame.style.height = h + 'px';
    var st = mo.querySelector('.gtw-mo__stage'), avH = st.clientHeight - 70, avW = st.clientWidth - 40;
    var sc = Math.min(1, avH / (h + 20), avW / (w + 20));
    mo.querySelector('.gtw-mo__phone').style.transform = 'scale(' + sc.toFixed(3) + ')';
  }
  function openMobile() {
    mo.hidden = false;
    if (!frame.src) { frameReady = false; frame.src = location.href.split('#')[0] + '#gtwframe'; }
    sizePhone();
  }
  mo.querySelector('[data-dev]').addEventListener('change', function () { sizePhone(); measured.mo = {}; setTimeout(requestMeasure, 300); });
  addEventListener('resize', function () { if (!mo.hidden) sizePhone(); });
  addEventListener('message', function (e) {
    var d = e.data; if (!d || !d.gtw || e.source !== frame.contentWindow) return;
    if (d.gtw === 'ready') { frameReady = true; post({ gtw: 'state', state: cur }); requestMeasure(); }
    if (d.gtw === 'picked') { pickBtnOff(); select(d.id); }
    if (d.gtw === 'measured' && d.vals) { measured.mo[d.id] = d.vals; if (d.id === selId && mode === 'mo') renderFields(); }
  });

  /* ---------- 패널 그리기 ---------- */
  function optHtml() {
    var h = '', open = false;
    ITEMS.forEach(function (it) {
      if (it.g) { h += (open ? '</optgroup>' : '') + '<optgroup label="' + it.g + '">'; open = true; return; }
      h += '<option value="' + it.id + '">' + it.l + '</option>';
    });
    return h + (open ? '</optgroup>' : '');
  }
  box.innerHTML =
    '<div class="gtw__hd"><b>편집</b><div class="gtw__seg"><button type="button" data-mode="pc" class="is-on">PC</button><button type="button" data-mode="mo">모바일</button></div><button class="gtw__x" type="button" aria-label="닫기">×</button></div>' +
    '<div class="gtw__tabs"><button type="button" data-tab="text" class="is-on">글씨</button><button type="button" data-tab="layout">장면 배치 · 색</button></div>' +
    '<div class="gtw__body"></div>' +
    '<div class="gtw__ft"><button type="button" class="is-main" data-act="file">설정 파일 받기 (tweaks.js)</button>' +
    '<button type="button" data-act="copy">값 복사</button><button type="button" data-act="resetItem">이 글씨 되돌리기</button><button type="button" data-act="reset">전부 처음으로</button>' +
    '<p class="gtw__note">바꾼 값은 이 브라우저에 자동 저장돼요. 받은 tweaks.js 를 gravity_homepage 폴더에 덮어쓰면 다른 컴퓨터에서도 똑같이 보여요.</p></div>';
  var body = box.querySelector('.gtw__body');

  function groupOf(id) { var g = null, j = null; for (var i = 0; i < ITEMS.length; i++) { if (ITEMS[i].g) { g = ITEMS[i].g; j = ITEMS[i].jump; } if (ITEMS[i].id === id) return { g: g, jump: j }; } return {}; }
  function propsOf(it) { return PROPS.filter(function (p) { return !it.only || it.only.indexOf(p.p) >= 0; }); }
  function getVal(it, p) {
    if (mode === 'pc' && p === 'size' && it.v) return { v: vval(it.v), set: cur.v[it.v] != null && cur.v[it.v] !== '' };
    var o = cur[mode][it.id] || {};
    if (o[p] != null && o[p] !== '') return { v: o[p], set: true };
    var m = mode === 'mo' ? measured.mo[it.id] : (measured.pc[it.id] || (measured.pc[it.id] = measure(it.id, 'pc')));
    return { v: m ? m[p] : '', set: false };
  }
  function setVal(it, p, v) {
    if (mode === 'pc' && p === 'size' && it.v) { if (v === null) delete cur.v[it.v]; else cur.v[it.v] = String(v); return; }
    var o = cur[mode][it.id] || (cur[mode][it.id] = {});
    if (v === null) delete o[p]; else o[p] = v;
    if (!Object.keys(o).length) delete cur[mode][it.id];
  }

  function renderText() {
    var it = BYID[selId], gj = groupOf(selId), h = '';
    h += '<div class="gtw__pick"><select data-sel>' + optHtml() + '</select><button type="button" class="gtw__sbtn" data-pickbtn title="화면에서 글씨를 눌러 고르기">🎯 화면에서 고르기</button></div>';
    h += '<div class="gtw__links">' + (gj.jump ? '<button type="button" data-jump="' + gj.jump + '">이 장면으로 이동</button>' : '') + '<button type="button" data-flash>어디인지 표시</button></div>';
    if (it.text) {
      h += '<div class="gtw__sec">글씨 내용 <small>PC·모바일 공통</small></div><textarea data-text spellcheck="false"></textarea>';
      h += '<p class="gtw__hint">' + (it.text === 'each' ? '한 줄에 하나씩 적어요.' + (it.cap ? ' 두 번째 글씨는 " / " 뒤에 적어요.' : '') : it.text === 'ln' ? '줄바꿈 그대로 3줄. 셋째 줄은 첫 단어 → 나머지 순서로 나타나요.' : '엔터 = 줄바꿈.' + (it.hl ? ' *별표* 로 감싼 글자 = ' + (it.hl.cls ? '포인트 색' : it.hl.tag === 'em' ? '포인트 색' : it.hl.tag === 'strong' ? '굵게' : '아웃라인') : '')) + '</p>';
    }
    h += '<div class="gtw__sec">모양 <small>' + (mode === 'pc' ? 'PC 화면 · 1920px 기준 pt' : '모바일 화면만 · px') + '</small></div><div data-fields></div><p class="gtw__hint" style="margin-bottom:12px">' + (mode === 'pc' ? 'PC에서 바꾼 굵기·자간·행간·정렬·색은 모바일에도 적용돼요. 크기·위치는 PC만.' : '여기서 바꾼 값은 모바일에만 적용돼요. ↺ 를 누르면 PC 값을 따라가요.') + '</p>';
    body.innerHTML = h;
    body.querySelector('[data-sel]').value = selId;
    var ta = body.querySelector('[data-text]');
    if (ta) ta.value = cur.t[selId] != null ? cur.t[selId] : (ORIG[selId] ? ORIG[selId].text : '');
    renderFields();
  }
  function renderFields() {
    var wrap = body.querySelector('[data-fields]'); if (!wrap) return;
    var it = BYID[selId], h = '';
    propsOf(it).forEach(function (P) {
      var gv = getVal(it, P.p), mark = gv.set ? '<i>● 바꿈</i>' : '';
      var rs = '<button type="button" class="gtw__rs" data-rs="' + P.p + '" title="기본값으로">↺</button>';
      if (P.type === 'align') {
        h += '<div class="gtw__r"><label>' + P.l + mark + '</label><div class="gtw__al">' + [['left', '왼쪽'], ['center', '가운데'], ['right', '오른쪽']].map(function (a) {
          return '<button type="button" data-al="' + a[0] + '"' + (gv.v === a[0] ? ' class="is-on"' : '') + '>' + a[1] + '</button>'; }).join('') + '</div><span></span>' + rs + '</div>';
      } else if (P.type === 'color') {
        h += '<div class="gtw__r"><label>' + P.l + mark + '</label><input type="color" data-p="c" value="' + (gv.v || '#ffffff') + '"><input type="text" data-p="c" data-hex value="' + (gv.v || '') + '"><span></span>' + rs + '</div>';
      } else {
        var r = P[mode];
        h += '<div class="gtw__r"><label>' + P.l + mark + '</label><input type="range" data-p="' + P.p + '" min="' + r.min + '" max="' + r.max + '" step="' + r.step + '" value="' + gv.v + '">' +
             '<input type="number" data-p="' + P.p + '" min="' + r.min + '" max="' + r.max + '" step="' + r.step + '" value="' + gv.v + '"><em>' + r.u + '</em>' + rs + '</div>';
      }
    });
    wrap.innerHTML = h;
  }
  function renderLayout() {
    var h = '';
    LAYOUT.forEach(function (f, i) {
      if (f.g) { h += '<div class="gtw__sec">' + f.g + '</div>'; return; }
      var v = vval(f.k), rs = '<button type="button" class="gtw__rs" data-vrs="' + f.k + '" title="기본값으로">↺</button>';
      if (f.type === 'color') h += '<div class="gtw__r"><label>' + f.l + '</label><input type="color" data-k="' + f.k + '" value="' + v + '"><input type="text" data-k="' + f.k + '" data-hex value="' + v + '"><span></span>' + rs + '</div>';
      else h += '<div class="gtw__r"><label>' + f.l + '</label><input type="range" data-k="' + f.k + '" min="' + f.min + '" max="' + f.max + '" step="' + f.step + '" value="' + num(v) + '"><input type="number" data-k="' + f.k + '" min="' + f.min + '" max="' + f.max + '" step="' + f.step + '" value="' + num(v) + '"><em>' + f.u + '</em>' + rs + '</div>';
    });
    h += '<p class="gtw__hint" style="margin-bottom:12px">장면 배치는 PC 화면용이에요. 모바일 위치는 \'글씨\' 탭에서 모바일을 켜고 가로·세로 이동으로 맞춰요.</p>';
    body.innerHTML = h;
  }
  function render() { if (tab === 'text') renderText(); else renderLayout(); }

  function requestMeasure() { if (mode === 'mo') post({ gtw: 'measure', id: selId }); }
  function select(id) {
    if (!BYID[id]) return; selId = id;
    if (tab !== 'text') { tab = 'text'; box.querySelectorAll('[data-tab]').forEach(function (b) { b.classList.toggle('is-on', b.dataset.tab === 'text'); }); }
    measured.pc[id] = null; render(); requestMeasure(); flash();
  }
  function flash() {
    if (mode === 'mo') { post({ gtw: 'flash', id: selId }); return; }
    var it = BYID[selId], el = document.querySelector(it.sel); if (!el) return;
    setPick(false); hoverBox.style.boxShadow = 'none'; showBox(el);
    setTimeout(function () { showBox(null); hoverBox.style.boxShadow = '0 0 0 9999px rgba(0,0,0,.18)'; }, 900);
  }
  function pickBtnOff() { var b = body.querySelector('[data-pickbtn]'); if (b) b.classList.remove('is-on'); }
  onPicked = function (id) { pickBtnOff(); select(id); };
  setPick(false);

  /* ---------- 입력 ---------- */
  box.addEventListener('input', function (e) {
    var t = e.target, it = BYID[selId];
    if (t.dataset.text != null) { cur.t[selId] = t.value; if (cur.t[selId] === ORIG[selId].text) delete cur.t[selId]; push(); return; }
    if (t.dataset.p) {
      var v = t.value;
      if (t.hasAttribute('data-hex') && !/^#[0-9a-f]{6}$/i.test(v)) return;
      setVal(it, t.dataset.p, t.dataset.p === 'c' ? v : parseFloat(v));
      body.querySelectorAll('[data-p="' + t.dataset.p + '"]').forEach(function (o) { if (o !== t) o.value = v; });
      var lab = t.closest('.gtw__r').querySelector('label'); if (lab && !lab.querySelector('i')) lab.insertAdjacentHTML('beforeend', '<i>● 바꿈</i>');
      push(); return;
    }
    if (t.dataset.k) {
      if (t.hasAttribute('data-hex') && !/^#[0-9a-f]{6}$/i.test(t.value)) return;
      cur.v[t.dataset.k] = t.value; body.querySelectorAll('[data-k="' + t.dataset.k + '"]').forEach(function (o) { if (o !== t) o.value = t.value; });
      push();
    }
  });
  box.addEventListener('change', function (e) { if (e.target.dataset.sel != null) select(e.target.value); });
  box.addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t) return;
    var it = BYID[selId];
    if (t.classList.contains('gtw__x')) { box.hidden = true; mo.hidden = true; setPick(false); post({ gtw: 'pick', on: false }); return; }
    if (t.dataset.mode) {
      mode = t.dataset.mode; box.querySelectorAll('[data-mode]').forEach(function (b) { b.classList.toggle('is-on', b.dataset.mode === mode); });
      if (mode === 'mo') openMobile(); else { mo.hidden = true; post({ gtw: 'pick', on: false }); }
      render(); requestMeasure(); return;
    }
    if (t.dataset.tab) { tab = t.dataset.tab; box.querySelectorAll('[data-tab]').forEach(function (b) { b.classList.toggle('is-on', b === t); }); render(); return; }
    if (t.dataset.jump) { if (mode === 'mo') post({ gtw: 'jump', where: t.dataset.jump }); else jump(t.dataset.jump); setTimeout(flash, 700); return; }
    if (t.hasAttribute('data-flash')) { flash(); return; }
    if (t.hasAttribute('data-pickbtn')) {
      var on = !t.classList.contains('is-on'); t.classList.toggle('is-on', on);
      if (mode === 'mo') post({ gtw: 'pick', on: on }); else setPick(on);
      if (on) say(mode === 'mo' ? '미리보기에서 바꿀 글씨를 눌러요' : '화면에서 바꿀 글씨를 눌러요');
      return;
    }
    if (t.dataset.al) { setVal(it, 'al', t.dataset.al); push(); renderFields(); return; }
    if (t.dataset.rs) { setVal(it, t.dataset.rs, null); push(); measured.pc[selId] = null; renderFields(); requestMeasure(); return; }
    if (t.dataset.vrs) { delete cur.v[t.dataset.vrs]; push(); renderLayout(); return; }
    var act = t.dataset.act; if (!act) return;
    if (act === 'resetItem') {
      delete cur.pc[selId]; delete cur.mo[selId]; delete cur.t[selId]; if (it.v) delete cur.v[it.v];
      push(); measured.pc[selId] = null; render(); requestMeasure(); say('이 글씨를 처음대로 되돌렸어요'); return;
    }
    if (act === 'reset') {
      if (!confirmReset()) return;
      cur = norm({}); try { localStorage.removeItem(KEY); } catch (er) {} push(); measured = { pc: {}, mo: {} }; render(); requestMeasure(); say('전부 처음 값으로 되돌렸어요'); return;
    }
    var txt = JSON.stringify(cur, null, 2);
    if (act === 'copy') {
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { say('값을 복사했어요'); }, function () {
        var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); say('값을 복사했어요'); } catch (er) { say('복사하지 못했어요'); } ta.remove();
      });
    }
    if (act === 'file') {
      var js = '/* 그래비티 홈페이지 편집 설정 — 이 파일을 gravity_homepage 폴더의 tweaks.js 에 덮어쓰세요.\n   v = 장면 배치·크기 변수, pc = PC 화면 모양, mo = 모바일 화면 모양, t = 글씨 내용 */\nwindow.GRAVITY_TWEAKS = ' + txt + ';\n';
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([js], { type: 'text/javascript' })); a.download = 'tweaks.js';
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
      say('tweaks.js 를 받았어요');
    }
  });
  var armed = 0;
  function confirmReset() {                                   /* 브라우저 확인창 대신 두 번 누르기 */
    if (Date.now() - armed < 2500) { armed = 0; return true; }
    armed = Date.now(); say('한 번 더 누르면 전부 지워져요'); return false;
  }

  function toggle() { box.hidden = !box.hidden; if (box.hidden) { mo.hidden = true; setPick(false); post({ gtw: 'pick', on: false }); } else { if (mode === 'mo') openMobile(); render(); } }
  btn.addEventListener('click', toggle);
  addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && pickOn) { setPick(false); pickBtnOff(); }
    if (e.shiftKey && (e.key === 'E' || e.key === 'e') && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) toggle();
  });
})();
