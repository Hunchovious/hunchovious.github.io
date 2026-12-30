/* Draws the clickable Chicago skyline from data.js, painted like a hand-colored 1890s lithograph:
   skyscrapers = projects, the warehouse = grouped work (Medline), the train cars = LINKS.
   Clicking a building or dock sets the URL hash, which app.js opens as a detail panel.
   You shouldn't need to edit this. */
{
  const host = document.getElementById('scene');
  const draw = () => {
    const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const H = 560, G = 470, TOP = -110, VH = H - TOP;
    const cw = host.parentElement.clientWidth || 1280;
    const hpx = Math.min(620, Math.max(460, cw * 0.42));
    const W = cw < 1100 ? 1600 : Math.max(1600, Math.round(cw * VH / hpx));
    const OX = (W - 1600) / 2, T = str => `<g transform="translate(${OX},0)">${str}</g>`;
    const INK = '#4a3828', PAPER = '#fbf5e6';
    const live = PROJECTS.filter(p => !p.hidden);
    const towers = live.filter(p => !p.group).sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)).slice(0, 5);
    const docks = live.filter(p => p.group).slice(0, 4);
    const links = (typeof LINKS !== 'undefined' ? LINKS : []).slice(0, 4);
    const groupName = docks[0]?.group || '';
    const isOn = s => s === 'Live' || s === 'In use';
    const name = p => p.short || p.title;
    let seed = 11;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const pick = a => a[Math.floor(rnd() * a.length)];
    const tw = (t, size) => t.length * size * 0.56;
    const washes = ['#a9583f', '#c49a5a', '#d6c4a0', '#8b979e', '#b98a62', '#9c6b4e'];

    /* Paper, sky, sun and clouds */
    let sky = `<rect x="0" y="${TOP}" width="${W}" height="${G - TOP}" fill="url(#sky)"/>
      <circle cx="${OX + 1330}" cy="250" r="260" fill="url(#sun)"/>`;
    const clouds = [[180, 20, 1.2], [520, -40, 1], [900, 30, 1.4], [1250, -30, 1], [1480, 90, .8], [700, 140, .7]].map(([x, y, k]) => [x + OX, y, k]);
    if (OX > 60) clouds.push([OX * .4, 60, .9], [W - OX * .5, -10, 1]);
    sky += `<g filter="url(#soft)">${clouds.map(([x, y, s]) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="120" ry="26" fill="${PAPER}" opacity=".85"/><ellipse cx="-50" cy="-14" rx="60" ry="24" fill="${PAPER}" opacity=".8"/><ellipse cx="40" cy="-18" rx="70" ry="28" fill="${PAPER}" opacity=".8"/><ellipse cx="0" cy="12" rx="110" ry="10" fill="#d9c7a4" opacity=".5"/></g>`).join('')}</g>`;

    /* Far and middle rows, washed out by distance */
    let far = '', mid = '';
    for (let x = 0; x < W;) { const w = 34 + rnd() * 46, h = 80 + rnd() * 130; far += `<rect x="${x.toFixed(0)}" y="${(G - h).toFixed(0)}" width="${(w + 1).toFixed(0)}" height="${h.toFixed(0)}"/>`; x += w; }
    for (let x = 0; x < W;) { const w = 28 + rnd() * 42, h = 50 + rnd() * 110; mid += `<rect x="${x.toFixed(0)}" y="${(G - h).toFixed(0)}" width="${(w + 1).toFixed(0)}" height="${h.toFixed(0)}"/>`; x += w + rnd() * 10; }

    /* A plain building with ink outline, hatch shading and windows */
    const block = (x, w, h, fill) => {
      let s = `<rect x="${x}" y="${G - h}" width="${w}" height="${h}" fill="${fill}"/><rect x="${x + w * .62}" y="${G - h}" width="${w * .38}" height="${h}" fill="url(#hatch)"/>`;
      for (let y = G - h + 12; y < G - 10; y += 15) for (let wx = x + 7; wx < x + w - 8; wx += 11) s += `<rect x="${wx}" y="${y}" width="5" height="8" fill="${rnd() < .12 ? '#f3d27a' : 'none'}" stroke="${INK}" stroke-width=".6" opacity=".7"/>`;
      return s + `<rect x="${x}" y="${G - h}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="1.4"/>`;
    };
    const filler = [[0, 70, 130], [70, 48, 175], [118, 62, 100], [180, 40, 150], [220, 66, 115], [286, 50, 160], [336, 44, 120]];
    let fill = filler.map(([x, w, h]) => block(x, w, h, pick(washes))).join('');
    let side = '';
    for (let x = OX - 10; x > -60;) { const w = 40 + rnd() * 30, h = 90 + rnd() * 90; x -= w; side += block(Math.round(x), Math.round(w), Math.round(h), pick(washes)); }
    for (let x = OX + 1590; x < W;) { const w = 40 + rnd() * 30, h = 90 + rnd() * 90; side += block(Math.round(x), Math.round(w), Math.round(h), pick(washes)); x += w; }

    /* Landmarks: each returns [outline path d, extra svg, tipY, halfWidth] around cx */
    const shapes = [
      cx => [`M${cx - 60},${G} V${G - 190} H${cx - 40} V${G - 228} H${cx - 20} V${G - 258} H${cx + 20} V${G - 228} H${cx + 40} V${G - 190} H${cx + 60} V${G} Z`, `<rect x="${cx - 14}" y="${G - 302}" width="3" height="44"/><rect x="${cx + 11}" y="${G - 302}" width="3" height="44"/>`, G - 302, 60, '#7d8a94'],
      cx => [`M${cx - 52},${G} L${cx - 34},${G - 236} H${cx + 34} L${cx + 52},${G} Z`, `<rect x="${cx - 13}" y="${G - 282}" width="3" height="46"/><rect x="${cx + 10}" y="${G - 282}" width="3" height="46"/>${[0, 1, 2, 3].map(i => { const y1 = G - i * 59, y2 = G - (i + 1) * 59, k = 18 / 236, a1 = 52 - i * 59 * k, a2 = 52 - (i + 1) * 59 * k; return `<path d="M${cx - a1},${y1} L${cx + a2},${y2} M${cx + a1},${y1} L${cx - a2},${y2}" fill="none" stroke="${INK}" stroke-width="1.6"/>`; }).join('')}`, G - 282, 52, '#5e4b3c'],
      cx => [`M${cx - 34},${G} V${G - 200} h8 V${G - 236} h10 V${G - 260} h32 V${G - 236} h10 V${G - 200} h8 V${G} Z`, `<rect x="${cx - 2}" y="${G - 308}" width="4" height="48"/>`, G - 308, 34, '#b8935a'],
      cx => [`M${cx - 34},${G} V${G - 250} H${cx + 34} V${G} Z`, '', G - 250, 34, '#cdbb98'],
      cx => [`M${cx - 50},${G} V${G - 190} q22,-14 44,0 V${G} Z M${cx + 6},${G} V${G - 190} q22,-14 44,0 V${G} Z`, '', G - 200, 50, '#a9744f']
    ];

    const x0 = 560, x1 = 1090, K = 1.28;
    const xs = towers.map((_, i) => towers.length === 1 ? (x0 + x1) / 2 : x0 + (x1 - x0) * i / (towers.length - 1));
    const tips = [];
    let tower = '', labels = '', clips = '';
    towers.forEach((p, i) => {
      const cx = xs[i], [d, extra, rawTip, half0, color] = shapes[i % shapes.length](cx);
      const tipY = G - (G - rawTip) * K, half = half0 * K;
      tips.push([cx, tipY]);
      clips += `<clipPath id="tc${i}"><path d="${d}" transform="translate(${cx},${G}) scale(${K}) translate(${-cx},${-G})"/></clipPath>`;
      let win = '';
      for (let y = tipY + 60; y < G - 12; y += 16) for (let x = cx - half + 8; x < cx + half - 8; x += 12) win += `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="5" height="8" fill="${rnd() < .14 ? '#f3d27a' : 'none'}" stroke="${INK}" stroke-width=".6" opacity=".75"/>`;
      const sc = `transform="translate(${cx},${G}) scale(${K}) translate(${-cx},${-G})"`;
      tower += `<a href="#${esc(p.id)}" class="bldg" aria-label="${esc(p.title)}: open project">
        <path class="face" d="${d}" ${sc} fill="${color}"/>
        <g clip-path="url(#tc${i})"><rect x="${cx + half * .2}" y="${tipY}" width="${half}" height="${G - tipY}" fill="url(#hatch)"/>${win}</g>
        <g ${sc} fill="${INK}">${extra}</g>
        <path d="${d}" ${sc} fill="none" stroke="${INK}" stroke-width="1.3"/></a>`;
      const label = name(p), st = p.status || '';
      const lw = Math.max(tw(label, 19), tw(st, 14)) + 34, ly = tipY - 96 - (i % 2) * 26;
      labels += `<g class="sign" aria-hidden="true">
        <line x1="${cx}" y1="${ly + 52}" x2="${cx}" y2="${tipY - 4}" stroke="${INK}" stroke-width="1.2" stroke-dasharray="2 4"/>
        <rect x="${cx - lw / 2}" y="${ly}" width="${lw}" height="52" rx="4"/>
        <rect x="${cx - lw / 2 + 4}" y="${ly + 4}" width="${lw - 8}" height="44" rx="2" fill="none" stroke="${INK}" stroke-width=".8" opacity=".6"/>
        <circle cx="${cx - lw / 2 + 16}" cy="${ly + 38}" r="4" fill="${isOn(st) ? '#4f8a3c' : '#a8987f'}"/>
        <text x="${cx - lw / 2 + 14}" y="${ly + 24}" class="lt">${esc(label)}</text>
        <text x="${cx - lw / 2 + 26}" y="${ly + 43}" class="ls">${esc(st)}</text></g>`;
    });
    for (let i = 0; i < xs.length - 1; i++) fill += block((xs[i] + xs[i + 1]) / 2 - 26, 52, 150, pick(washes));
    fill += block(x1 + 72, 46, 170, pick(washes));

    /* Warehouse: brick, sawtooth roof, painted sign, loading docks */
    const wx = 1220, ww = 366, wy = G - 196;
    let wh = '', whTop = '';
    if (docks.length) {
      const teeth = 7, ts = ww / teeth;
      let roof = `M${wx},${wy}`;
      for (let t = 0; t < teeth; t++) roof += ` L${wx + t * ts},${wy - 24} L${wx + (t + 1) * ts},${wy}`;
      let bricks = '';
      for (let y = wy + 8; y < G; y += 9) bricks += `<line x1="${wx}" x2="${wx + ww}" y1="${y}" y2="${y}"/>`;
      wh += `<path d="${roof} Z" fill="#7a4a36" stroke="${INK}" stroke-width="1.3"/><rect x="${wx}" y="${wy}" width="${ww}" height="${G - wy}" fill="#a9583f"/>
        <g stroke="#7a3f2b" stroke-width=".8" opacity=".55">${bricks}</g>
        <rect x="${wx + ww * .7}" y="${wy}" width="${ww * .3}" height="${G - wy}" fill="url(#hatch)"/>
        <rect x="${wx}" y="${wy}" width="${ww}" height="${G - wy}" fill="none" stroke="${INK}" stroke-width="1.4"/>`;
      whTop += `<rect x="${wx + 20}" y="${wy + 12}" width="${ww - 40}" height="36" rx="3" fill="#2f5d50" stroke="${INK}" stroke-width="1.3"/>
        <text x="${wx + ww / 2}" y="${wy + 36}" class="wsign" text-anchor="middle">${esc(groupName.toUpperCase())} · WORK TOOLS</text>`;
      const dw = ww / docks.length;
      docks.forEach((p, i) => {
        const dx = wx + i * dw + dw / 2, doorW = Math.min(78, dw - 18);
        const slats = [0, 1, 2, 3, 4, 5].map(k => `<line x1="${dx - doorW / 2}" x2="${dx + doorW / 2}" y1="${G - 62 + k * 10}" y2="${G - 62 + k * 10}"/>`).join('');
        whTop += `<a href="#${esc(p.id)}" class="dock" aria-label="${esc(p.title)}: open">
          <rect class="plate" x="${dx - dw / 2 + 5}" y="${wy + 62}" width="${dw - 10}" height="32" rx="3"/>
          <text x="${dx}" y="${wy + 83}" class="dl" text-anchor="middle">${esc(name(p))}</text>
          <rect class="door" x="${dx - doorW / 2}" y="${G - 72}" width="${doorW}" height="72" stroke="${INK}" stroke-width="1.3"/>
          <g stroke="${INK}" stroke-width=".8" opacity=".6">${slats}</g></a>`;
      });
    }

    /* Elevated train */
    const deckY = 420, trackEnd = 1000, stnX = 30;
    let pillars = '';
    for (let x = 30; x < trackEnd; x += 90) pillars += `<rect x="${x}" y="${deckY + 10}" width="7" height="${G - deckY - 10}"/><path d="M${x - 14},${deckY + 10} L${x + 3.5},${deckY + 30} L${x + 21},${deckY + 10}" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
    let ext = '';
    for (let x = OX - 60; x > -20; x -= 90) ext += `<rect x="${x}" y="${deckY + 10}" width="7" height="${G - deckY - 10}"/><path d="M${x - 14},${deckY + 10} L${x + 3.5},${deckY + 30} L${x + 21},${deckY + 10}" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
    const carW = 150, carGap = 10, trainX = stnX + 170;
    let cars = '';
    links.forEach((l, i) => {
      const x = trainX + i * (carW + carGap), web = !/^mailto:/.test(l.url);
      cars += `<a href="${esc(l.url)}" class="car"${web ? ' target="_blank" rel="noopener"' : ''} aria-label="${esc(l.label)}">
        <rect class="body" x="${x}" y="${deckY - 46}" width="${carW}" height="44" rx="${i === 0 ? 14 : 5}"/>
        <rect x="${x + 4}" y="${deckY - 12}" width="${carW - 8}" height="4" fill="#c9a24a"/>
        <text x="${x + carW / 2}" y="${deckY - 20}" class="ct" text-anchor="middle">${esc(l.label)}</text>
        <circle cx="${x + 26}" cy="${deckY}" r="5" fill="${INK}"/><circle cx="${x + carW - 26}" cy="${deckY}" r="5" fill="${INK}"/></a>`;
    });
    const train = links.length ? `<g aria-hidden="true" fill="${INK}"><rect x="${stnX}" y="${deckY - 64}" width="150" height="9"/><rect x="${stnX + 10}" y="${deckY - 55}" width="6" height="53"/><rect x="${stnX + 134}" y="${deckY - 55}" width="6" height="53"/>
      <rect x="${stnX + 20}" y="${deckY - 104}" width="110" height="34" rx="3" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/><text x="${stnX + 75}" y="${deckY - 81}" class="ss" text-anchor="middle">Contact</text></g>
      ${cars}<circle cx="${trainX + 10}" cy="${deckY - 30}" r="4" fill="#f3d27a"/>` : '';

    /* Lake with sailboats and a steamer */
    const boat = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="1.2"><path d="M-24,0 H24 L16,9 H-16 Z" fill="#5e4b3c"/><path d="M0,-2 V-52 L22,-4 Z" fill="${PAPER}"/><path d="M-3,-4 V-40 L-20,-4 Z" fill="#efe2c4"/></g>`;
    const lakeY = G + 20;
    const lake = `<rect x="0" y="${lakeY}" width="${W}" height="${H - lakeY}" fill="url(#lake)"/>
      <g stroke="${PAPER}" stroke-width="1.2" opacity=".45">${[0, 1, 2, 3].map(k => `<line x1="0" x2="${W}" y1="${lakeY + 10 + k * 11}" y2="${lakeY + 10 + k * 11}" stroke-dasharray="${26 + k * 8} ${18 + k * 6}"/>`).join('')}</g>
      <g transform="translate(${OX},0)">${boat(1080, lakeY + 26, .8)}${boat(1450, lakeY + 34, 1)}${boat(240, lakeY + 30, .7)}
      <g transform="translate(700,${lakeY + 50})" stroke="${INK}" stroke-width="1.2"><path d="M-46,0 H52 L42,12 H-40 Z" fill="#2f2a26"/><rect x="-24" y="-12" width="44" height="12" fill="${PAPER}"/><rect x="2" y="-30" width="9" height="18" fill="#a9583f"/></g>
      <g filter="url(#soft)" fill="#cfc4b0" opacity=".7"><ellipse cx="700" cy="${lakeY + 12}" rx="10" ry="6"/><ellipse cx="682" cy="${lakeY + 6}" rx="14" ry="7"/><ellipse cx="656" cy="${lakeY + 4}" rx="18" ry="7"/></g></g>`;

    /* AI network, drawn like a faint star chart */
    const skyPts = [[90, 60], [300, -20], [780, -60], [1200, 10], [1420, 120], [1540, 20], [180, 170]];
    const nodes = tips.concat(skyPts);
    const edges = new Set();
    nodes.forEach(([ax, ay], i) => nodes.map(([bx, by], j) => [Math.hypot(ax - bx, ay - by), j]).filter(([, j]) => j !== i).sort((a, b) => a[0] - b[0]).slice(0, 2).forEach(([, j]) => edges.add([Math.min(i, j), Math.max(i, j)].join())));
    const net = [...edges].map(k => { const [a, b] = k.split(',').map(Number); return `<line x1="${nodes[a][0]}" y1="${nodes[a][1]}" x2="${nodes[b][0]}" y2="${nodes[b][1]}"/>`; }).join('');
    const dots = nodes.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2"/>`).join('');

    host.innerHTML = `<svg viewBox="0 ${TOP} ${W} ${H - TOP}" role="group" aria-label="Painted Chicago skyline: buildings are projects, the warehouse is work tools, the train cars are contact links">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfdde0"/><stop offset=".55" stop-color="#ecdfc3"/><stop offset="1" stop-color="#f3d9a6"/></linearGradient>
        <radialGradient id="sun"><stop offset="0" stop-color="#f6c77a" stop-opacity=".75"/><stop offset="1" stop-color="#f6c77a" stop-opacity="0"/></radialGradient>
        <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fa7a3"/><stop offset="1" stop-color="#4f7c80"/></linearGradient>
        <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="6" stroke="${INK}" stroke-width="1" opacity=".35"/></pattern>
        <filter id="soft"><feGaussianBlur stdDeviation="5"/></filter>
        <filter id="hand" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="2.5"/></filter>
        ${clips}
      </defs>
      ${sky}
      ${T(`<g stroke="${INK}" stroke-width="1" opacity=".28">${net}</g><g fill="${INK}" opacity=".45">${dots}</g>`)}
      <g fill="#c7c9bc" opacity=".7" stroke="#9aa39b" stroke-width=".6">${far}</g>
      <g fill="#b3ab94" opacity=".8" stroke="#8a7d66" stroke-width=".8">${mid}</g>
      <g filter="url(#hand)">${side}${T(fill + tower + wh)}</g>
      ${T(whTop)}
      <rect x="0" y="${G}" width="${W}" height="20" fill="#8c7a63" stroke="${INK}" stroke-width="1.2"/>
      <g fill="${INK}">${ext}<rect x="0" y="${deckY}" width="${OX}" height="10"/></g>
      ${T(`<g fill="${INK}">${pillars}<rect x="0" y="${deckY}" width="${trackEnd}" height="10"/></g>${train}`)}
      ${lake}
      ${T(labels)}
    </svg>`;

    const wrap = host.parentElement;
    if (wrap && wrap.scrollWidth > wrap.clientWidth) wrap.scrollLeft = (wrap.scrollWidth - wrap.clientWidth) * 0.4;
  };
  if (host && typeof PROJECTS !== 'undefined') {
    let lastW = 0;
    const sceneObs = new ResizeObserver(() => { const w = host.parentElement.clientWidth; if (Math.abs(w - lastW) > 40) { lastW = w; draw(); } });
    sceneObs.observe(host.parentElement);
  }
}
