/* กิจกรรมที่ 7 · ตัวช่วยสาธิตบนหน้าจอจริง
   - บอกว่าอยู่ขั้นไหน ต้องกดตรงไหน ขั้นถัดไปเป็นของใคร และสลับบทบาทแล้วพาไปหน้านั้น
   - ใช้ข้อมูลและตัวเดินผังชุดเดียวกับคู่มือการใช้งาน (a7-flow-data.js / a7-flow-common.js)
   - ปุ่มลอยและพื้นที่ลองกด (ไม่บันทึกจริง) อยู่ใน ecmis-app.js (A7Helper) ไฟล์นี้โหลดเมื่อเปิดตัวช่วยเท่านั้น */
(function (root) {
  'use strict';
  const F = root.A7Flow, H = root.ECMIS && root.ECMIS.demoHelper;
  if (!F || !H || root.A7HelperUI) return;
  const opt = F.option(), esc = F.esc, D = F.D;
  const HELP = D.pageHelp || {};
  const fileOf = url => { const f = String(url || '').split(/[?#]/)[0].split('/').pop(); return (HELP[f] && HELP[f].sameAs) || f; };
  const caseIn = url => { try { return new URL(url, location.href).searchParams.get('case') || ''; } catch (e) { return ''; } };
  const here = () => fileOf(location.pathname);
  const S = () => H.state();
  const set = p => H.save(p);

  /* ---------- ขั้นทั้งหมด (ผังก่อน แล้วบทเรียนเฉพาะหน้าจอ) ---------- */
  const ALL = [];
  [...F.pagesOf(opt), ...(D.lessons || [])].forEach(p => p.nodes.forEach(n => {
    if (n.type === 'task' && n.url) ALL.push({ pid: p.id, nid: n.id, n, file: fileOf(n.url), lesson: !!F.lessonOf(p.id) });
  }));
  const at = (pid, nid) => ALL.find(x => x.pid === pid && x.nid === nid) || null;
  const cur = () => { const s = S(); return s.pos ? at(s.pos.pid, s.pos.nid) : null; };
  const roleTitle = id => id ? F.roleInfo(id).title : '';
  const isTask = r => { const n = r && F.nodeOf(opt, r.pid, r.nid); return !!(n && n.type === 'task'); };

  /* ขั้นถัดไป: ตามเส้นในผังจนถึงงาน จุดตัดสินใจ หรือสิ้นสุด */
  function after(pid, nid, choice) {
    const r = F.advance(opt, pid, nid, choice || 0);
    if (!r.nid || r.dead) return { end: true, label: r.dead || '' };
    const n = F.nodeOf(opt, r.pid, r.nid);
    if (n.type === 'end') return { end: true, label: n.label };
    if (n.type === 'task') return { pid: r.pid, nid: r.nid, n };
    return { pid: r.pid, nid: r.nid, n, choices: F.choicesOf(opt, r.pid, r.nid) };
  }
  /* งานที่ไปถึงได้จากขั้นนี้ รวมทุกทางเลือก — ใช้ตามผู้ใช้เมื่อกดเปิดหน้าต่อไปเอง */
  function reach(pid, nid, depth) {
    const a = after(pid, nid); if (a.end) return [];
    const walk = (x, d) => x.end ? [] : !x.choices ? [x] : d <= 0 ? [] : x.choices.flatMap(c => walk(after(x.pid, x.nid, c.index), d - 1));
    return walk(a, depth || 3);
  }

  /* เลือกขั้นให้ตรงกับหน้าที่เปิดอยู่ */
  function follow() {
    const s = S(), f = here(), role = F.activeRole(), c = cur(), kase = caseIn(location.href);
    const list = ALL.filter(x => x.file === f);
    if (!list.length) return;
    if (c && c.file === f && !s.done) return;
    const nexts = c ? reach(c.pid, c.nid).map(x => at(x.pid, x.nid)).filter(x => x && x.file === f) : [];
    const nx = nexts.find(x => x.n.role === role && (!kase || caseIn(x.n.url) === kase)) || nexts.find(x => x.n.role === role);
    if (nx) { set({ pos: { pid: nx.pid, nid: nx.nid }, done: false, choiceAt: null }); return; }
    if (c && c.file === f) return;
    const score = x => (x.n.role === role ? 4 : 0) + (kase && caseIn(x.n.url) === kase ? 2 : 0) + (x.lesson ? 0 : 1) - (x.n.keep ? 3 : 0);
    const best = list.slice().sort((a, b) => score(b) - score(a))[0];
    set({ pos: { pid: best.pid, nid: best.nid }, done: false, choiceAt: null });
  }

  /* ---------- ไปขั้น ---------- */
  function go(pid, nid, o) {
    const x = at(pid, nid); if (!x) return;
    const role = F.roleForNode(x.n), prev = cur();
    const switched = role && role !== F.activeRole();
    set({ pos: { pid, nid }, done: false, choiceAt: null, spot: true, back: (o && o.back) ? S().back.slice(0, -1) : prev ? (S().back || []).concat([prev.pid + ':' + prev.nid]).slice(-30) : (S().back || []) });
    if (switched) { F.switchRole(role, 'helper'); set({ flash: `สลับเป็น ${roleTitle(role)} แล้ว` }); }
    const same = sameUrl(x.n.url);
    if (x.n.keep && same && !switched) { render(); spot(); return; }
    if (same) location.reload(); else location.href = x.n.url;
  }
  function sameUrl(url) {
    const a = new URL(url, location.href), k = u => decodeURIComponent(u.pathname.split('/').pop()) + '|' + [...u.searchParams].filter(([n]) => n !== 'demo_role' && n !== 'helper').map(([n, v]) => n + '=' + v).join('&');
    return k(a) === k(new URL(location.href));
  }

  /* ---------- ชี้ตำแหน่ง ---------- */
  const vis = e => !!e && e.getClientRects().length > 0;
  const label = e => (e.innerText || e.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim();
  /* ทางไปหน้าของขั้นจากหน้าที่เปิดอยู่: ลิงก์/ปุ่มของเรื่องในตาราง → เมนูที่เปิดหน้านั้น → เมนูของหน้ารายการต้นทาง */
  function wayTo(x) {
    if (F.roleForNode(x.n) !== F.activeRole()) return null;
    const links = [...document.querySelectorAll('a[href]')].filter(a => !a.closest('#a7Helper') && !/^(#|javascript)/.test(a.getAttribute('href')));
    const kase = caseIn(x.n.url), doc = new URL(x.n.url, location.href).searchParams.get('doc');
    const same = links.filter(a => fileOf(a.getAttribute('href')) === x.file);
    const row = same.find(a => (kase && caseIn(a.href) === kase) || (doc && a.href.includes('doc=' + doc)));
    if (row) return { el: row, text: label(row) };
    const inMenu = f => links.find(a => a.closest('#appSidebar') && fileOf(a.getAttribute('href')) === f);
    const m = inMenu(x.file); if (m) return { el: m, text: label(m), menu: true };
    const from = (HELP[x.file] || {}).from;
    if (from && from !== here()) { const p = inMenu(from); if (p) return { el: p, text: label(p), menu: true, then: kase || doc || '' }; }
    return null;
  }
  let hot = null, tip = null, tries = 0;
  function clear() { if (hot) hot.classList.remove('a7h-hot'); if (tip) tip.remove(); hot = tip = null; }
  function targetHere() {
    const x = cur(); if (!x) return null;
    if (x.file === here()) { const el = F.findTarget(document, x.n); return el ? { el, text: x.n.target } : null; }
    return wayTo(x);
  }
  function mark(el, text) {
    clear(); hot = el; el.classList.add('a7h-hot');
    const sb = document.getElementById('appSidebar');
    if (sb && sb.contains(el) && innerWidth < 992) sb.classList.add('open');
    try { el.scrollIntoView({ block: 'center' }); } catch (e) { /* ignore */ }
    setTimeout(() => {
      if (hot !== el || !el.isConnected) return;
      dodge(el);
      const r = el.getBoundingClientRect();
      tip = document.createElement('div'); tip.className = 'a7h-tip no-print'; tip.textContent = 'กดตรงนี้' + (text ? ' — ' + String(text).slice(0, 60) : '');
      tip.style.zIndex = el.closest('.modal, .swal2-container') ? 1089 : 1045; /* ไม่ทับหน้าต่างยืนยัน */ document.body.appendChild(tip);
      place(); settle(el);
    }, 260);
  }
  /* หน้าจอยังขยับหลังโหลดข้อมูล: เลื่อนกลับมาที่ปุ่มจนนิ่ง หยุดเมื่อผู้ใช้เลื่อนหรือกดเอง */
  let moved = 0; ['wheel', 'touchmove', 'keydown', 'mousedown'].forEach(t => addEventListener(t, () => { moved = Date.now(); }, { capture: true, passive: true }));
  function settle(el) {
    const t0 = Date.now();
    const tick = () => {
      if (hot !== el || !el.isConnected || moved > t0 || Date.now() - t0 > 5000) return;
      const r = el.getBoundingClientRect(), bar = document.querySelector('.action-bar.floating'), low = bar && !bar.contains(el) ? bar.getBoundingClientRect().top : innerHeight;
      if (r.top < 70 && !el.closest('#appSidebar') || r.bottom > Math.min(low, innerHeight)) { try { el.scrollIntoView({ block: 'center' }); } catch (e) { /* ignore */ } }
      place(); setTimeout(tick, 300);
    };
    setTimeout(tick, 400);
  }
  function place() {
    if (!hot || !tip) return;
    if (!hot.isConnected || !vis(hot)) { clear(); return; }
    const r = hot.getBoundingClientRect(), h = tip.offsetHeight, w = tip.offsetWidth;
    const below = r.bottom + 12 + h < innerHeight;
    tip.style.top = (below ? r.bottom + 12 : Math.max(4, r.top - h - 12)) + 'px';
    tip.style.left = Math.min(Math.max(8, r.left), Math.max(8, innerWidth - w - 8)) + 'px';
    tip.classList.toggle('up', !below);
  }
  /* แผงต้องไม่บังปุ่มที่ชี้: สลับข้าง ถ้ายังบังอยู่ให้ย่อ */
  function dodge(el) {
    const hit = () => { const a = box.getBoundingClientRect(), b = el.getBoundingClientRect(); return !(a.right < b.left || a.left > b.right || a.bottom < b.top || a.top > b.bottom); };
    if (!hit()) return;
    const s = S(); set({ side: s.side === 'right' ? 'left' : 'right' }); layout();
    if (hit()) { set({ min: true }); render(); }
  }
  function spot(quiet) {
    const t = targetHere();
    if (t) { tries = 0; mark(t.el, t.text); return true; }
    clear();
    if (!quiet) { set({ miss: true }); render(); }
    return false;
  }
  /* หน้าจอวาดรายการหลังโหลด จึงลองหาซ้ำช่วงสั้น ๆ */
  function spotSoon() {
    tries = 0;
    const t = () => { if (!S().on) return; if (spot(true)) { set({ miss: false }); render(); return; } if (++tries < 14) setTimeout(t, 350); else { set({ miss: true }); render(); } };
    t();
  }

  /* ---------- แผง ---------- */
  const box = document.createElement('section');
  box.id = 'a7Helper'; box.className = 'a7h no-print'; box.setAttribute('aria-label', 'ตัวช่วยสาธิต');
  const css = document.createElement('style');
  css.textContent = `
  .a7h{position:fixed;bottom:16px;z-index:1090;width:276px;max-width:calc(100vw - 16px);max-height:min(74vh,620px);display:flex;flex-direction:column;background:#fff;color:#172434;border:1px solid #cfd8e0;border-top:3px solid #c9a227;border-radius:10px;box-shadow:0 12px 32px rgba(8,43,80,.28);font:400 14px/1.5 Sarabun,sans-serif}
  .a7h.left{left:5px}.a7h.right{right:12px}
  .a7h header{display:flex;align-items:center;gap:6px;padding:8px 8px 8px 12px;background:#0a2647;color:#fff;border-radius:7px 7px 0 0}
  .a7h.min header{border-radius:7px}.a7h.min .a7h-b,.a7h.min footer{display:none}
  .a7h header b{flex:1;font-size:14px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .a7h header button{background:none;border:0;color:#fff;min-width:32px;height:32px;border-radius:6px}
  .a7h header button:hover{background:rgba(255,255,255,.16)}
  .a7h-b{overflow:auto;padding:10px 12px;display:grid;gap:10px}
  .a7h dl{display:grid;grid-template-columns:70px 1fr;gap:3px 8px;margin:0}.a7h dt{font-weight:400;color:#56657a}.a7h dd{margin:0;overflow-wrap:anywhere}
  .a7h .do{background:#fff8e5;border:1px solid #ecd58a;border-radius:8px;padding:8px 10px}
  .a7h .do b.t{display:block;margin-top:4px;color:#7a4b00}
  .a7h .next{background:#f1f6fb;border:1px solid #cfe0ef;border-radius:8px;padding:8px 10px}
  .a7h .warn{background:#fdf0f0;border:1px solid #f0c4c4;border-radius:8px;padding:8px 10px;color:#7f1d1d}
  .a7h .ok{color:#166534;font-weight:600}
  .a7h .btns{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
  .a7h .b{border:1px solid #0a2647;background:#fff;color:#0a2647;border-radius:7px;padding:5px 10px;font:600 13px Sarabun,sans-serif;text-align:left;text-decoration:none}
  .a7h .b.p{background:#0a2647;color:#fff}.a7h .b:hover{filter:brightness(.93)}
  .a7h .list{display:grid;gap:5px;margin-top:6px}.a7h .list .b{font-weight:400;border-color:#cfd8e0;color:#172434}.a7h .list small{display:block;color:#56657a}
  .a7h select{width:100%;border:1px solid #b9c5d0;border-radius:7px;padding:5px 6px;font:400 13px Sarabun,sans-serif;background:#fff;color:#172434}
  .a7h label.s{display:block;color:#56657a;font-size:13px;margin-bottom:2px}
  .a7h footer{border-top:1px solid #e3e8ed;padding:8px 12px;display:grid;gap:6px;font-size:13px}
  .a7h footer .r{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center}.a7h footer button.l,.a7h footer a{background:none;border:0;padding:2px 0;color:#0b4a86;text-decoration:underline;font:400 13px Sarabun,sans-serif}
  .a7h :focus-visible{outline:3px solid #c9a227;outline-offset:1px}
  .a7h-hot{outline:4px solid #e11d48!important;outline-offset:3px!important;border-radius:6px}
  #appSidebar .a7h-hot{outline-offset:-4px!important}
  .a7h-tip{position:fixed;z-index:1089;background:#082b50;color:#fff;font:600 13px/1.4 Sarabun,sans-serif;padding:6px 10px;border-radius:8px;max-width:280px;pointer-events:none;box-shadow:0 8px 20px rgba(0,0,0,.25)}
  body.dark-mode .a7h{background:#111c2e;color:#e8eef5;border-color:#33445c}body.dark-mode .a7h dt,body.dark-mode .a7h small,body.dark-mode .a7h label.s{color:#a9b8ca}
  body.dark-mode .a7h .do{background:#2d2612;border-color:#6b5a22}body.dark-mode .a7h .do b.t{color:#f3d77a}body.dark-mode .a7h .next{background:#16263c;border-color:#2c4767}
  body.dark-mode .a7h .warn{background:#3a1a1d;border-color:#7a3a40;color:#fbd5d5}body.dark-mode .a7h .ok{color:#86efac}
  body.dark-mode .a7h .b:not(.p),body.dark-mode .a7h select{background:#16263c;color:#e8eef5;border-color:#4a607c}body.dark-mode .a7h .b.p{background:#c9a227;color:#0a2647;border-color:#c9a227}
  body.dark-mode .a7h footer{border-color:#33445c}body.dark-mode .a7h footer button.l,body.dark-mode .a7h footer a{color:#9ccbff}
  @media(max-width:575.98px){.a7h,.a7h.left,.a7h.right{left:8px;right:8px;width:auto;max-width:none;max-height:46vh}}
  @media print{.a7h,.a7h-tip{display:none!important}.a7h-hot{outline:0!important}}`;
  document.head.appendChild(css); document.body.appendChild(box);

  function layout() {
    const s = S(); box.classList.toggle('left', s.side !== 'right'); box.classList.toggle('right', s.side === 'right'); box.classList.toggle('min', !!s.min);
    box.style.bottom = (innerWidth < 992 || s.side === 'right' ? H.bottomGap() : 8) + 'px';
  }
  const btn = (act, text, cls, data) => `<button type="button" class="b ${cls || ''}" data-h="${act}" ${data || ''}>${text}</button>`;
  const stepOpt = x => `<option value="${x.pid}:${x.nid}">${esc(x.n.label)}</option>`;
  const again = () => `<div>${btn('again', 'เลือกทางใหม่')}</div>`;
  function nextHtml(a) {
    if (a.end) return `<div class="next"><b>จบเส้นทาง</b>${a.label ? `<div>${esc(a.label)}</div>` : ''}</div>`;
    if (a.choices) {
      return `<div class="next"><b>เลือกทางต่อไป${a.n.label ? ': ' + esc(a.n.label) : ''}</b><div class="list">${a.choices.map(c => {
        const t = after(a.pid, a.nid, c.index), who = t.n && t.n.type === 'task' ? roleTitle(F.roleForNode(t.n)) : '';
        return btn('choose', `${esc(c.label)}<small>${esc(t.end ? t.label || 'สิ้นสุด' : t.n.label || 'มีทางเลือกต่อ')}${who ? ' · ' + esc(who) : ''}</small>`, '', `data-k="${a.pid}:${a.nid}:${c.index}"`);
      }).join('')}</div></div>`;
    }
    const r = F.roleForNode(a.n), sw = r && r !== F.activeRole();
    return `<div class="next"><b>ขั้นถัดไป</b><div>${esc(a.n.label)}</div><div>${sw ? 'ส่งต่อให้ ' : 'ผู้ทำ: '}<b>${esc(roleTitle(r))}</b></div>
      <div class="btns">${btn('go', sw ? 'สลับบทบาทและไปขั้นถัดไป' : 'ไปขั้นถัดไป', 'p', `data-k="${a.pid}:${a.nid}"`)}</div></div>`;
  }
  function render() {
    const s = S(), f = here(), role = F.activeRole(), x = cur(), help = HELP[f] || null;
    const onPage = x && x.file === f, need = x ? F.roleForNode(x.n) : '', okRole = !need || need === role;
    const peers = ALL.filter(y => y.file === f), mine = ALL.filter(y => F.roleForNode(y.n) === role && y.n.role !== 'any' && !y.n.keep);
    let h = '';
    if (s.flash) { h += `<div class="ok" role="status">${esc(s.flash)}</div>`; set({ flash: '' }); }
    if (!onPage && help && help.do) h += `<div><b>หน้านี้: ${esc(help.title)}</b><div>${esc(help.do)}</div></div>`;
    if (x && (onPage || okRole)) {
      const proc = x.lesson ? F.lessonOf(x.pid).title : `${x.pid[0]} ${(F.procOf('P' + x.pid[0]) || {}).name || ''}`;
      h += `<dl><dt>${onPage ? 'คุณอยู่ที่' : 'ขั้นที่เลือก'}</dt><dd><b>${esc(x.n.label)}</b></dd><dt>${x.lesson ? 'บทเรียน' : 'กระบวนการ'}</dt><dd>${esc(proc)}</dd><dt>บทบาท</dt><dd>${esc(roleTitle(role))}</dd>${x.n.case && x.n.case !== '—' ? `<dt>เรื่องตัวอย่าง</dt><dd>${esc(x.n.case)}</dd>` : ''}</dl>`;
      if (!okRole) h += `<div class="warn"><b>บทบาทไม่ตรงกับขั้นนี้</b><div>ผู้ทำขั้นนี้: ${esc(roleTitle(need))}</div><div class="btns">${btn('go', 'สลับบทบาท', 'p', `data-k="${x.pid}:${x.nid}"`)}</div></div>`;
      else if (onPage) {
        const kase = caseIn(x.n.url), other = kase && caseIn(location.href) && caseIn(location.href) !== kase;
        h += `<div class="do">${esc(x.n.do || '')}<b class="t">ต้องกด: ${esc(x.n.target || '—')}</b>${s.done ? '<div class="ok">กดแล้ว ไปขั้นถัดไปได้</div>' : ''}${s.miss && !s.done ? `<div>ไม่พบปุ่มนี้ตอนนี้ ${x.n.keep ? 'ต้องทำขั้นก่อนหน้าในหน้านี้ก่อน' : other ? 'เพราะเปิดเรื่องอื่นอยู่' : 'กดเปิดเรื่องตัวอย่างใหม่'}</div>` : ''}
          <div class="btns">${btn('spot', 'ชี้ตำแหน่ง', 'p')}${s.miss && !s.done ? btn('reopen', x.n.keep ? 'เริ่มจากขั้นก่อนหน้า' : 'เปิดเรื่องตัวอย่าง') : ''}</div></div>`;
      } else if (!s.done) {
        const w = wayTo(x);
        h += `<div class="do">${w ? `ไปหน้านี้ได้จาก${w.menu ? 'เมนู' : 'รายการ'} <b>"${esc(w.text)}"</b>${w.then ? ` แล้วเปิดเรื่อง ${esc(w.then)}` : ''}` : 'เปิดหน้าของขั้นนี้ได้จากปุ่มด้านล่าง'}
          <div class="btns">${w ? btn('spot', 'ชี้ทางไป', '') : ''}${btn('open', 'ไปหน้านี้เลย', 'p')}</div></div>`;
      }
      const c = s.choiceAt && s.choiceAt.split(':');
      h += nextHtml(c ? { pid: c[0], nid: c[1], n: F.nodeOf(opt, c[0], c[1]), choices: F.choicesOf(opt, c[0], c[1]) } : after(x.pid, x.nid)) + (c ? again() : '');
    }
    if (peers.length > 1) h += `<div><label class="s" for="a7hPeer">ขั้นในหน้านี้ (${peers.length})</label><select id="a7hPeer">${onPage ? '' : '<option value="">เลือกขั้น</option>'}${peers.map(stepOpt).join('')}</select></div>`;
    if (!onPage && mine.length) h += `<div><b>งานของ${esc(roleTitle(role))}</b><div class="list">${mine.map(y => btn('pick', esc(y.n.label), '', `data-k="${y.pid}:${y.nid}"`)).join('')}</div></div>`;
    if (!h) h = '<div>หน้านี้ไม่มีขั้นในผัง เลือกขั้นที่ต้องการด้านล่างได้</div>';
    const groups = [...F.pagesOf(opt), ...(D.lessons || [])].map(p => `<optgroup label="${esc(F.lessonOf(p.id) ? 'บทเรียน: ' + p.title : p.title)}">${ALL.filter(y => y.pid === p.id).map(stepOpt).join('')}</optgroup>`).join('');
    h += `<div><label class="s" for="a7hAll">ไปขั้นอื่น (สลับบทบาทให้เอง)</label><select id="a7hAll"><option value="">เลือกขั้น</option>${groups}</select></div>`;
    box.innerHTML = `<header><i class="fa-solid fa-route" aria-hidden="true"></i><b>${s.min && x ? esc(x.n.label) : 'ตัวช่วยสาธิต'}</b>
      <button type="button" data-h="side" title="ย้ายแผงไปอีกข้าง" aria-label="ย้ายแผงไปอีกข้าง"><i class="fa-solid fa-left-right"></i></button>
      <button type="button" data-h="min" title="${s.min ? 'ขยาย' : 'ย่อ'}" aria-label="${s.min ? 'ขยาย' : 'ย่อ'}" aria-expanded="${!s.min}"><i class="fa-solid ${s.min ? 'fa-chevron-up' : 'fa-chevron-down'}"></i></button>
      <button type="button" data-h="off" title="ปิดตัวช่วย" aria-label="ปิดตัวช่วย"><i class="fa-solid fa-xmark"></i></button></header>
      <div class="a7h-b">${h}</div>
      <footer><label class="r"><input type="checkbox" id="a7hLive" ${s.live ? '' : 'checked'}> <span>${s.live ? '<b style="color:#b91c1c">กำลังบันทึกจริง</b>' : 'ไม่บันทึกจริง เปลี่ยนหน้าแล้วข้อมูลกลับเหมือนเดิม'}</span></label>
      <div class="r">${(s.back || []).length ? '<button type="button" class="l" data-h="back">ขั้นก่อนหน้า</button>' : ''}<a href="flow-guide.html">เปิดคู่มือเต็ม</a><button type="button" class="l" data-h="hide">ซ่อนปุ่มตัวช่วย</button></div></footer>`;
    const peer = box.querySelector('#a7hPeer'); if (peer && onPage) peer.value = `${x.pid}:${x.nid}`;
    layout();
  }

  box.addEventListener('click', e => {
    const b = e.target.closest('[data-h]'); if (!b) return;
    const k = (b.dataset.k || '').split(':'), x = cur(), s = S();
    switch (b.dataset.h) {
      case 'spot': set({ miss: false }); spot(); break;
      case 'go': go(k[0], k[1]); break;
      case 'pick': set({ pos: { pid: k[0], nid: k[1] }, done: false, choiceAt: null, miss: false }); render(); spot(true); box.querySelector('.a7h-b').scrollTop = 0; break;
      case 'open': go(x.pid, x.nid); break;
      case 'reopen': {
        let t = x;
        if (x.n.keep) { const pg = F.pageOf(opt, x.pid); let id = x.nid, g = 0; while (g++ < 12) { const e2 = pg.edges.find(q => q.to === id); if (!e2) break; id = e2.from; const y = at(x.pid, id); if (y) { t = y; if (!y.n.keep) break; } } }
        go(t.pid, t.nid); break;
      }
      case 'choose': {
        const a = after(k[0], k[1], Number(k[2]));
        if (!a.end && !a.choices) go(a.pid, a.nid);
        else if (a.choices) { set({ choiceAt: a.pid + ':' + a.nid }); render(); }
        else { const n = box.querySelector('.next'); if (n) n.outerHTML = nextHtml(a) + again(); }
        break;
      }
      case 'again': set({ choiceAt: null }); render(); break;
      case 'back': { const p = (s.back || []).slice(-1)[0]; if (p) { const [pid, nid] = p.split(':'); go(pid, nid, { back: true }); } break; }
      case 'side': set({ side: s.side === 'right' ? 'left' : 'right' }); layout(); break;
      case 'min': set({ min: !s.min }); render(); break;
      case 'off': clear(); H.close(); break;
      case 'hide': clear(); H.hide(); break;
    }
  });
  box.addEventListener('change', e => {
    if (e.target.id === 'a7hLive') { H.setLive(!e.target.checked).then(ok => { if (!ok) render(); }); return; }
    if (!e.target.value) return;
    const [pid, nid] = e.target.value.split(':');
    if (e.target.id === 'a7hPeer') { set({ pos: { pid, nid }, done: false, choiceAt: null, miss: false }); render(); spotSoon(); } else go(pid, nid);
  });
  /* กดปุ่มที่ชี้แล้ว = ทำขั้นนี้แล้ว (จำไว้ข้ามหน้า) */
  document.addEventListener('click', e => {
    if (box.contains(e.target)) return;
    const x = cur(); if (!x || x.file !== here() || S().done) { if (hot && hot.contains(e.target)) clear(); return; }
    const t = F.findTarget(document, x.n);
    if (t && t.contains(e.target)) { set({ done: true, miss: false }); clear(); render();
      /* ขั้นถัดไปอยู่ในหน้าจอเดิม: เลื่อนไปให้เอง */
      const a = after(x.pid, x.nid); if (!a.end && !a.choices && a.n.keep && sameUrl(a.n.url)) setTimeout(() => { if (cur() === x && S().done) { go(a.pid, a.nid); spotSoon(); } }, 600);
    }
  }, true);
  addEventListener('scroll', place, true); addEventListener('resize', () => { layout(); place(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && hot) clear(); });

  function open() {
    const pend = S().spot; set({ miss: false, spot: false });
    follow(); render(); box.hidden = false; box.style.display = '';
    const x = cur(); if (x && x.file === here() && (pend || !S().done)) spotSoon();
  }
  function close() { clear(); box.style.display = 'none'; }
  root.A7HelperUI = { open, close, cur, targetHere, all: ALL, layout };
  open();
})(window);
