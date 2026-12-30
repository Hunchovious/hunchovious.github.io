/* Renders the page from PROJECTS in data.js. You shouldn't need to edit this. */
{
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const list = (typeof PROJECTS !== 'undefined' ? PROJECTS : []).filter(p => !p.hidden);
  const byId = Object.fromEntries(list.map(p => [p.id, p]));
  const cards = list.filter(p => !p.group).sort((x, y) => (y.featured ? 1 : 0) - (x.featured ? 1 : 0));
  const groupInfo = typeof GROUPS !== 'undefined' ? GROUPS : {};
  const isOn = s => s === 'Live' || s === 'In use';
  const initials = t => t.split(/\s+/).filter(w => /^[A-Za-z]/.test(w)).slice(0, 2).map(w => w[0].toUpperCase()).join('');

  /* ---- Filter chips ---- */
  const cats = ['All', ...new Set(cards.map(p => p.category))];
  let cat = 'All';
  try { const s = localStorage.getItem('pf-cat'); if (cats.includes(s)) cat = s; } catch (e) {}
  const chips = $('#chips');
  function drawChips() {
    if (cards.length < 4 || cats.length < 3) { chips.hidden = true; cat = 'All'; return; }
    chips.innerHTML = cats.map(c => {
      const n = c === 'All' ? cards.length : cards.filter(p => p.category === c).length;
      return `<button type="button" data-c="${esc(c)}" aria-pressed="${c === cat}">${esc(c)} ${n}</button>`;
    }).join('');
  }
  chips.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    cat = b.dataset.c;
    try { localStorage.setItem('pf-cat', cat); } catch (err) {}
    drawChips(); drawGrid();
  });

  /* ---- Project cards ---- */
  const grid = $('#grid');
  function drawGrid() {
    const shown = cards.filter(p => cat === 'All' || p.category === cat);
    grid.innerHTML = shown.length ? shown.map(p => {
      const img = p.demo?.images?.[0];
      return `<button type="button" class="card" data-id="${esc(p.id)}">
        <div class="thumb">${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : esc(initials(p.title))}</div>
        <div class="cbody">
          <div class="meta"><span class="status${isOn(p.status) ? ' on' : ''}">${esc(p.status)}</span><span>${esc(p.category)}</span><span>${esc(p.year)}</span></div>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.summary)}</p>
          <div class="tags">${(p.stack || []).map(s => `<span>${esc(s)}</span>`).join('')}</div>
        </div>
      </button>`;
    }).join('') : `<p class="empty">No projects in this category yet.</p>`;
  }
  grid.addEventListener('click', e => { const c = e.target.closest('.card'); if (c) open(c.dataset.id); });

  /* ---- Grouped lists (e.g. Medline) ---- */
  const groupsEl = $('#groups');
  function drawGroups() {
    const names = [...new Set(list.filter(p => p.group).map(p => p.group))];
    if (!names.length) { groupsEl.hidden = true; return; }
    groupsEl.innerHTML = names.map(g => {
      const info = groupInfo[g] || {};
      const items = list.filter(p => p.group === g);
      return `<div class="group"><div class="ghead"><h2>${info.kicker ? `<span class="kicker">${esc(info.kicker)}</span>` : ''}${esc(info.title || g)}</h2>${info.note ? `<p>${esc(info.note)}</p>` : ''}</div>
        <ul class="glist">${items.map(p => `<li><button type="button" class="grow" data-id="${esc(p.id)}">
          <span class="gtitle">${esc(p.title)}</span>
          <span class="gsum">${esc(p.summary)}</span>
          ${p.outcome ? `<span class="gout">${esc(p.outcome)}</span>` : ''}
          <span class="meta"><span class="status${isOn(p.status) ? ' on' : ''}">${esc(p.status)}</span>${(p.stack || []).map(t => `<span>${esc(t)}</span>`).join('<span aria-hidden="true">·</span>')}</span>
        </button></li>`).join('')}</ul></div>`;
    }).join('');
  }
  groupsEl.addEventListener('click', e => { const r = e.target.closest('.grow'); if (r) open(r.dataset.id); });

  /* ---- Detail panel ---- */
  const dlg = $('#detail'), body = $('#dbody');
  const demoTitle = { live: 'Live demo', video: 'Video walkthrough', screenshots: 'Screenshots', sample: 'Sample output', code: 'Code', none: 'Demo' };
  const demoBtn = { live: 'Open live demo', video: 'Watch the video', screenshots: 'View full size', sample: 'Open sample', code: 'View code' };
  function demoHTML(d) {
    if (!d) return '';
    const local = d.url && /\.(mp4|webm)$/i.test(d.url) && !/^https?:/i.test(d.url);
    const shots = (d.images || []).map(src => `<img src="${esc(src)}" alt="" loading="lazy">`).join('');
    return `<div class="demo"><h4>${esc(demoTitle[d.type] || 'Demo')}</h4>
      ${d.type === 'video' && local ? `<video src="${esc(d.url)}" controls preload="metadata"></video>` : ''}
      ${shots ? `<div class="shots">${shots}</div>` : ''}
      ${d.caption ? `<p>${esc(d.caption)}</p>` : ''}
      ${d.url && !(d.type === 'video' && local) ? `<a class="btn" href="${esc(d.url)}" target="_blank" rel="noopener">${esc(demoBtn[d.type] || 'Open')}</a>` : ''}
    </div>`;
  }
  function open(id, push = true) {
    const p = byId[id]; if (!p) return;
    const sec = (h, t) => t ? `<div><h4>${h}</h4><p>${esc(t)}</p></div>` : '';
    body.innerHTML = `<div class="dtop"><div><div class="meta"><span class="status${isOn(p.status) ? ' on' : ''}">${esc(p.status)}</span><span>${esc(p.category)}</span><span>${esc(p.year)}</span></div>
        <h3 id="d-title">${esc(p.title)}</h3></div>
        <button type="button" class="x" aria-label="Close">×</button></div>
      <p class="dsum">${esc(p.summary)}</p>
      ${p.demo?.images?.length ? demoHTML(p.demo) : ''}
      <div class="dgrid">${sec('The problem', p.problem)}${sec('What I built', p.approach)}${sec('Outcome', p.outcome)}${sec('How AI was used', p.ai)}</div>
      <div class="tags" style="margin-bottom:22px">${(p.stack || []).map(s => `<span>${esc(s)}</span>`).join('')}</div>
      ${p.demo?.images?.length ? '' : demoHTML(p.demo)}
      ${(p.links || []).filter(l => l.url).length ? `<p class="links" style="margin-top:16px">${p.links.filter(l => l.url).map(l => `<a class="btn ghost" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('')}</p>` : ''}`;
    if (!dlg.open) dlg.showModal();
    body.querySelector('.x').focus();
    if (push && location.hash !== '#' + id) location.hash = id;
  }
  function close() { if (dlg.open) dlg.close(); }
  body.addEventListener('click', e => { if (e.target.closest('.x')) close(); });
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
  dlg.addEventListener('close', () => { if (byId[location.hash.slice(1)]) history.replaceState(null, '', location.pathname + location.search); });
  const fromHash = () => { const id = location.hash.slice(1); if (byId[id]) open(id, false); else close(); };
  addEventListener('hashchange', fromHash);

  $('#yr').textContent = new Date().getFullYear();
  drawGroups(); drawChips(); drawGrid(); fromHash();
}
