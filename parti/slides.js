  /* ---------------- shared small pieces ---------------- */
  const G = v => `<b style="color:var(--se);font-weight:600">${v}</b>`;
  const C = v => `<b style="color:var(--copper);font-weight:600">${v}</b>`;
  const owner = w => `<span class="chip ${w === 'Company' ? 'gs' : 'n'}" style="font-size:13px;padding:5px 9px;margin-left:10px;vertical-align:1px">${w}</span>`;
  const pc = (c, k = 'gs') => `<span class="chip ${k}" data-k="${c}" style="font-size:14px;padding:5px 10px">${c}</span>`;
  /* point at an item: what belongs with it (data-g shares a key with its data-k) stays lit, the rest steps back */
  const lk = (e, g, k = g) => { e.dataset.g = g; e.dataset.k = k; return e; };
  const link = p => {
    p.addEventListener('mouseover', e => { const s = e.target.closest('[data-k]'); if (!s || !p.contains(s)) return; const ks = s.dataset.k.split(' ');
      p.classList.add('lk'); $$('[data-g]', p).forEach(x => x.classList.toggle('on', x.dataset.g.split(' ').some(g => ks.includes(g)))); });
    p.addEventListener('mouseout', e => { const s = e.target.closest('[data-k]'); if (!s || (e.relatedTarget && s.contains(e.relatedTarget))) return; p.classList.remove('lk'); }); };
  /* numbers count up when they appear: the format keeps the sign and unit, only the digits move */
  const cnt = e => { const m = e.textContent.match(/\d+(\.\d+)?/); e.dataset.to = m[0]; e.dataset.dec = m[1] ? m[1].length - 1 : 0; e.dataset.fmt = e.textContent.replace(m[0], '{}'); return e; };

  /* ---------------- slide 3: an industry that creates value, and the best return in it ---------------- */
  { const p = pans[2], Z = 470, U = 18, X = v => Z + v * U;
    const IND = [['Software', 20.0], ['Machinery', 16.7], ['Engineering', 16.6], ['Building materials', 12.4], ['Electrical equipment', 6.6, 'se'],
      ['Total market', 2.0, 'ref'], ['Utility', 1.6], ['Power', -1.0], ['Green & renewable energy', -2.6]];
    [0, 5, 10, 15, 20].forEach(v => { el('gl fd', `left:${X(v)}px;top:526px;height:380px;${v === 0 ? 'background:rgba(255,255,255,.35)' : ''}`, '', p, 600);
      el('t ax fd', `left:${X(v)}px;top:918px;transform:translateX(-50%)`, v ? '+' + v : '0', p, 600); });
    el('t ax fd', `left:${Z - 14}px;top:950px;transform:translateX(-100%)`, '← destroys value', p, 700);
    el('t ax fd', `left:${Z + 14}px;top:950px`, 'creates value →', p, 700);
    IND.forEach(([n, v, k], i) => { const y = 548 + i * 42, neg = v < 0, hot = k === 'se';
      el('t a', `left:110px;width:${Z - 70 - 110}px;text-align:right;top:${y - 11}px;font:${hot ? 600 : 400} 20px/1 var(--f);color:${hot ? 'var(--se)' : k === 'ref' ? 'var(--white)' : 'var(--mid)'}`, n.replace('&', '&amp;'), p, 650 + i * 50);
      el('ib gx' + (neg ? ' neg' : '') + (hot ? ' se' : k === 'ref' ? ' ref' : ''), `left:${neg ? X(v) : Z}px;top:${y}px;width:${Math.abs(v) * U}px`, '', p, 1000 + i * 100);
      el('t vl fd', `top:${y - 10}px;left:${(neg ? Z : X(v)) + 12}px;${neg ? 'color:var(--copper)' : ''};${hot ? 'color:var(--se);font-weight:600' : ''}`,
        (v > 0 ? '+' : '−') + Math.abs(v).toFixed(1), p, 1600 + i * 100); });

    /* right: ROIC = margin × turnover, three peers */
    const R0 = 1214, RU = 26;
    el('t ax fd', 'left:1008px;top:532px', 'margin × capital turnover', p, 700);
    el('t ax fd', `left:${R0}px;top:532px`, 'return on invested capital', p, 700);
    [['Schneider', 12.8, 1.28, 16.4, 1], ['Rockwell', 10.5, 1.30, 13.7, 0], ['Legrand', 14.1, 0.82, 11.6, 0]].forEach(([n, m, t, r, hot], i) => { const y = 600 + i * 64, tt = 900 + i * 260;
      el('t a', `left:1008px;top:${y - 22}px;font:${hot ? 600 : 500} 22px/1 var(--f);color:${hot ? 'var(--se)' : 'var(--white)'}`, n + `<span style="display:block;margin-top:6px;font:400 16px/1 var(--f);color:var(--grey)">${m.toFixed(1)}% × ${t.toFixed(2)}×</span>`, p, tt);
      el('ib gx' + (hot ? ' se' : ''), `left:${R0}px;top:${y}px;width:${r * RU}px;height:24px;margin-top:-12px`, '', p, tt + 150);
      el('t fd', `left:${R0 + r * RU + 14}px;top:${y - 16}px;font:600 ${hot ? 34 : 26}px/1 var(--f);letter-spacing:-.03em;color:${hot ? 'var(--se)' : 'var(--mid)'}`, r.toFixed(1) + '%', p, tt + 600); });
    el('hr fd', 'left:1008px;width:788px;top:770px', '', p, 1900);
    [['Connected systems', 'One platform: EcoStruxure links hardware and software'], ['Switching costs', 'Replacing one piece means re-engineering the rest'], ['Repeat sales', 'The installed base keeps buying upgrades and services']]
      .forEach(([h, d], i) => { const x = 1008 + i * 263, t = 2100 + i * 280;
        el('chev fd' + (i === 2 ? ' on' : ''), `left:${x}px;top:796px;width:262px;font-size:15px;letter-spacing:.08em;padding-left:26px`, h, p, t);
        el('t a', `left:${x + 4}px;top:866px;width:236px;white-space:normal;font:400 18px/1.36 var(--f);color:var(--mid)`, d, p, t + 120); }); }

  /* ---------------- slide 4: field of play + vision, mission, level of ambition ---------------- */
  { const p = pans[3], X0 = 350, CW = 278, Y0 = 556, CH = 128;
    const MM = [[['More data-centre sales', '30% of orders', 'g'], ['Liquid cooling', 'Motivair', 'g'], ['Industrial AI software', 'Cognite, $3.1bn', 'b']],
      [['Equip AI factories', '800V DC designs, NVIDIA', 'g'], ['Grid software', 'AiDASH, $350m', 'b'], ['AI model for energy', 'for operators, CMD 2025', 'o']],
      [['Home EV chargers', 'EVlink, Wiser', 'o'], ['Home batteries', 'eStar JV', 'o'], ['Unrelated businesses', '€1–1.5bn sales to divest', 'n']]];
    const MROW = [['Current customers', 'data centres, buildings, industry'], ['Adjacent customers', 'AI factories, power utilities'], ['New customers', 'European households']];
    link(p);
    ['Current offers', 'Related offers', 'New offers'].forEach((h, j) => lk(el('t ax fd', `left:${X0 + j * CW + 4}px;top:526px`, h, p, 600), 'c' + j, `c${j} C${j}`));
    MROW.forEach(([h, d], i) => lk(el('t a', `left:124px;top:${Y0 + i * CH + 22}px;width:206px;white-space:normal;font:500 20px/1.2 var(--f);color:var(--white)`, h + `<span style="display:block;margin-top:6px;font:400 16px/1.25 var(--f);color:var(--grey)">${d}</span>`, p, 650 + i * 80), 'r' + i, `r${i} R${i}`));
    MM.forEach((row, i) => row.forEach(([t, d, s], j) => lk(el('mc a ' + s, `left:${X0 + j * CW}px;top:${Y0 + i * CH}px;width:${CW - 12}px;height:${CH - 12}px`, `<b>${t}</b><span>${d}</span>`, p, 900 + (i + j) * 220),
      `x${i}${j} R${i} C${j} s${s}`, `x${i}${j} r${i} c${j}`)));
    el('t sm fd', 'left:124px;top:950px;display:flex;align-items:center;gap:34px',
      [['g', 'Growing today'], ['b', 'Acquisition-led expansion'], ['', 'Option'], ['n', 'Outside scope']].map(([s, l]) => `<span data-k="s${s || 'o'}" style="display:flex;align-items:center;gap:10px"><i class="mcs ${s}" style="${s === 'n' ? 'border-style:dashed' : ''}"></i>${l}</span>`).join(''), p, 2200);
    const box = $$('.box', p)[1];
    el('t fd', 'left:28px;top:302px;font:600 15px/1 var(--f);letter-spacing:.16em;text-transform:uppercase;color:var(--se)', 'Level of ambition · 2030', box, 2900);
    el('t fd', 'right:28px;top:302px;font:400 14px/1 var(--f);color:var(--dim)', '● today &nbsp;<span style="color:var(--se)">▬</span> target · scale 0–30%', box, 2900);
    const AX = v => 28 + v * 548 / 30;
    [['Organic growth', '+8.9%', '+7–10% a year', '', 8.9, 7, 10], ['Adj. EBITA margin', '18.7%', '≈21.2%', '', 18.7, 18.7, 21.2],
      ['Software &amp; services share', '19% (~€7.6bn)', '~25%', '', 19, 19, 25], ['ROCE', '15.1%', '15–20%', 'long term', 15.1, 15, 20]]
      .forEach(([n, a, b, note, now, lo, hi], i) => { const y = 334 + i * 52, t = 3000 + i * 160;
        if (i) el('hr fd', `left:28px;right:28px;top:${y - 14}px;background:rgba(255,255,255,.06)`, '', box, t);
        el('t a', `left:28px;top:${y}px;font:400 19px/1 var(--f);color:var(--mid)`, n, box, t);
        el('t a', `right:28px;top:${y}px;font:400 19px/1 var(--f);color:var(--grey)`, `${a} <span style="color:var(--dim)">→</span> ${G(b)}` + (note ? ` <span style="font-size:15px;color:var(--dim)">${note}</span>` : ''), box, t + 60);
        el('fd', `position:absolute;left:28px;width:548px;top:${y + 28}px;height:4px;border-radius:2px;background:rgba(255,255,255,.08)`, '', box, t + 100);
        el('gx', `position:absolute;left:${AX(lo)}px;width:${AX(hi) - AX(lo)}px;top:${y + 28}px;height:4px;border-radius:2px;background:var(--se)`, '', box, t + 500);
        el('fd', `position:absolute;left:${AX(now) - 5}px;top:${y + 25}px;width:10px;height:10px;border-radius:50%;background:var(--white)`, '', box, t + 250); }); }

  /* ---------------- slide 5: PESTEL and five forces, weights from the group ---------------- */
  { const p = pans[4];
    const PE = [['Political', 15, 'Electrification incentives, permit delays and trade rules', 'Mixed'], ['Economic', 30, 'AI and grid investment, higher rates and input costs', 'Strong +'],
      ['Social', 10, 'Smart-building demand, skilled labour shortages', 'Positive +'], ['Technology', 25, 'Liquid cooling, grid automation and AI analytics', 'Strong +'],
      ['Environment', 10, 'SF₆ phase-out, resilience and circular design', 'Positive +'], ['Legal', 10, 'Product compliance and sustainability reporting', 'Mixed']];
    const PO = [['Rivalry', 35, '10 main rivals, 7 of them active in data centres', 'High −'], ['Supplier power', 20, 'Raw material and tariff costs, partly offset by local production', 'Medium −'],
      ['Buyer power', 20, 'Large buyers, but shortages limit their bargaining power', 'Medium −'], ['New entrants', 15, 'Certifications, R&amp;D and the installed base limit entry', 'Low −'],
      ['Substitutes', 10, 'Few hardware alternatives; watch the 800V transition', 'Low −']];
    console.assert(PE.reduce((s, r) => s + r[1], 0) === 100 && PO.reduce((s, r) => s + r[1], 0) === 100, 'each set of weights totals 100%');
    console.assert(PE.filter(r => r[3] === 'Strong +').reduce((s, r) => s + r[1], 0) === 55, '55% of the PESTEL weight is strongly positive');
    const EFF = { 'Strong +': ['var(--se)', 'g'], 'Positive +': ['rgba(61,205,88,.45)', 'gs'], 'Mixed': ['rgba(255,255,255,.3)', 'n'],
      'High −': ['var(--copper)', 'o'], 'Medium −': ['rgba(201,138,75,.55)', 'o'], 'Low −': ['rgba(255,255,255,.26)', 'n'] };
    [[PE, 96, 'pestel'], [PO, 972, 'porter']].forEach(([rows, x0, k], s) => {
      const step = k === 'pestel' ? 64 : 76, y0 = k === 'pestel' ? 548 : 556;
      rows.forEach(([n, w, d, e], i) => { const y = y0 + i * step, t = 700 + s * 900 + i * 130, [col, chip] = EFF[e], g = 'f' + s + i;
        if (i) el('hr fd', `left:${x0 + 28}px;width:796px;top:${y - step / 2 + 4}px;background:rgba(255,255,255,.06)`, '', p, 600);
        lk(el('t a', `left:${x0 + 28}px;top:${y - 18}px;font:500 21px/1 var(--f);color:var(--white)`, n, p, t), g);
        lk(el('t fd', `left:${x0 + 28}px;top:${y + 10}px;width:520px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font:400 16px/1.2 var(--f);color:var(--grey)`, d, p, t + 80), g);
        /* 1 dot = 1% of the weight, two rows, filled left to right */
        for (let j = 0; j < w; j++) lk(el('fd', `position:absolute;left:${x0 + 236 + Math.floor(j / 2) * 13}px;top:${y - 19 + (j % 2) * 13}px;width:10px;height:10px;border-radius:50%;background:${col}`, '', p, t + 120 + j * 14), g);
        lk(cnt(el('t vl fd', `left:${x0 + 236 + Math.ceil(w / 2) * 13 + 10}px;top:${y - 18}px`, w + '%', p, t + 400)), g);
        lk(el('t fd', `left:${x0 + 824}px;top:${y - 22}px;transform:translateX(-100%)`, `<span class="chip ${chip}" style="font-size:15px;padding:6px 11px">${e}</span>`, p, t + 300), g); }); });
    link(p);
    el('hr fd', 'left:124px;width:796px;top:928px', '', p, 2800);
    lk(el('t a', 'left:124px;top:946px;width:796px;white-space:normal;font:400 19px/1.35 var(--f);color:var(--mid)', `${G('55%')} of the weight is strongly positive (economic and technology), but rising costs can absorb pricing gains.`, p, 2900), 'm0', 'm0 f01 f03');
    el('hr fd', 'left:1000px;width:796px;top:928px', '', p, 2800);
    lk(el('t a', 'left:1000px;top:946px;width:796px;white-space:normal;font:400 19px/1.35 var(--f);color:var(--mid)', `${C('35%')} on rivalry, the biggest pressure: 10 main rivals, 7 of them in data centres, Schneider’s #1 market.`, p, 3100), 'm1', 'm1 f10'); }

  /* ---------------- slide 6: five scenarios ---------------- */
  { const p = pans[5];
    const HL = [['30%', 'AI factories adopt 800V power', 'of orders already come from data centres: exposure, not probability', 1], ['15%', 'Transformer shortages persist', 'US transformer shortfall in 2026', 1],
      ['−6%', 'Data-centre construction slows', 'North American capacity under construction, H2 2025', 0], ['−€179m', 'Tariffs outpace price increases', '2025 net price effect on profit', 0],
      ['4×', 'Low-cost Chinese automation expands', 'US imports of Chinese automation since 2023', 0]];
    console.assert(HL.filter(h => h[3]).length === 2, 'two scenarios lift volume, three put pricing at risk');
    [['Signal', 204], ['Scenario', 520]].forEach(([h, x]) => el('t ax fd', `left:${x}px;top:530px`, h, p, 600));
    el('t ax fd', 'left:1796px;top:530px;transform:translateX(-100%)', 'Potential impact', p, 600);
    link(p);
    HL.forEach(([n, h, d, up], i) => { const y = 600 + i * 80, t = 700 + i * 300, c = up ? 'var(--se)' : 'var(--copper)', g = `s${i} ${up ? 'up' : 'dn'}`;
      el('hr fd', `left:124px;width:1672px;top:${y - 40}px;${i === 2 ? 'background:rgba(255,255,255,.22)' : ''}`, '', p, 600);
      lk(el('fd', `position:absolute;left:112px;top:${y - 28}px;width:4px;height:56px;border-radius:2px;background:${c}`, '', p, t), g, 's' + i);
      lk(el('t ax a', `left:140px;top:${y - 9}px`, '0' + (i + 1), p, t), g, 's' + i);
      lk(cnt(el('t big a', `left:204px;top:${y - 23}px;color:${c}`, n, p, t + 80)), g, 's' + i);
      lk(el('t a', `left:520px;top:${y - 27}px;font:500 25px/1.2 var(--f);color:var(--white)`, h + `<span style="display:block;font:400 18px/1.3 var(--f);color:var(--grey)">${d}</span>`, p, t + 160), g, 's' + i);
      lk(el('t ry', `left:1796px;top:${y - 16}px;transform:translateX(-100%);--d:${up ? 22 : -22}px;display:flex;align-items:center;gap:16px`,
        `<span class="chip ${up ? 'gs' : 'o'}" style="font-size:15px;padding:6px 12px">${up ? 'Opportunity' : 'Threat'}</span><span style="font:600 21px/1 var(--f);color:${c}">${up ? 'Volume ↑' : 'Pricing ↓'}</span>`, p, t + 360), g, up ? 'up' : 'dn'); }); }

  /* ---------------- slide 7: value chain, capabilities, relevance vs strength ---------------- */
  { const p = pans[6], W = 331, Gp = 18;
    /* Porter's order: the chevrons read as a flow, from what comes in to what is serviced */
    const VC = [['Inbound logistics', 2, '90%', 'made in the region where sold'], ['Operations', 2, '160+', 'factories, productivity rising'], ['Outbound logistics', 3, '#1', 'Gartner supply chain, 4 years'],
      ['Marketing &amp; sales', 3, '~1M', 'partners sell and install it'], ['Service', 0, '~16%', 'of the installed base serviced']];
    const LVL = ['Behind', 'At par', 'Ahead', 'Clear lead'];
    VC.forEach(([a, v, num, txt], i) => { const x = 96 + i * (W + Gp), t = 450 + i * 200, hot = v === 3, bad = v === 0;
      el('chev fd' + (hot ? ' on' : bad ? ' bad' : ''), `left:${x}px;top:456px;width:${W + 14}px;font-size:16px;letter-spacing:.1em;padding-left:30px`, a, p, t);
      const c = lk(kc(p, x, 516, W, 124, t + 100, hot ? 'hl' : ''), ['c1', 'c1', 'c1', 'c2', 'c3'][i]);
      tx(c, 'right:18px;top:18px', `<span class="chip ${hot ? 'g' : bad ? 'o' : 'n'}" style="font-size:14px;padding:6px 11px">${LVL[v]}</span>`, t + 200, 'fd');
      const nn = tx(c, `left:22px;top:20px;font:600 42px/1 var(--f);letter-spacing:-.035em;color:${bad ? 'var(--copper)' : hot ? 'var(--se)' : 'var(--white)'}`, num, t + 300); if (!/#|M/.test(num)) cnt(nn);
      tx(c, 'left:22px;top:80px;width:290px;white-space:normal;font:400 17px/1.3 var(--f);color:var(--mid)', txt, t + 350, 'a'); });

    /* support activities: one strip under the primary chain */
    const SUP = [['Procurement', 'Ahead', '€19bn', 'bought a year, co-designed'], ['Human resources', 'Ahead', '81%', 'of staff upskilled in digital, AI'],
      ['Infrastructure', 'Ahead', '4', 'regional hubs, two businesses'], ['Technology (R&amp;D)', 'At par', '5.9%', 'of sales, Siemens 8.3%']];
    const sp = kc(p, 96, 650, 1728, 64, 1300);
    tx(sp, 'left:22px;top:25px;font:600 14px/1 var(--f);letter-spacing:.16em;text-transform:uppercase;color:var(--grey)', 'Support', 1350, 'fd');
    SUP.forEach(([h, lv, n, d], i) => { const x = 170 + i * 392, t = 1400 + i * 120;
      if (i) tx(sp, `left:${x - 24}px;top:14px;width:1px;height:36px;background:rgba(255,255,255,.1)`, '', t, 'fd');
      tx(sp, `left:${x}px;top:11px;font:500 15px/1 var(--f);color:var(--grey)`, h + ` <span style="color:${lv === 'Ahead' ? '#7FE394' : 'var(--dim)'}">· ${lv}</span>`, t, 'fd');
      tx(sp, `left:${x}px;top:35px;font:400 16px/1.1 var(--f);color:var(--mid)`, `<b style="font-weight:600;color:var(--white)">${n}</b> ${d}`, t + 60, 'fd'); });

    /* bottom left: the operating model as a chip. Six levers (S L O P T M) wired into the four capabilities:
       each capability needs three levers at once, so a rival cannot copy it piece by piece (after slide 14 of the long deck) */
    const LEV = [['S', 'Suppliers'], ['L', 'Location'], ['O', 'Organisation'], ['P', 'People'], ['T', 'Technology'], ['M', 'Mgmt systems']];
    const CAP = [['Connected systems', 'SPT'], ['Resilient regional supply chain', 'SLM'], ['Reach through ~1M partners', 'LOP'], ['Lifecycle services', 'LPT']];
    console.assert(CAP.every(c => c[1].length === 3) && LEV.every(([k]) => CAP.some(c => c[1].includes(k))), 'chip: three levers per capability, every lever used');
    { const s = svgIn(p), CX0 = 308, CX1 = 736, TOP = 724, BOT = 1004, RY = j => 764 + j * 58, RH = 50, rcy = j => RY(j) + RH / 2;
      const LANE = { S0: 0, L1: 1, S1: 2, L2: 3, L3: 4, O2: 5, P0: 0, M1: 1, P2: 2, T0: 3, P3: 4, T3: 5 };
      el('fd', `position:absolute;left:${CX0}px;top:${TOP + 8}px;width:${CX1 - CX0}px;height:${BOT - TOP - 8}px;border-radius:16px;background:#040706;box-shadow:0 26px 70px rgba(0,0,0,.6),0 0 90px rgba(61,205,88,.12)`, '', p, 1550);
      const pk = el('a', `position:absolute;left:${CX0}px;top:${TOP}px;width:${CX1 - CX0}px;height:${BOT - TOP}px;border-radius:16px;background:linear-gradient(160deg,#1A241F,#0C1210 55%);border:1px solid rgba(255,255,255,.15);box-shadow:inset 0 1px 0 rgba(255,255,255,.09)`, '', p, 1600);
      tx(pk, 'left:16px;top:11px', '<img src="media/se-emblem.png" alt="" style="width:20px;height:20px;display:block">', 1650, 'fd');
      tx(pk, 'left:44px;top:14px;font:600 14px/1 var(--f);letter-spacing:.16em;text-transform:uppercase;color:var(--white)', 'Four capabilities', 1650, 'fd');
      tx(pk, 'right:16px;top:15px;font:400 14px/1 var(--f);color:var(--dim)', 'operating-model levers', 1700, 'fd');
      el('fd', `position:absolute;left:${CX0 + 10}px;top:${RY(0) - 8}px;width:${CX1 - CX0 - 20}px;height:${4 * 58 + 6}px;border-radius:10px;border:1px solid rgba(61,205,88,.3);background:repeating-linear-gradient(90deg,rgba(61,205,88,.05) 0 1px,transparent 1px 13px),rgba(6,10,8,.6)`, '', p, 1700);
      CAP.forEach(([n, ls], j) => { const t = 1800 + j * 130, lv = [...ls].map(x => 'l' + x).join(' ');
        const r = lk(el('a', `position:absolute;left:${CX0 + 18}px;top:${RY(j)}px;width:${CX1 - CX0 - 36}px;height:${RH}px;border-radius:8px;background:rgba(11,17,14,.92);border:1px solid rgba(61,205,88,.28)`, '', p, t), `c${j} ${lv}`, `c${j}`);
        tx(r, 'left:14px;top:16px;font:500 18px/1 var(--f);color:var(--white)', n, t);
        tx(r, 'right:14px;top:18px;font:600 14px/1 var(--f);letter-spacing:.22em;color:#7FE394', ls.split('').join(' '), t + 80, 'fd'); });
      /* traces: orthogonal, one lane each, so no two cross on the same column */
      const side = {}; LEV.forEach(([c], i) => CAP.forEach((o, j) => { if (o[1].includes(c)) (side[(i < 3 ? 'L' : 'R') + j] = side[(i < 3 ? 'L' : 'R') + j] || []).push(c); }));
      let n = 0;
      LEV.forEach(([c, nm], i) => { const left = i < 3, x = left ? 96 : 808, y = TOP + (i % 3) * 98, links = CAP.map(o => o[1].includes(c)), k = links.filter(Boolean).length, strong = k === 3, t = 2400 + i * 110;
        const cs = links.map((on, j) => on ? 'c' + j : '').filter(Boolean).join(' ');
        const card = lk(kc(p, x, y, 140, 84, t, strong ? 'hl' : ''), `l${c} ${cs}`, `l${c}`);
        tx(card, 'left:14px;top:12px;font:600 26px/1 var(--f);color:var(--se)', c, t);
        tx(card, `right:14px;top:16px;font:600 16px/1 var(--f);color:${strong ? 'var(--se)' : 'var(--grey)'}`, '×' + k, t + 80, 'fd');
        tx(card, 'left:14px;top:52px;font:400 15px/1 var(--f);color:var(--mid)', nm, t + 40, 'fd');
        links.map((on, j) => on ? j : -1).filter(j => j >= 0).forEach((j, m) => { const g = side[(left ? 'L' : 'R') + j], q = g.indexOf(c);
          const sx = left ? 236 : 808, sy = y + 42 + (m - (k - 1) / 2) * 12, ex = left ? CX0 : CX1, ey = rcy(j) + (q - (g.length - 1) / 2) * 12, dir = left ? 1 : -1;
          const xb = left ? 298 - LANE[c + j] * 10 : 746 + LANE[c + j] * 10, dy = ey - sy, r = Math.min(5, Math.abs(dy) / 2), sg = Math.sign(dy) || 1, tt = 2900 + n++ * 60, key = `l${c} c${j}`;
          const col = strong ? '#3DCD58' : 'rgba(255,255,255,.45)';
          lk(mk('path', { class: 'dw', d: `M${sx},${sy} H${xb - dir * r} L${xb},${sy + sg * r} V${ey - sg * r} L${xb + dir * r},${ey} H${ex}`, pathLength: 100, fill: 'none', stroke: col, 'stroke-width': strong ? 2.5 : 1.6, 'stroke-linejoin': 'round', 'data-t': tt }, s), key, '');
          lk(mk('circle', { class: 'fd', cx: sx, cy: sy, r: 3, fill: col, 'data-t': tt }, s), key, '');
          lk(mk('rect', { class: 'fd', x: left ? ex - 9 : ex + 1, y: ey - 2.5, width: 8, height: 5, rx: 1, fill: col, 'data-t': tt + 400 }, s), key, ''); }); });
      link(p);
      console.assert(n === 12, 'chip: twelve links'); }

    /* bottom right: relevance vs strength, the two gaps in copper, and the evidence behind them */
    const RS = [['Installed base', 10, 9], ['Partner network', 9, 9], ['Lifecycle services', 9, 4], ['Pricing discipline', 7, 3]];
    const cr = kc(p, 972, 724, 852, 280, 1700); kh(cr, 'Relevance vs strength', '○ relevance &nbsp;● strength, 0–10');
    const SX = v => 300 + v * 44;
    [0, 5, 10].forEach(v => { tx(cr, `left:${SX(v)}px;top:56px;width:1px;height:148px;background:${v ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.25)'}`, '', 1800, 'fd');
      tx(cr, `left:${SX(v)}px;top:200px;transform:translateX(-50%)`, String(v), 1800, 'ax fd'); });
    RS.forEach(([n, r, s], i) => { const y = 72 + i * 36, gap = r - s >= 4, col = gap ? 'var(--copper)' : 'var(--se)', t = 2000 + i * 220;
      tx(cr, `left:24px;top:${y - 11}px;font:500 19px/1.2 var(--f);color:${gap ? 'var(--copper)' : 'var(--white)'}`, n, t, 'a');
      tx(cr, `left:${SX(s)}px;top:${y - 1}px;width:${(r - s) * 44}px;height:2px;background:${col};opacity:.7`, '', t + 150, 'gx');
      tx(cr, `left:${SX(r) - 8}px;top:${y - 8}px;width:16px;height:16px;border-radius:50%;box-sizing:border-box;border:2px solid ${col};background:#0e1311`, '', t + 300, 'fd');
      tx(cr, `left:${SX(s) - 8}px;top:${y - 8}px;width:16px;height:16px;border-radius:50%;background:${col}`, '', t + 300, 'fd');
      tx(cr, `left:${SX(10) + 24}px;top:${y - 10}px;font:500 18px/1 var(--f);color:${col}`, `${r} · ${s}`, t + 400, 'fd'); });
    tx(cr, 'left:24px;top:230px;width:804px;font:400 15px/1.45 var(--f);color:var(--mid)',
      `<span style="color:var(--se);font-weight:600">Strengths</span> ~1M partners sell, install, support · #1 Gartner supply chain, Siemens #15<br><span style="color:var(--copper);font-weight:600">Gaps</span> −€179m net price, tariffs beat price rises · ~16% serviced, ROCE 15.1% vs ABB 25.3%`, 2900, 'fd'); }

  /* ---------------- slides 8–9: taken as they are from the 31-slide deck (slides 19 and 20): findings → priorities, priorities on three horizons ---------------- */
  { const SWOT = {
    O: [['O1', 'AI data-centre investment', '30% of orders', 0, 12], ['O2', 'Smarter grids, AI energy tools', '+3.6% power demand a year', 0, 10], ['O3', 'Durable and circular products', 'Ecodesign and climate-resilience demand', 0, 10]],
    T: [['T1', 'Raw materials and tariffs', '−€255m on 2025 profit', 0, 17], ['T2', 'Rivals selling complete systems', 'Siemens in all 7 arenas', 0, 3], ['T3', '800V DC in AI factories', 'a new architecture to design for', 2, 9],
      ['T4', 'Data-centre boom slows', '−6% NA capacity under construction', 1, 12], ['T5', 'Low-cost Chinese automation', 'US imports ×4 since 2023', 1, 12], ['T6', 'Skilled-labour shortage', '2.4 retire per new worker', 1, 10]],
    S: [['S1', 'Integrated portfolio', '7 of 7 arenas', 0, 3], ['S2', 'Partner network', '~1M partners', 0, 13], ['S3', 'Energy management software', 'ahead of Siemens on 4 of 7 criteria', 0, 15],
      ['S4', 'Installed base, connected', '62% of revenue, +15%', 1, 15], ['S5', 'Supply-chain execution', 'Gartner #1, 2023–2026', 1, 13]],
    W: [['W1', 'Prices lag costs', 'net price −€179m', 0, 17], ['W2', 'Installed base rarely serviced', '~16% serviced', 0, 13], ['W3', 'Data-centre mix dilutes margin', '18.7% vs ABB 19.0%', 0, 17]] };
  const SWALL = Object.values(SWOT).flat(), SWF = c => SWALL.find(s => s[0] === c);
  const MEAS = [['Financials', 'Organic growth', '+8.9%', '+7–10% a year'], ['Financials', 'Adj. EBITA margin', '18.7%', '≈21.2%'], ['Financials', 'ROCE', '15.1%', '15–20%'], ['Financials', 'Software &amp; services share', '19%', '~25%'],
    ['Customer', 'Installed base serviced', '~16%', '30%'], ['Customer', 'Energy saved or electrified', '129 TWh', '1,500 TWh'], ['Customer', 'Software with carbon insights', '29%', '100%'],
    ['Process', 'Net price effect', '−€179m', '≥ 0'], ['Process', 'Partners certified for services', '2027 base', '×2'],
    ['Learning &amp; growth', 'Employees upskilled each year', '31%', '100%'], ['Learning &amp; growth', 'Young people trained', '1.4M', '3M'],
    ['ESG', 'CO₂ saved and avoided', '913 Mt', '1.5 Gt'], ['ESG', 'People with energy access', '67M', '100M'], ['ESG', 'Offers with circular design', '27%', '100%']];
  const HZ = ['Extend and defend the core', 'Build and scale emerging businesses', 'Create options for future growth'];
  const PRI = [
    { c: 'SP1', k: 'SP', hz: { 1: 'm' }, s: 'Integrated solutions, margins', nav: 'SP1 · Core growth', h: '<i>SP1</i> Grow integrated<br>solutions, protect<br>margins', name: 'Grow integrated solutions while protecting margins',
      desc: 'Sell more complete systems to data centres, and the same systems to utilities, <b>while prices finally cover costs.</b>',
      link: ['O1', 'T1', 'T2', 'T4', 'T5', 'S1', 'S2', 'S4', 'S5', 'W1', 'W3'], why: 'In 2025 tariffs and raw materials beat price rises: profit came from volume, and data-centre systems dilute the margin.',
      obj: 'Profitable growth in the core business by 2030', krs: [['Organic revenue growth', '+8.9%', '+7–10% a year', '2030', 'C'], ['Adjusted EBITA margin', '18.7%', '≈21.2%', '2030', 'C'], ['Net price effect on profit', '−€179m', '≥ 0', '2028', 'G']],
      own: 'Head of Energy Management with the regional sales presidents; the CFO owns pricing.', res: 'Integrated portfolio, ~1M partners, regional factories; price analytics from E2, pass-through clauses from E3.',
      init: ['Integrated offers for AI data centres, designs aligned with NVIDIA', 'The same offer for utilities: the US is 15% short of transformers', 'Regional price and discount monitoring', 'Cost pass-through clauses in new contracts'],
      ms: [['2027', 'price monitoring live, pass-through in new contracts'], ['2028', 'net price effect back to zero or better'], ['2030', 'growth and margin targets reached']],
      dec: ['Modify', 'Two of three key results had no number, and nothing hedged a data-centre slowdown (T4, −6%).', 'Targets taken from the level of ambition; utilities added as a second market.'],
      src: 'Schneider Electric FY2025 results; Capital Markets Day (Dec 2025); CBRE H2 2025; Wood Mackenzie.' },
    { c: 'SP2', k: 'SP', hz: { 2: 'm' }, s: 'Efficiency &amp; circular services', nav: 'SP2 · Services', h: '<i>SP2</i> Scale efficiency<br>and circular<br>services', name: 'Scale energy-efficiency and circular upgrade services',
      desc: 'Sell efficiency retrofits and circular upgrades on the equipment already installed, <b>delivered with partners.</b>',
      link: ['O3', 'T2', 'S1', 'S2', 'S3', 'S4', 'W2'], why: 'Only about 16% of the installed base is serviced, and software and services are 19% of revenue against a ~25% ambition.',
      obj: 'Services become a second growth engine by 2030', krs: [['Software and services share of revenue', '19%', '~25%', '2030', 'C'], ['Offers with circular design', '27%', '100%', '2030', 'C'], ['Energy saved or electrified for customers', '129 TWh', '1,500 TWh', '2030', 'C']],
      own: 'Head of Services in each business, with regional partner managers.', res: 'Service teams, partner technicians, EcoStruxure remote monitoring, refurbishment lines from E3.',
      init: ['Efficiency audit and retrofit offer for the installed base', 'Circular upgrade and refurbishment programme', 'A service contract sold with every new system', 'Partner-delivered services for smaller sites'],
      ms: [['2027', 'standard offers in priority markets'], ['2028', 'partner delivery in all four regions'], ['2030', '~25% of revenue from software and services']],
      dec: ['Modify', 'Same key results as E1: the offer and the capability behind it were measured twice.', 'SP2 now measures what customers buy: software and services share, circular offers, energy saved.'],
      src: 'Schneider Electric FY2025 results (software 8% + field services 11% = 19%); Capital Markets Day (Dec 2025, ~25% by 2030); 2025 URD.' },
    { c: 'SP3', k: 'SP', hz: { 3: 'm' }, s: 'Smart energy for communities', nav: 'SP3 · Energy access', h: '<i>SP3</i> Smart energy for<br>communities with<br>weak grids', name: 'Develop smart-energy services for underserved communities',
      desc: 'Test microgrids and smart energy services with local partners, <b>where electricity is missing or unreliable.</b>',
      link: ['O2', 'O3', 'T3', 'S1', 'S2', 'S3'], why: 'Grids must get smarter and more resilient, and 33M people are still missing from the target of 100M with access to energy.',
      obj: 'A smart-energy model that can scale, validated by 2030', krs: [['Pilot communities live', '0', '2', '2028', 'G'], ['People with access to energy (company target)', '67M', '100M', '2030', 'C'], ['Pilots that cover their operating costs', '–', '≥ 1', '2030', 'G']],
      own: 'Innovation and sustainability teams, with regional leaders and local partners.', res: 'EcoStruxure microgrid technology, engineering teams, local partners; a pilot budget to size in 2027.',
      init: ['Select two pilot communities and their partners', 'Deploy microgrids and smart meters', 'Track reliability, cost and access', 'Decide in 2030: scale, change or stop'],
      ms: [['2027', 'sites and partners chosen'], ['2028', 'two pilots live'], ['2029', 'technical and financial review'], ['2030', 'scale, change or stop']],
      dec: ['Retain', 'Low impact by 2030 is what an H3 option looks like: two pilots cannot add 33M people. It keeps the option open.', 'No change: judged on its 2030 stage-gate decision, not on its 2030 impact.'],
      src: 'Schneider Electric 2025 URD and se.com/company-mission (access to energy, 67M → 100M); pilots are a group proposal.' },
    { c: 'E1', k: 'E', hz: { 2: 'm', 1: 'a' }, cap: 'Lifecycle services · L P T', s: 'Lifecycle services', nav: 'E1 · Lifecycle services', h: '<i>E1</i> Lifecycle services<br>on the installed<br>base', name: 'Lifecycle services on the installed base',
      desc: 'Map, connect and service the equipment already sold, <b>with partners and remote monitoring.</b>',
      link: ['S4', 'W2', 'T2'], why: 'Service is the only activity of the value chain where Schneider is behind its rivals: about 84% of the installed base goes unserviced.',
      obj: 'Service the installed base Schneider has already sold', krs: [['Installed base serviced', '~16%', '30%', '2030', 'G'], ['Installed base mapped in the top markets', '–', '100%', '2027', 'G']],
      own: 'Heads of Services in both businesses, with regional leads.', res: 'Field staff and partner technicians, installed-base data from E2, a training budget to size.',
      init: ['Map and tag the installed base', 'Standard service contracts', 'Remote monitoring through EcoStruxure', 'Refurbishment and upgrade programmes'],
      ms: [['2027', 'top markets mapped, offer live'], ['2028', 'service network in all four regions'], ['2030', '30% of the installed base serviced']],
      dec: ['Modify', 'Its key results overlapped with SP2 (software and services share) and E4 (partner certification).', 'Keeps the coverage target (~16% → 30%) and adds mapping; certification moves to E4.'],
      src: 'Schneider Electric FY2025 results; value chain, slide 13; group proposal for the targets.' },
    { c: 'E2', k: 'E', hz: { 1: 'm', 2: 'm', 3: 'm' }, cap: 'Connected systems · S P T', s: 'Connected software &amp; data', nav: 'E2 · Software & data', h: '<i>E2</i> One connected<br>software and data<br>platform', name: 'One connected software and data platform',
      desc: 'EcoStruxure, ETAP, AVEVA, AiDASH and Cognite on one data layer: <b>one view of every customer and asset.</b>',
      link: ['S1', 'S3', 'T3', 'W1'], why: 'Customers stay because their systems are connected: the fight with Siemens is about integration, not single products.',
      obj: 'One platform under every offer by 2028', krs: [['AiDASH and Cognite on the shared data layer', '0 of 2', '2 of 2', '2028', 'G'], ['Software with carbon insights', '29%', '100%', '2030', 'C'], ['Regions with price and margin analytics', '0 of 4', '4 of 4', '2027', 'G']],
      own: 'A Chief Digital Officer, with the heads of both businesses.', res: '350+ AI engineers; AiDASH ($350m, done Jul 2026); Cognite ($3.1bn, pending); the software teams.',
      init: ['A common data model for assets and customers', 'Integrate AiDASH and Cognite', 'The AI model for energy operators (CMD 2025)', 'Price and margin analytics on the same data'],
      ms: [['2027', 'shared data layer and price analytics live'], ['2028', 'acquisitions integrated'], ['2030', 'carbon insights in all software']],
      dec: ['Retain', 'Main driver of carbon insights, and the base every horizon builds on.', 'The software and services key result is left to SP2 only; stays first in the sequence.'],
      src: 'Facilities Dive (3 Aug 2026): AiDASH completed, Cognite pending; Capital Markets Day (Dec 2025); 2025 URD (carbon insights 29%).' },
    { c: 'E3', k: 'E', hz: { 1: 'm', 2: 'a' }, cap: 'Regional supply chain · S L M', s: 'Regional supply chain', nav: 'E3 · Supply chain', h: '<i>E3</i> Resilient<br>regional supply<br>chain', name: 'Resilient regional supply chain',
      desc: 'Make and buy close to where the equipment is sold, <b>with key suppliers co-designing the parts.</b>',
      link: ['S5', 'T1', 'W1'], why: 'Tariffs and raw materials cost €255m in 2025; local capacity also gets data-centre equipment out faster.',
      obj: 'Protect the margin while volume grows', krs: [['New contracts with cost pass-through clauses', '–', '100%', '2027', 'G'], ['On-time delivery in all engineer-to-order plants', '97% El Paso', '≥ 95%', '2030', 'G'], ['Copper, steel and chips dual-sourced', '–', '100%', '2028', 'G']],
      own: 'The Chief Supply Chain Officer.', res: '160+ factories, 4 hubs, 50,000+ suppliers, €19bn bought a year; the Mt. Juliet plant (Tennessee, Nov 2025).',
      init: ['Local capacity for data-centre equipment', 'Dual sourcing of copper, steel and chips', 'Co-design with key suppliers, as with Infineon', 'Pass-through clauses, agreed with sales', 'Refurbishment lines for SP2'],
      ms: [['2027', 'pass-through in all new contracts'], ['2028', 'dual sourcing in place'], ['2030', '≥ 95% on time in all ETO plants']],
      dec: ['Modify', 'Its 90% local-production target is already met today (slide 13).', 'Replaced by pass-through, delivery and sourcing targets; net price stays with SP1.'],
      src: 'FY2025 results (−€255m); WEF Lighthouse Network, Jul 2026 (El Paso on time 61% → 97%); Mt. Juliet plant opening, Nov 2025.' },
    { c: 'E4', k: 'E', hz: { 1: 'm', 2: 'm', 3: 'a' }, cap: 'Partner reach · L O P', s: 'Partner-led reach', nav: 'E4 · Partner reach', h: '<i>E4</i> Partner-led<br>reach and local<br>delivery', name: 'Partner-led reach and local delivery',
      desc: 'About 1M partners sell integrated systems, <b>deliver services locally and run the pilots.</b>',
      link: ['S2', 'W1', 'W2'], why: 'Partners make marketing and sales a clear lead; now they also have to carry services (SP2), price (W1) and the pilots (SP3).',
      obj: 'Turn reach into recurring revenue', krs: [['Partners certified for services', '2027 base', '×2', '2030', 'G'], ['Regions tracking discounts against list price', '0 of 4', '4 of 4', '2027', 'G'], ['Distributors under price-discipline rules', '–', '100%', '2028', 'G']],
      own: 'Regional presidents, with a global partner-programme lead.', res: 'Partner programme and training, regional teams, local partners for the SP3 pilots.',
      init: ['Service certification, with E1', 'Price-discipline rules for distributors', 'Joint offers with partners', 'Local partners for the SP3 pilots'],
      ms: [['2027', 'baseline and discount tracking live'], ['2028', 'certification in all regions'], ['2030', 'certified partners doubled']],
      dec: ['Retain', 'Main driver of partner certification, and it carries all three horizons.', 'Pilot key result left to SP3; certification now sits here only.'],
      src: 'Schneider Electric FY2025 results; Capital Markets Day (Dec 2025); value chain, slide 13.' },
    { c: 'E5', k: 'E', hz: { 1: 'm', 2: 'm', 3: 'a' }, cap: 'People and Management systems · P M', lev: 1, s: 'Skills for electrification', nav: 'E5 · Skills', h: '<i>E5</i> Skills for the<br>electrification<br>workforce', name: 'Skills for the electrification workforce', added: 1,
      desc: 'Train the people who install and service the systems: <b>employees, partner technicians and young people.</b>',
      link: ['T6', 'W2', 'S2'], why: '2.4 skilled workers retire for every new one, and the services push of SP2 and E1 needs technicians.',
      obj: 'Enough skilled hands to deliver services and growth', krs: [['Employees upskilled each year', '31%', '100%', '2030', 'C'], ['Young people trained in energy jobs', '1.4M', '3M', '2030', 'C'], ['Technician vacancies filled within 90 days', '2027 base', '≥ 90%', '2030', 'G']],
      own: 'The Chief Human Resources Officer, with regional training leads.', res: 'Internal academies, the partner training programme of E4, vocational schools in the SP3 pilot regions.',
      init: ['Technician academies for the services push (SP2, E1)', 'A yearly upskilling plan for every employee', 'Vocational training with schools in emerging markets', 'Local operators trained in the SP3 pilots'],
      ms: [['2027', 'academies open in all four regions'], ['2028', '60% of employees upskilled a year'], ['2030', '3M young people trained']],
      dec: ['New', 'No priority owns learning &amp; growth: both measures stop at a half ball (slide 28).', 'A new enabling priority on the People and Management systems levers, answering the labour shortage (T6).'],
      src: 'PESTEL, slide 10 (2.4 retire per new worker); 2025 URD (upskilling 31%, young people trained 1.4M).' }];
  /* Harvey balls 0–4: direct impact by 2030, in the order of MEAS. Group assessment; a blind second rating (another model) matched 92 of 98 cells within one step,
     the six that differed more were revised (SP3 on access 4 → 2: two pilots cannot add 33M people by 2030) */
  const HB = { SP1: [4, 4, 2, 1, 1, 2, 1, 4, 0, 0, 0, 2, 0, 0], SP2: [2, 3, 3, 4, 4, 4, 2, 1, 3, 1, 1, 4, 0, 4], SP3: [0, 0, 0, 1, 0, 1, 1, 0, 1, 0, 2, 1, 2, 1],
    E1: [2, 2, 2, 3, 4, 2, 1, 0, 2, 2, 1, 2, 0, 3], E2: [2, 2, 1, 3, 3, 3, 4, 2, 1, 2, 0, 2, 1, 1], E3: [2, 3, 1, 0, 0, 0, 0, 3, 0, 0, 0, 1, 0, 2],
    E4: [3, 2, 2, 2, 3, 2, 1, 2, 4, 1, 2, 2, 2, 1], E5: [1, 1, 0, 1, 2, 1, 0, 0, 3, 4, 4, 1, 1, 0] };
  const P7 = PRI.filter(d => !d.added), colMax = rows => MEAS.map((_, c) => Math.max(...rows.map(d => HB[d.c][c])));
  const GAPS = colMax(P7).map((v, c) => v < 3 ? c : -1).filter(c => c >= 0);
  console.assert(SWALL.length === 17 && SWALL.every(s => PRI.some(d => d.link.includes(s[0]))), 'every finding feeds a priority');
  console.assert(SWALL.filter(s => !PRI.some(d => d.k === 'SP' && d.link.includes(s[0]))).map(s => s[0]).join() === 'T6', 'only T6 is left to the review (E5)');
  console.assert(P7.filter(d => d.c !== 'SP3').every(d => Math.max(...HB[d.c]) >= 3), 'no H1/H2 priority to remove: each has at least a ¾ ball (SP3, an H3 option, is judged at its stage gate)');
  console.assert(GAPS.join() === '9,10,12' && colMax(PRI).map((v, c) => v < 3 ? c : -1).filter(c => c >= 0).join() === '12', 'gaps: learning & growth (closed by E5) and energy access (left to the company programme)', GAPS);
  console.assert(PRI.map(d => d.dec[0]).join() === 'Modify,Modify,Retain,Modify,Retain,Modify,Retain,New', 'decisions as on the review slide');
  console.assert(PRI.every(d => HB[d.c].length === MEAS.length), 'matrix complete');
  const hzTxt = d => { const m = Object.keys(d.hz).filter(h => d.hz[h] === 'm'), a = Object.keys(d.hz).filter(h => d.hz[h] === 'a');
    return (m.length > 1 ? 'Horizons ' + m.join(', ') : 'Horizon ' + m[0]) + (a.length ? ', also ' + a.join(', ') : ''); };
  const decTxt = { Retain: 'retained in review', Modify: 'modified in review', New: 'added in review' };
  /* the new slides go in before the appendix: findings → map → one-pagers SP1–E4 → impact → review → E5 */
  const chipc = c => 'OS'.includes(c[0]) ? 'gs' : 'o', ch = (c, k = chipc(c)) => `<span class="chip ${k}" style="font-size:13px;padding:5px 8px">${c}</span>`;
  const SWH = { O: ['Opportunities', 'playing field'], T: ['Threats', 'playing field'], S: ['Strengths', 'value prop. &amp; op. model'], W: ['Weaknesses', 'value prop. &amp; op. model'] };
  const COLX = [96, 680, 1264], COLW = 560;

  const buildSW = p => {
    Object.keys(SWOT).forEach((key, i) => { const x = 96 + i * 438, t0 = 350 + i * 250, c = kc(p, x, 420, 414, 372, t0); kh(c, SWH[key][0], SWH[key][1]);
      SWOT[key].forEach(([code, lab, num, add], j) => { const y = 60 + j * 51, t = t0 + 120 + j * 70;
        tx(c, `left:22px;top:${y}px`, ch(code), t, 'fd');
        tx(c, `left:74px;top:${y - 1}px;font:500 18px/1.2 var(--f)`, lab + (add ? `<span class="nw">${add === 2 ? 'sharpened' : 'added'}</span>` : ''), t, 'fd');
        tx(c, `left:74px;top:${y + 23}px;font:400 15px/1.2 var(--f);color:var(--grey)`, num, t + 60, 'fd'); }); });
    P7.filter(d => d.k === 'SP').forEach((d, i) => { const t = 1900 + i * 250, c = kc(p, COLX[i], 816, COLW, 188, t);
      kh(c, `${d.c} · Horizon ${i + 1}`, HZ[i]);
      tx(c, 'left:24px;top:52px;width:512px;white-space:normal;font:500 22px/1.2 var(--f)', d.name, t + 50);
      tx(c, 'left:24px;top:118px;width:512px;display:flex;flex-wrap:wrap;gap:6px', d.link.map(l => ch(l)).join(''), t + 200, 'fd'); }); };

  const buildMap = p => { const s = svgIn(p), K = .62, sy = d => d.replace(/(\d+),(\d+)/g, (m, x, y) => x + ',' + Math.round(396 + (y - 396) * K));
    mk('path', { d: sy('M120,396 L120,604 L1824,604'), fill: 'none', stroke: 'rgba(255,255,255,.35)', 'stroke-width': 1.5, class: 'fd', 'data-t': 300 }, s);
    tx(p, 'left:1824px;top:533px;transform:translateX(-100%);font:400 15px/1 var(--f);color:var(--dim)', 'Time →', 350, 'fd');
    tx(p, 'left:100px;top:462px;transform:translate(-50%,-50%) rotate(-90deg);font:400 15px/1 var(--f);color:var(--dim)', 'Value', 350, 'fd');
    [['', 'M120,584 C260,480 470,456 780,460', '#F4F6F5'], ['M120,596 C300,628 520,622 660,548', 'M660,548 C780,470 1020,440 1300,444', '#3DCD58'], ['M120,592 C520,640 960,636 1200,540', 'M1200,540 C1360,470 1580,432 1824,428', '#C98A4B']]
      .forEach(([dash, line, col], i) => { const t = 500 + i * 450;
        if (dash) mk('path', { d: sy(dash), fill: 'none', stroke: col, 'stroke-width': 2.5, 'stroke-dasharray': '7 7', opacity: .7, class: 'fd', 'data-t': t }, s);
        mk('path', { class: 'dw', d: sy(line), pathLength: 100, fill: 'none', stroke: col, 'stroke-width': 3.5, 'data-t': t + 150 }, s);
        tx(p, `left:${[150, 700, 1290][i]}px;top:396px;font:400 17px/1 var(--f);color:var(--grey)`, `<b style="font-weight:600;color:${col}">Horizon ${i + 1}</b> · ${HZ[i]}`, t, 'fd'); });
    const B = v => `<b style="color:var(--se);font-weight:600">${v}</b>`, kr = (d, i) => { const [k, f, to, by] = d.krs[i]; return `${k} ${B(f === '–' ? to : f + ' → ' + to)} <span style="color:var(--dim)">by ${by}</span>`; };
    const [s1, s2, s3] = P7.filter(d => d.k === 'SP');
    const by = d => ` <span style="color:var(--dim)">by ${d}</span>`;
    const HEAD = [`Adj. EBITA margin ${B(s1.krs[1][1] + ' → ' + s1.krs[1][2])}${by(s1.krs[1][3])} · net price ${B(s1.krs[2][1] + ' → ' + s1.krs[2][2])}${by(s1.krs[2][3])}`,
      `Software &amp; services ${B(s2.krs[0][1] + ' → ' + s2.krs[0][2])} of revenue${by(s2.krs[0][3])}`,
      `${B(s3.krs[0][2])} pilots${by(s3.krs[0][3])} · company: energy access ${B(s3.krs[1][1] + ' → ' + s3.krs[1][2])}${by(s3.krs[1][3])}`];
    [s1, s2, s3].forEach((d, i) => { const t = 1700 + i * 200, c = kc(p, COLX[i], 566, COLW, 136, t); kh(c, d.c, 'strategic priority');
      tx(c, 'left:24px;top:50px;width:512px;white-space:normal;font:500 21px/1.2 var(--f)', d.name, t + 50);
      tx(c, 'left:24px;top:107px;font:400 15px/1.2 var(--f);color:var(--mid)', HEAD[i], t + 150, 'fd'); });
    const E = Object.fromEntries(PRI.filter(d => d.k === 'E').map(d => [d.c, d]));
    const CELL = { E1: { 1: kr(E.E1, 1), 2: kr(E.E1, 0) }, E2: { 1: kr(E.E2, 2), 2: kr(E.E2, 0), 3: kr(E.E2, 1) },
      E3: { 1: kr(E.E3, 0), 2: `Refurbishment lines for offers with circular design ${B(s2.krs[1][1] + ' → ' + s2.krs[1][2])}${by(s2.krs[1][3])}` },
      E4: { 1: kr(E.E4, 1), 2: kr(E.E4, 0), 3: `Local partners run the SP3 pilots ${B(s3.krs[0][2])} <span style="color:var(--dim)">by ${s3.krs[0][3]}</span>` },
      E5: { 1: kr(E.E5, 0), 2: kr(E.E5, 2), 3: kr(E.E5, 1) } };
    console.assert(Object.values(E).every(d => Object.keys(d.hz).sort().join() === Object.keys(CELL[d.c]).sort().join()), 'horizon map: one numbered cell per horizon of each enabling priority');
    Object.values(E).forEach((d, j) => { const t = 2400 + j * 220, y = 714 + j * 58, c = kc(p, 96, y, 1728, 54, t);
      tx(c, 'left:20px;top:8px;font:500 18px/1 var(--f)', `<span style="color:var(--se);margin-right:10px">${d.c}</span>${d.name}${d.added ? '<span class="nw">added</span>' : ''}`, t);
      tx(c, 'right:20px;top:9px;font:400 15px/1 var(--f);color:var(--grey)', d.cap, t + 100, 'fd');
      Object.keys(d.hz).forEach(h => tx(c, `left:${COLX[h - 1] - 96 + 20}px;top:32px;font:400 15px/1 var(--f);color:${d.hz[h] === 'm' ? 'var(--white)' : 'var(--grey)'}`, `<span style="color:var(--se);margin-right:8px">${d.hz[h] === 'm' ? '●' : '○'}</span>${CELL[d.c][h]}`, t + 150 + h * 80, 'fd')); }); };
    buildSW(pans[7]); buildMap(pans[8]); }

  /* ---------------- slide 10: three decisions for now ---------------- */
  { const p = pans[9];
    [['Pricing', '01', 'Protect pricing', `net price ${G('−€179m → ≥ 0')} by 2028`, 'Pass cost increases through in every new contract and hold discounts in the channel, so volume growth turns into margin.', ['SP1', 'E3', 'E4'], 'neg'],
      ['Services', '02', 'Monetise the installed base', `serviced ${G('~16% → 30%')} · S&amp;S ${G('19% → ~25%')} by 2030`, 'Map and service the systems already installed, through certified partners: recurring revenue that rivals find hard to take.', ['SP2', 'E1', 'E4'], [16, 30]],
      ['People', '03', 'Build delivery skills', `employees upskilled each year ${G('31% → 100%')} by 2030`, 'Train the technicians and partners who install and service the systems: E5 answers the labour shortage (T6) that no other priority covers.', ['E5', 'E4'], [31, 100]]]
      .forEach(([h, k, verb, m, d, cs, tr], i) => { const x = 96 + i * 584, t = 400 + i * 400, x0 = x + 28, TW = 504, ty = 738;
        el('box a', `left:${x}px;top:456px;width:560px;height:548px`, `<div class="bh">${h}<span>${k}</span></div>`, p, t);
        el('t a', `left:${x + 28}px;top:548px;width:504px;white-space:normal;font:600 54px/1.04 var(--f);letter-spacing:-.04em;color:${i === 1 ? 'var(--se)' : 'var(--white)'}`, verb, p, t + 200);
        el('t a', `left:${x + 28}px;top:690px;width:504px;white-space:normal;font:400 19px/1.3 var(--f);color:var(--mid)`, m, p, t + 300);
        const bar = (l, w, bg, tt, c = 'gx') => el(c, `position:absolute;left:${l}px;top:${ty}px;width:${w}px;height:6px;border-radius:3px;background:${bg}`, '', p, tt);
        const lab = (css, s, tt) => el('t fd', `${css};top:${ty + 18}px;font:400 14px/1 var(--f);color:var(--dim)`, s, p, tt);
        bar(x0, TW, 'rgba(255,255,255,.07)', t + 350, 'fd');
        if (tr === 'neg') { const z = x0 + 380;   // net price: today below zero, the target is zero
          bar(z - 300, 300, 'rgba(201,138,75,.8)', t + 500, 'gx neg');
          el('fd', `position:absolute;left:${z - 1}px;top:${ty - 7}px;width:2px;height:20px;background:var(--se)`, '', p, t + 1000);
          lab(`left:${z - 300}px`, 'today', t + 1000); lab(`left:${z + 10}px`, 'target', t + 1000); }
        else { const X = v => x0 + v * TW / 100;   // share of a 0–100% scale: today in grey, the distance to cover in green
          bar(x0, X(tr[0]) - x0, 'rgba(255,255,255,.45)', t + 500); bar(X(tr[0]), X(tr[1]) - X(tr[0]), 'var(--se)', t + 800);
          lab(`left:${x0}px`, 'today', t + 1000); lab(`left:${X(tr[1])}px;transform:translateX(-100%)`, 'target', t + 1000); }
        el('hr fd', `left:${x + 28}px;width:504px;top:784px`, '', p, t + 350);
        el('t a', `left:${x + 28}px;top:804px;width:504px;white-space:normal;font:400 22px/1.42 var(--f);color:var(--white)`, d, p, t + 400);
        el('t fd', `left:${x + 28}px;top:948px;display:flex;gap:6px`, cs.map(c => pc(c, c === 'E5' ? 'g' : 'gs')).join(''), p, t + 500); }); }
