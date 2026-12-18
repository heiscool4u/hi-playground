// Game rating display (GRAC, Game Industry Promotion Act Art. 33).
// Display only: a splash on every load (>= 3 s) and an info table opened from the title screen.
(() => {
  const INFO = [
    ['제명', '추억의 오락실'], ['상호', '이성주'],
    ['이용등급', '전체이용가'], ['등급분류번호', 'SC-NM-261218-001'],
    ['등급분류일자', '2026. 12. 18.'], ['제작·배급업 등록(신고)번호', '—'],
  ];
  const SPLASH_MS = 3500;
  const base = document.currentScript.src.replace(/rating\.js.*$/, '');

  const css = document.createElement('style');
  css.textContent = `
#grSplash{position:fixed;inset:0;z-index:9999;background:#000;color:#fff;display:flex;flex-direction:column;
  align-items:center;justify-content:center;gap:2vh;text-align:center;font-family:inherit;transition:opacity .3s}
#grSplash .icons{position:absolute;top:2vh;right:2vw;display:flex;gap:1vw;width:21vw}
#grSplash .icons img{width:10vw;height:auto;display:block}
#grSplash .note{font-size:clamp(18px,5.5vw,44px);line-height:1.5;width:84vw;font-weight:bold}
#grSplash .no{font-size:clamp(12px,3vw,20px);opacity:.8}
#grInfoBtn{font-size:13px;margin-top:.6em}
#grModal{position:fixed;inset:0;z-index:9998;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center}
#grModal .box{background:#fff;color:#111;padding:14px;border-radius:6px;width:min(92vw,520px);font-family:sans-serif}
#grModal table{width:100%;border-collapse:collapse;background:#44A342;font-size:14px}
#grModal td{border:1px solid #1d5c1c;padding:7px 8px;color:#fff}
#grModal td:nth-child(odd){font-weight:bold;width:42%}
#grModal .close{display:block;margin:12px auto 0;padding:6px 22px;font-size:15px}`;
  document.head.appendChild(css);

  // Splash: block input underneath until it is gone, so a tap or key cannot start the game.
  const splash = document.createElement('div');
  splash.id = 'grSplash';
  splash.setAttribute('role', 'dialog');
  splash.setAttribute('aria-label', '게임물 이용등급 안내');
  splash.innerHTML = `<div class="icons"><img src="${base}all.png" alt="전체이용가"><img src="${base}violence.png" alt="내용정보: 폭력성"></div>
<p class="note">이 게임물은 전체이용가 게임물입니다.<br>내용정보: 폭력성</p>
<p class="no">게임물관리위원회 등급분류번호 제 SC-NM-261218-001호</p>`;
  document.body.appendChild(splash);

  const block = (e) => { e.stopImmediatePropagation(); e.preventDefault(); };
  const EVENTS = ['keydown', 'keyup', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'click'];
  EVENTS.forEach((t) => window.addEventListener(t, block, { capture: true, passive: false }));
  setTimeout(() => {
    EVENTS.forEach((t) => window.removeEventListener(t, block, { capture: true }));
    splash.style.opacity = '0';
    setTimeout(() => splash.remove(), 350);
  }, SPLASH_MS);

  // Info table (trade name and production information), reachable on touch and desktop.
  const title = document.getElementById('scrTitle');
  if (!title) return;
  const btn = document.createElement('button');
  btn.className = 'btn';
  btn.id = 'grInfoBtn';
  btn.type = 'button';
  btn.textContent = 'ⓘ 등급 정보';
  title.appendChild(btn);

  const rows = INFO.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('');
  const openInfo = (e) => {
    e.stopPropagation();
    const modal = document.createElement('div');
    modal.id = 'grModal';
    modal.innerHTML = `<div class="box"><table>${rows}</table><button class="close" type="button">닫기</button></div>`;
    const close = () => { modal.remove(); window.removeEventListener('keydown', onKey, true); btn.focus(); };
    const onKey = (k) => { k.stopImmediatePropagation(); k.preventDefault(); if (k.key === 'Escape' || k.key === 'Enter') close(); };
    modal.addEventListener('click', (c) => { c.stopPropagation(); if (c.target === modal || c.target.classList.contains('close')) close(); });
    ['pointerdown', 'touchstart', 'keyup'].forEach((t) => modal.addEventListener(t, (x) => x.stopPropagation()));
    window.addEventListener('keydown', onKey, true);
    document.body.appendChild(modal);
    modal.querySelector('.close').focus();
  };
  btn.addEventListener('click', openInfo);
  ['pointerdown', 'touchstart'].forEach((t) => btn.addEventListener(t, (x) => x.stopPropagation()));
})();
