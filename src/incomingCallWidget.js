/*
  Incoming-call contact widget for Radwa's portfolio.
  Self-contained: injects its own styles and mounts a floating "incoming call" pill
  that opens a fake call screen. The Decline button dodges the cursor, splits into
  copies, then locks so Answer is the only live option. Answer opens her WhatsApp.
  No photos of her, monogram only.

  React:  import './incomingCallWidget.js';   (auto mounts once)
  Plain:  window.IncomingCallWidget.mount();
*/
(function () {
  if (typeof window === 'undefined') return;
  if (window.__icwLoaded) return;
  window.__icwLoaded = true;

  var WHATSAPP_URL = 'https://wa.me/RA.3009';
  var FONT_BODY = "'IBM Plex Sans Arabic','IBM Plex Sans',system-ui,-apple-system,sans-serif";
  var FONT_DISPLAY = "'Bebas Neue','IBM Plex Sans Arabic',system-ui,sans-serif";

  var CSS = [
    '.icw-root{position:fixed;inset:auto 0 0 auto;z-index:60;font-family:' + FONT_BODY + ';}',
    '.icw-root *{box-sizing:border-box;}',

    /* collapsed pill */
    '.icw-pill{display:flex;direction:ltr;align-items:center;gap:11px;padding:10px 12px 10px 11px;margin:0 18px 22px 0;',
    'background:linear-gradient(180deg,rgba(26,10,15,.97),rgba(12,6,8,.97));',
    'border:1px solid rgba(138,21,38,.65);border-radius:999px;cursor:pointer;',
    'box-shadow:0 20px 46px -18px rgba(184,29,51,.62),0 0 22px -6px rgba(184,29,51,.35),0 0 0 1px rgba(255,255,255,.03) inset;',
    'backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);',
    'transition:transform .3s cubic-bezier(.2,.8,.2,1),border-color .3s ease,box-shadow .3s ease;',
    'animation:icw-pill-in .7s cubic-bezier(.2,.9,.2,1) both;}',
    '.icw-pill:hover{transform:translateY(-2px);border-color:rgba(184,29,51,.95);box-shadow:0 24px 50px -16px rgba(184,29,51,.75);}',
    '.icw-pill:active{transform:translateY(0) scale(.985);}',
    '@keyframes icw-pill-in{from{opacity:0;transform:translateY(14px) scale(.94);}to{opacity:1;transform:none;}}',
    '.icw-pill-avatar{position:relative;width:38px;height:38px;border-radius:50%;flex:0 0 38px;',
    'background:radial-gradient(120% 120% at 30% 20%,#8A1526 0%,#4d0c17 60%,#2a060d 100%);',
    'border:1px solid rgba(232,102,119,.45);display:grid;place-items:center;',
    'font-family:' + FONT_DISPLAY + ';font-size:20px;line-height:1;color:#F5F2F1;letter-spacing:.02em;}',
    '.icw-dot{position:absolute;right:-1px;bottom:-1px;width:11px;height:11px;border-radius:50%;background:#10b981;',
    'border:2px solid #0c0608;animation:icw-dot 1.6s ease-in-out infinite;}',
    '@keyframes icw-dot{0%,100%{box-shadow:0 0 0 0 rgba(16,185,129,.55);}50%{box-shadow:0 0 0 6px rgba(16,185,129,0);}}',
    '.icw-pill-text{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;}',
    '.icw-eyebrow{font-family:' + FONT_DISPLAY + ';font-size:11px;letter-spacing:.19em;color:#E86677;line-height:1;}',
    '.icw-pill-name{font-size:13px;font-weight:600;color:#F5F2F1;line-height:1.25;white-space:nowrap;}',
    '.icw-pill-call{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;margin-left:2px;',
    'background:rgba(16,185,129,.14);border:1px solid rgba(16,185,129,.45);color:#34d399;}',
    '.icw-pill-call svg{width:15px;height:15px;}',

    /* overlay */
    '.icw-overlay{position:fixed;inset:0;z-index:70;display:grid;place-items:center;padding:20px;',
    'background:rgba(4,2,3,.84);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);',
    'animation:icw-fade .25s ease both;}',
    '.icw-overlay[hidden]{display:none;}',
    '@keyframes icw-fade{from{opacity:0;}to{opacity:1;}}',
    '.icw-sheet{position:relative;width:min(370px,calc(100vw - 32px));padding:26px 22px 20px;border-radius:26px;',
    'background:linear-gradient(180deg,#1a0a0f 0%,#0c0608 100%);border:1px solid rgba(138,21,38,.55);',
    'box-shadow:0 40px 90px -30px rgba(184,29,51,.55),0 1px 0 rgba(255,255,255,.05) inset;',
    'text-align:center;overflow:hidden;animation:icw-sheet-in .38s cubic-bezier(.2,.9,.2,1) both;}',
    '@keyframes icw-sheet-in{from{opacity:0;transform:translateY(18px) scale(.96);}to{opacity:1;transform:none;}}',
    '.icw-sheet:before{content:"";position:absolute;inset:-40% 20% auto;height:180px;pointer-events:none;',
    'background:radial-gradient(50% 50% at 50% 50%,rgba(184,29,51,.42),transparent 70%);filter:blur(12px);}',
    '.icw-status{position:relative;display:inline-flex;align-items:center;gap:7px;font-family:' + FONT_DISPLAY + ';',
    'font-size:11px;letter-spacing:.2em;color:#E86677;margin-bottom:16px;}',
    '.icw-status i{width:6px;height:6px;border-radius:50%;background:#E86677;animation:icw-blink 1.3s steps(1,end) infinite;}',
    '@keyframes icw-blink{0%,100%{opacity:1;}50%{opacity:.15;}}',
    '.icw-avatar{position:relative;width:86px;height:86px;margin:0 auto 14px;border-radius:50%;display:grid;place-items:center;',
    'background:radial-gradient(120% 120% at 30% 20%,#8A1526 0%,#4d0c17 62%,#2a060d 100%);',
    'border:1px solid rgba(232,102,119,.5);font-family:' + FONT_DISPLAY + ';font-size:42px;color:#F5F2F1;line-height:1;}',
    '.icw-ring{position:absolute;inset:-8px;border-radius:50%;border:1px solid rgba(184,29,51,.55);animation:icw-ring 2.4s ease-out infinite;}',
    '.icw-ring.d2{animation-delay:1.2s;}',
    '@keyframes icw-ring{0%{transform:scale(.86);opacity:.9;}100%{transform:scale(1.45);opacity:0;}}',
    '.icw-name{position:relative;margin:0;font-family:' + FONT_DISPLAY + ';font-size:26px;letter-spacing:.05em;color:#F5F2F1;line-height:1;}',
    '.icw-title{position:relative;margin:7px 0 0;font-size:9.5px;letter-spacing:.22em;text-transform:uppercase;color:#BDB5B5;}',
    '.icw-msg{position:relative;min-height:40px;margin:16px 0 2px;font-size:12.5px;line-height:1.55;color:#E9DEDE;',
    'transition:opacity .18s ease;}',
    '.icw-actions{position:relative;display:flex;direction:ltr;justify-content:center;align-items:center;gap:14px;',
    'margin-top:6px;height:92px;}',
    '.icw-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:7px;min-width:124px;height:46px;',
    'border-radius:15px;font-family:' + FONT_BODY + ';font-size:14px;font-weight:700;cursor:pointer;',
    'transition:transform .32s cubic-bezier(.2,.8,.2,1),background-color .25s ease,color .25s ease,border-color .25s ease,box-shadow .25s ease,opacity .25s ease;}',
    '.icw-btn svg{width:16px;height:16px;}',
    '.icw-decline{background:rgba(184,29,51,.14);border:1px solid rgba(184,29,51,.6);color:#ff9098;}',
    '.icw-decline:hover{background:#b81d33;border-color:#b81d33;color:#fff;}',
    '.icw-decline.loose{box-shadow:0 18px 34px -14px rgba(184,29,51,.85);background:#b81d33;border-color:#b81d33;color:#fff;}',
    '.icw-answer{background:#10b981;border:1px solid #10b981;color:#04120c;box-shadow:0 12px 26px -12px rgba(16,185,129,.75);}',
    '.icw-answer:hover{background:#34d399;border-color:#34d399;}',
    '.icw-answer.urgent{animation:icw-urgent 1.1s ease-in-out infinite;}',
    '@keyframes icw-urgent{0%,100%{box-shadow:0 0 0 0 rgba(16,185,129,.55);}50%{box-shadow:0 0 0 12px rgba(16,185,129,0);}}',
    '.icw-decline.locked,.icw-decline:disabled{background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.12);',
    'color:rgba(255,255,255,.3);cursor:not-allowed;filter:grayscale(1);box-shadow:none;}',
    '.icw-clone{position:absolute;min-width:94px;height:38px;font-size:13px;border-radius:15px;display:inline-flex;align-items:center;',
    'justify-content:center;gap:7px;background:#8A1526;border:1px solid rgba(184,29,51,.9);color:#fff;font-size:14px;',
    'font-weight:700;font-family:' + FONT_BODY + ';cursor:pointer;box-shadow:0 14px 28px -12px rgba(0,0,0,.8);',
    'transform:translate(-50%,-50%) rotate(var(--icw-rot,0deg));transition:transform .34s cubic-bezier(.2,.8,.2,1);}',
    '.icw-clone svg{width:16px;height:16px;}',
    '.icw-hint{margin:6px 0 0;font-size:10px;letter-spacing:.13em;text-transform:uppercase;color:rgba(189,181,181,.55);',
    'transition:opacity .25s ease;}',
    '.icw-hint.dim{opacity:0;}',
    '.icw-close{position:absolute;top:12px;left:12px;width:30px;height:30px;border-radius:50%;border:1px solid rgba(255,255,255,.1);',
    'background:rgba(255,255,255,.03);color:#BDB5B5;display:grid;place-items:center;cursor:pointer;transition:background .2s ease,color .2s ease;}',
    '.icw-close:hover{background:rgba(255,255,255,.09);color:#fff;}',
    '.icw-close svg{width:13px;height:13px;}',

    /* mobile */
    '@media (max-width:640px){',
    '.icw-pill{margin:0 14px calc(84px + env(safe-area-inset-bottom)) 0;padding:8px 10px 8px 9px;gap:9px;}',
    '.icw-pill-name{font-size:12px;}',
    '.icw-eyebrow{font-size:10px;}',
    '.icw-sheet{width:calc(100vw - 28px);padding:22px 16px 16px;border-radius:22px;}',
    '.icw-avatar{width:74px;height:74px;font-size:36px;}',
    '.icw-name{font-size:23px;}',
    '.icw-actions{gap:10px;height:96px;}',
    '.icw-btn,.icw-clone{min-width:108px;height:48px;font-size:14.5px;}',
    '}',
    '@media (prefers-reduced-motion:reduce){.icw-ring,.icw-dot,.icw-answer.urgent,.icw-status i{animation:none;}}'
  ].join('');

  var ICONS = {
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.7 2.6a2 2 0 0 1-.5 2.1L8.1 9.6a16 16 0 0 0 6.3 6.3l1.2-1.2a2 2 0 0 1 2.1-.5c.8.4 1.7.6 2.6.7a2 2 0 0 1 1.7 2Z"/></svg>',
    callOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.7 13.3a16 16 0 0 1-2.6-3.7l1.2-1.2a2 2 0 0 0 .5-2.1 12 12 0 0 1-.7-2.6A2 2 0 0 0 7.1 2h-3A2 2 0 0 0 2 4.1a19.8 19.8 0 0 0 3.1 8.6 19.5 19.5 0 0 0 6 6"/><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-6.3-2"/><path d="m2 2 20 20"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>'
  };

  var MSG = {
    idle: 'جرّب الرفض… لو قدرت.',
    s1: 'لحظة…',
    s1b: 'هدأت. جرّب مرة أخرى.',
    s2: 'ثلاث نسخ. اختر واحدة.',
    s2b: 'عادت إلى مكانها.',
    s3: 'انتهت محاولات الرفض — الرد هو الخيار الوحيد.',
    answering: 'بنفتح واتساب…'
  };

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function mount() {
    if (document.getElementById('icw-root')) return;

    if (!document.getElementById('icw-styles')) {
      var st = el('style');
      st.id = 'icw-styles';
      st.textContent = CSS;
      document.head.appendChild(st);
    }

    var root = el('div', 'icw-root');
    root.id = 'icw-root';
    root.setAttribute('dir', 'rtl');

    var pill = el('button', 'icw-pill');
    pill.type = 'button';
    pill.setAttribute('aria-label', 'Incoming call from Radwa Muhammad');
    pill.innerHTML =
      '<span class="icw-pill-avatar">R<span class="icw-dot"></span></span>' +
      '<span class="icw-pill-text"><span class="icw-eyebrow">INCOMING CALL</span>' +
      '<span class="icw-pill-name">Radwa Muhammad</span></span>' +
      '<span class="icw-pill-call">' + ICONS.phone + '</span>';

    var overlay = el('div', 'icw-overlay');
    overlay.hidden = true;
    overlay.innerHTML =
      '<div class="icw-sheet" role="dialog" aria-modal="true" aria-label="Incoming call">' +
        '<button class="icw-close" type="button" aria-label="Close">' + ICONS.close + '</button>' +
        '<span class="icw-status"><i></i>INCOMING CALL</span>' +
        '<div class="icw-avatar">R<span class="icw-ring"></span><span class="icw-ring d2"></span></div>' +
        '<h3 class="icw-name">RADWA MUHAMMAD</h3>' +
        '<p class="icw-title">CONTENT MARKETER</p>' +
        '<p class="icw-msg">' + MSG.idle + '</p>' +
        '<div class="icw-actions">' +
          '<button class="icw-btn icw-decline" type="button">' + ICONS.callOff + '<span>رفض</span></button>' +
          '<button class="icw-btn icw-answer" type="button">' + ICONS.phone + '<span>رد</span></button>' +
        '</div>' +
        '<p class="icw-hint">الرد بيفتح واتساب</p>' +
      '</div>';

    root.appendChild(pill);
    root.appendChild(overlay);
    document.body.appendChild(root);

    var sheet = overlay.querySelector('.icw-sheet');
    var actions = overlay.querySelector('.icw-actions');
    var decline = overlay.querySelector('.icw-decline');
    var answer = overlay.querySelector('.icw-answer');
    var msg = overlay.querySelector('.icw-msg');
    var hint = overlay.querySelector('.icw-hint');
    var close = overlay.querySelector('.icw-close');

    var stage = 0; // 0 idle, 1 dodging, 2 ready, 3 split, 4 locked
    var timers = [];
    var clones = [];
    var last = { x: 0, y: 0 };

    function clearTimers() {
      timers.forEach(clearTimeout);
      timers = [];
    }
    function say(text) {
      msg.style.opacity = '0';
      setTimeout(function () {
        msg.textContent = text;
        msg.style.opacity = '1';
      }, 110);
    }
    function removeClones() {
      clones.forEach(function (c) { c.remove(); });
      clones = [];
    }
    function reset() {
      clearTimers();
      removeClones();
      stage = 0;
      decline.disabled = false;
      decline.classList.remove('locked', 'loose');
      decline.style.transform = '';
      decline.style.opacity = '';
      decline.style.pointerEvents = '';
      answer.classList.remove('urgent');
      answer.disabled = false;
      answer.querySelector('span').textContent = 'رد';
      hint.classList.remove('dim');
      msg.textContent = MSG.idle;
      msg.style.opacity = '1';
    }

    function openCall() {
      reset();
      overlay.hidden = false;
      requestAnimationFrame(function () {
        decline._base = decline.getBoundingClientRect();
      });
    }
    function closeCall() {
      overlay.hidden = true;
      reset();
    }

    function push(fromX, fromY, rect, strength) {
      var cx = rect.left + rect.width / 2;
      var cy = rect.top + rect.height / 2;
      var dx = cx - fromX;
      var dy = cy - fromY;
      var d = Math.hypot(dx, dy);
      if (d < 26) { dx = -1; dy = 0.42; d = Math.hypot(dx, dy); }
      return { x: (dx / d) * strength, y: (dy / d) * strength * 0.55 };
    }

    // keep a dodging button inside the sheet and clear of the Answer button
    function clampMove(ox, oy, base) {
      var box = sheet.getBoundingClientRect();
      var ar = answer.getBoundingClientRect();
      var w = base.width, h = base.height;
      var bcx = base.left + w / 2;
      var bcy = base.top + h / 2;
      var maxOx = (ar.left - 10) - w / 2 - bcx;
      var minOx = (box.left + 12) + w / 2 - bcx;
      var maxOy = (box.bottom - 18) - h / 2 - bcy;
      var minOy = (box.top + 96) + h / 2 - bcy;
      if (minOx > maxOx) minOx = maxOx;
      if (minOy > maxOy) minOy = maxOy;
      return {
        x: Math.min(Math.max(ox, minOx), maxOx),
        y: Math.min(Math.max(oy, minOy), maxOy)
      };
    }

    function dodgeDecline(px, py) {
      var base = decline._base || decline.getBoundingClientRect();
      var t = push(px, py, base, 96);
      var c = clampMove(t.x, t.y, base);
      decline.style.transform = 'translate(' + c.x.toFixed(1) + 'px,' + c.y.toFixed(1) + 'px)';
    }

    function dodgeClones(px, py) {
      clones.forEach(function (c, i) {
        var base = c._base || c.getBoundingClientRect();
        var t = push(px, py, base, 26 + i * 6);
        var m = clampMove(t.x, t.y, base);
        c.style.transform = 'translate(calc(-50% + ' + m.x.toFixed(1) + 'px),calc(-50% + ' + m.y.toFixed(1) + 'px)) rotate(var(--icw-rot,0deg))';
      });
    }

    sheet.addEventListener('pointermove', function (e) {
      last.x = e.clientX;
      last.y = e.clientY;
      if (stage === 1) dodgeDecline(e.clientX, e.clientY);
      else if (stage === 3) dodgeClones(e.clientX, e.clientY);
    });

    function lockDecline() {
      stage = 4;
      removeClones();
      decline.style.opacity = '';
      decline.style.pointerEvents = '';
      decline.style.transform = '';
      decline.classList.remove('loose');
      decline.classList.add('locked');
      decline.disabled = true;
      hint.classList.remove('dim');
      say(MSG.s3);
      answer.classList.add('urgent');
    }

    decline.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (stage === 0) {
        stage = 1;
        say(MSG.s1);
        decline.classList.add('loose');
        hint.classList.add('dim');
        dodgeDecline(e.clientX, e.clientY);
        timers.push(setTimeout(function () {
          stage = 2;
          decline.classList.remove('loose');
          decline.style.transform = '';
          hint.classList.remove('dim');
          say(MSG.s1b);
        }, 2400));
        return;
      }
      if (stage !== 2) return;

      // split into three copies
      stage = 3;
      say(MSG.s2);
      hint.classList.add('dim');
      var base = decline.getBoundingClientRect();
      var box = actions.getBoundingClientRect();
      var cx = base.left - box.left + base.width / 2;
      var cy = base.top - box.top + base.height / 2;
      decline.style.opacity = '0';
      decline.style.pointerEvents = 'none';
      var fan = [[-72, -34, -6], [0, 2, 0], [72, 36, 6]];
      fan.forEach(function (off, i) {
        var c = el('button', 'icw-clone', ICONS.callOff + '<span>رفض</span>');
        c.type = 'button';
        var halfW = 50, halfH = 22;
        var px = Math.min(Math.max(cx + off[0], 14 + halfW), box.width - 14 - halfW);
        var py = Math.min(Math.max(cy + off[1], halfH - 8), box.height - halfH - 4);
        c.style.left = px + 'px';
        c.style.top = py + 'px';
        c.style.setProperty('--icw-rot', off[2] + 'deg');
        c.style.zIndex = String(6 + i);
        c.addEventListener('click', function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          lockDecline();
        });
        actions.appendChild(c);
        c._base = c.getBoundingClientRect();
        clones.push(c);
      });
      timers.push(setTimeout(function () {
        if (stage !== 3) return;
        stage = 2;
        removeClones();
        decline.style.opacity = '';
        decline.style.pointerEvents = '';
        hint.classList.remove('dim');
        say(MSG.s2b);
      }, 4200));
    });

    answer.addEventListener('click', function () {
      if (answer.disabled) return;
      answer.disabled = true;
      decline.disabled = true;
      answer.querySelector('span').textContent = 'اتصال…';
      say(MSG.answering);
      timers.push(setTimeout(function () {
        window.open(WHATSAPP_URL, '_blank', 'noopener,noreferrer');
        timers.push(setTimeout(closeCall, 700));
      }, 750));
    });

    close.addEventListener('click', closeCall);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeCall();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !overlay.hidden) closeCall();
    });
    pill.addEventListener('click', openCall);
  }

  window.IncomingCallWidget = { mount: mount };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount, { once: true });
  } else {
    setTimeout(mount, 900);
  }
})();
