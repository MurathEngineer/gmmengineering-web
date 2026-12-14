/* ==========================================================================
   GMM Engineering × SUBÜ YAZEM — AI4LL Bespoke SVG Concept Illustration Engine
   Renders crisp, dark-mode, projector-ready conceptual diagrams tailored to
   every single lesson (1.1–9.9) with zero external asset dependencies.
   ========================================================================== */
(function () {
  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function wrapSvg(accent, inner) {
    return `<svg viewBox="0 0 460 215" xmlns="http://www.w3.org/2000/svg" role="img" style="width:100%;height:auto;display:block;border-radius:10px;background:#070D1A;">
      <defs>
        <pattern id="gmmGrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(148,163,184,0.07)" stroke-width="0.7"/>
        </pattern>
        <marker id="arrAcc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="${accent}"/>
        </marker>
        <marker id="arrGrn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#5EC132"/>
        </marker>
        <marker id="arrAmb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#F59E0B"/>
        </marker>
      </defs>
      <rect width="460" height="215" fill="url(#gmmGrid)"/>
      ${inner}
    </svg>`;
  }

  function trunc(str, n) {
    const s = String(str || '');
    return s.length > n ? s.slice(0, n - 1) + '…' : s;
  }

  const RENDERERS = {
    'nested-rings': (data, accent) => {
      const rings = data.rings || ['AI', 'Machine Learning', 'Deep Learning', 'Generative AI'];
      const specs = [
        { cx: 230, cy: 108, rx: 205, ry: 94, col: '#38BDF8', y: 31 },
        { cx: 230, cy: 118, rx: 162, ry: 74, col: '#818CF8', y: 61 },
        { cx: 230, cy: 128, rx: 118, ry: 54, col: '#A855F7', y: 92 },
        { cx: 230, cy: 138, rx: 74, ry: 34, col: '#5EC132', y: 142 }
      ];
      return specs.map((sp, i) => `
        <ellipse cx="${sp.cx}" cy="${sp.cy}" rx="${sp.rx}" ry="${sp.ry}" fill="${sp.col}" fill-opacity="${0.1 + i * 0.05}" stroke="${sp.col}" stroke-width="${i === 3 ? 2.2 : 1.5}"/>
        <text x="${sp.cx}" y="${sp.y}" text-anchor="middle" fill="${i === 3 ? '#DCFCE7' : '#F1F5F9'}" font-size="${i === 3 ? 11.5 : 11}" font-weight="700" font-family="Inter,sans-serif">${esc(rings[i] || '')}</text>
      `).join('');
    },

    'compare-flow': (data, accent) => {
      const drawRow = (label, nodes, y, col, badge) => {
        const count = nodes.length;
        const padX = 24;
        const gap = 22;
        const boxW = (460 - padX * 2 - gap * (count - 1)) / count;
        let out = `<text x="${padX}" y="${y - 10}" fill="${col}" font-size="10.5" font-weight="700" font-family="Space Mono,monospace">${esc(badge + ' ' + label)}</text>`;
        nodes.forEach((txt, i) => {
          const x = padX + i * (boxW + gap);
          const isLast = i === count - 1;
          out += `<rect x="${x}" y="${y}" width="${boxW}" height="46" rx="9" fill="${isLast ? col + '26' : '#0F172A'}" stroke="${col}" stroke-width="${isLast ? 1.8 : 1.2}"/>`;
          out += `<text x="${x + boxW / 2}" y="${y + 27}" text-anchor="middle" fill="#F8FAFC" font-size="10.5" font-weight="${isLast ? 700 : 600}" font-family="Inter,sans-serif">${esc(trunc(txt, 22))}</text>`;
          if (!isLast) {
            out += `<line x1="${x + boxW + 2}" y1="${y + 23}" x2="${x + boxW + gap - 4}" y2="${y + 23}" stroke="${col}" stroke-width="1.8" marker-end="${col === '#5EC132' ? 'url(#arrGrn)' : 'url(#arrAcc)'}"/>`;
          }
        });
        return out;
      };
      return drawRow(data.topLabel || 'Approach A', data.topNodes || [], 34, '#94A3B8', 'A ·') +
        `<line x1="24" y1="106" x2="436" y2="106" stroke="rgba(148,163,184,0.22)" stroke-dasharray="4 4"/>` +
        drawRow(data.bottomLabel || 'Approach B', data.bottomNodes || [], 134, '#5EC132', 'B ·');
    },

    'inflection-curve': (data, accent) => {
      const pillars = data.pillars || ['Data', 'GPU Compute', 'Architecture'];
      return `
        <line x1="42" y1="176" x2="434" y2="176" stroke="#475569" stroke-width="1.4"/>
        <line x1="42" y1="176" x2="42" y2="24" stroke="#475569" stroke-width="1.4"/>
        <text x="18" y="102" transform="rotate(-90 18 102)" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Space Mono,monospace">CAPABILITY</text>
        <text x="238" y="198" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Space Mono,monospace">SCALE (DATA × COMPUTE × ARCHITECTURE)</text>
        <path d="M 44 166 C 120 162, 185 152, 235 138 C 285 124, 340 120, 424 118" fill="none" stroke="#64748B" stroke-width="2" stroke-dasharray="5 4"/>
        <text x="424" y="140" text-anchor="end" fill="#94A3B8" font-size="9.5" font-family="Inter,sans-serif">${esc(data.stall || 'Classical Plateau')}</text>
        <path d="M 44 166 C 140 160, 210 142, 265 92 C 310 56, 365 48, 426 44" fill="none" stroke="#5EC132" stroke-width="3"/>
        <circle cx="255" cy="102" r="5" fill="${accent}" stroke="#FFFFFF" stroke-width="1.5"/>
        <text x="424" y="66" text-anchor="end" fill="#86EFAC" font-size="10.5" font-weight="700" font-family="Inter,sans-serif">${esc(data.boom || 'Deep & GenAI Inflection')}</text>
        ${pillars.map((p, i) => `
          <rect x="${56 + i * 126}" y="12" width="114" height="22" rx="11" fill="${accent}22" stroke="${accent}" stroke-width="1"/>
          <text x="${113 + i * 126}" y="26.5" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-weight="600" font-family="Inter,sans-serif">${esc(p)}</text>
        `).join('')}
      `;
    },

    'attention-tokens': (data, accent) => {
      const toks = data.tokens || ['The', 'model', 'reads', 'context', '→'];
      const cands = data.candidates || [{ tok: 'accurately', pct: 68 }, { tok: 'fast', pct: 21 }, { tok: 'globally', pct: 11 }];
      const xs = [36, 102, 174, 248, 308];
      let out = `
        <path d="M 274 74 Q 188 18, 126 74" fill="none" stroke="${accent}" stroke-width="2.4" opacity="0.9"/>
        <path d="M 274 74 Q 230 34, 198 74" fill="none" stroke="#5EC132" stroke-width="1.8" opacity="0.8"/>
        <path d="M 274 74 Q 160 10, 56 74" fill="none" stroke="${accent}" stroke-width="1" stroke-dasharray="3 3" opacity="0.45"/>
        <text x="172" y="24" text-anchor="middle" fill="${accent}" font-size="9.5" font-weight="700" font-family="Space Mono,monospace">SELF-ATTENTION WEIGHTS</text>
      `;
      toks.forEach((t, i) => {
        const w = i === 4 ? 26 : 58;
        out += `<rect x="${xs[i]}" y="76" width="${w}" height="28" rx="7" fill="${i === 3 ? accent + '30' : '#0F172A'}" stroke="${i === 4 ? '#5EC132' : accent}" stroke-width="1.3"/>`;
        out += `<text x="${xs[i] + w / 2}" y="94" text-anchor="middle" fill="#F8FAFC" font-size="10.5" font-weight="700" font-family="Space Mono,monospace">${esc(t)}</text>`;
      });
      out += `<rect x="342" y="42" width="106" height="148" rx="10" fill="#0F172A" stroke="#5EC132" stroke-width="1.4"/>`;
      out += `<text x="395" y="60" text-anchor="middle" fill="#86EFAC" font-size="9" font-weight="700" font-family="Space Mono,monospace">NEXT TOKEN</text>`;
      cands.forEach((c, i) => {
        const y = 78 + i * 36;
        const barW = Math.round((c.pct / 100) * 84);
        out += `<text x="352" y="${y}" fill="#F1F5F9" font-size="10" font-weight="600" font-family="Space Mono,monospace">${esc(c.tok)}</text>`;
        out += `<text x="438" y="${y}" text-anchor="end" fill="#86EFAC" font-size="9.5" font-weight="700" font-family="Space Mono,monospace">${c.pct}%</text>`;
        out += `<rect x="352" y="${y + 5}" width="86" height="8" rx="4" fill="#1E293B"/>`;
        out += `<rect x="352" y="${y + 5}" width="${barW}" height="8" rx="4" fill="${i === 0 ? '#5EC132' : accent}"/>`;
      });
      out += `<text x="172" y="142" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="Inter,sans-serif">Every token attends to relevant prior context before sampling</text>`;
      out += `<text x="172" y="160" text-anchor="middle" fill="#64748B" font-size="9.5" font-family="Space Mono,monospace">P(next_token | all_previous_tokens)</text>`;
      return out;
    },

    'neural-net': (data, accent) => {
      const layers = data.layers || [3, 4, 4, 2];
      const labels = data.labels || ['Input', 'Hidden 1', 'Hidden 2', 'Output'];
      const xs = [68, 176, 284, 392];
      const coords = layers.map((cnt, li) => {
        const arr = [];
        const span = 128;
        const startY = 104 - span / 2;
        for (let i = 0; i < cnt; i++) {
          const y = cnt === 1 ? 104 : startY + (i * span) / (cnt - 1);
          arr.push({ x: xs[li], y });
        }
        return arr;
      });
      let out = '';
      for (let l = 0; l < coords.length - 1; l++) {
        coords[l].forEach((a) => {
          coords[l + 1].forEach((b) => {
            out += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${accent}" stroke-opacity="0.28" stroke-width="1.1"/>`;
          });
        });
      }
      coords.forEach((col, li) => {
        const isLast = li === coords.length - 1;
        col.forEach((pt) => {
          out += `<circle cx="${pt.x}" cy="${pt.y}" r="11" fill="#0F172A" stroke="${isLast ? '#5EC132' : accent}" stroke-width="2"/>`;
        });
        out += `<text x="${xs[li]}" y="194" text-anchor="middle" fill="#CBD5E1" font-size="10" font-weight="700" font-family="Space Mono,monospace">${esc(labels[li] || '')}</text>`;
      });
      if (data.showBackprop) {
        out += `<path d="M 86 24 L 372 24" stroke="#5EC132" stroke-width="2" marker-end="url(#arrGrn)"/>`;
        out += `<text x="230" y="17" text-anchor="middle" fill="#86EFAC" font-size="9.5" font-weight="700" font-family="Space Mono,monospace">FORWARD PASS (PREDICT)</text>`;
        out += `<path d="M 372 174 L 86 174" stroke="#F59E0B" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arrAmb)"/>`;
        out += `<text x="230" y="168" text-anchor="middle" fill="#FCD34D" font-size="9.5" font-weight="700" font-family="Space Mono,monospace">BACKPROPAGATION (UPDATE WEIGHTS)</text>`;
      }
      return out;
    },

    'activation-plot': (data, accent) => {
      return `
        <!-- Left: ReLU -->
        <rect x="18" y="16" width="204" height="182" rx="10" fill="#0F172A" stroke="rgba(148,163,184,0.22)"/>
        <text x="120" y="36" text-anchor="middle" fill="#86EFAC" font-size="11" font-weight="700" font-family="Space Mono,monospace">ReLU: max(0, x)</text>
        <line x1="36" y1="150" x2="204" y2="150" stroke="#475569" stroke-width="1.2"/>
        <line x1="120" y1="52" x2="120" y2="176" stroke="#475569" stroke-width="1.2"/>
        <polyline points="40,150 120,150 194,64" fill="none" stroke="#5EC132" stroke-width="3" stroke-linecap="round"/>
        <text x="120" y="190" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Inter,sans-serif">Fast hidden-layer non-linearity</text>

        <!-- Right: Sigmoid -->
        <rect x="238" y="16" width="204" height="182" rx="10" fill="#0F172A" stroke="rgba(148,163,184,0.22)"/>
        <text x="340" y="36" text-anchor="middle" fill="${accent}" font-size="11" font-weight="700" font-family="Space Mono,monospace">Sigmoid: 0 → 1 Prob.</text>
        <line x1="256" y1="150" x2="424" y2="150" stroke="#475569" stroke-width="1.2"/>
        <line x1="340" y1="52" x2="340" y2="176" stroke="#475569" stroke-width="1.2"/>
        <line x1="256" y1="68" x2="424" y2="68" stroke="rgba(148,163,184,0.25)" stroke-dasharray="3 3"/>
        <text x="262" y="65" fill="#94A3B8" font-size="8.5" font-family="Space Mono,monospace">1.0</text>
        <text x="262" y="146" fill="#94A3B8" font-size="8.5" font-family="Space Mono,monospace">0.0</text>
        <path d="M 260 148 C 305 147, 322 140, 340 109 C 358 78, 375 71, 420 70" fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
        <text x="340" y="190" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Inter,sans-serif">Smooth binary probability output</text>
      `;
    },

    'search-graph': (data, accent) => {
      if (data.mode === 'astar') {
        return `
          <text x="230" y="24" text-anchor="middle" fill="#86EFAC" font-size="11" font-weight="700" font-family="Space Mono,monospace">A* HEURISTIC: f(n) = g(n) + h(n)</text>
          <line x1="68" y1="108" x2="176" y2="62" stroke="#475569" stroke-width="1.6"/>
          <line x1="68" y1="108" x2="176" y2="154" stroke="#5EC132" stroke-width="3"/>
          <line x1="176" y1="62" x2="292" y2="62" stroke="#475569" stroke-width="1.4" stroke-dasharray="4 3"/>
          <line x1="176" y1="154" x2="292" y2="128" stroke="#5EC132" stroke-width="3"/>
          <line x1="292" y1="128" x2="394" y2="108" stroke="#5EC132" stroke-width="3"/>
          <line x1="292" y1="62" x2="394" y2="108" stroke="#475569" stroke-width="1.4" stroke-dasharray="4 3"/>
          <circle cx="68" cy="108" r="20" fill="#0F172A" stroke="${accent}" stroke-width="2"/><text x="68" y="112" text-anchor="middle" fill="#F8FAFC" font-size="10" font-weight="700">START</text>
          <circle cx="176" cy="62" r="18" fill="#0F172A" stroke="#64748B" stroke-width="1.5"/><text x="176" y="66" text-anchor="middle" fill="#94A3B8" font-size="9.5">f=14</text>
          <circle cx="176" cy="154" r="19" fill="#5EC13226" stroke="#5EC132" stroke-width="2"/><text x="176" y="158" text-anchor="middle" fill="#DCFCE7" font-size="9.5" font-weight="700">f=9</text>
          <circle cx="292" cy="128" r="19" fill="#5EC13226" stroke="#5EC132" stroke-width="2"/><text x="292" y="132" text-anchor="middle" fill="#DCFCE7" font-size="9.5" font-weight="700">f=8</text>
          <circle cx="292" cy="62" r="16" fill="#0F172A" stroke="#64748B" stroke-width="1.4"/><text x="292" y="66" text-anchor="middle" fill="#94A3B8" font-size="9">pruned</text>
          <circle cx="394" cy="108" r="21" fill="#5EC13235" stroke="#5EC132" stroke-width="2.4"/><text x="394" y="112" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="700">GOAL</text>
          <text x="230" y="198" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="Inter,sans-serif">Lowest total cost path expanded first — high-cost branches pruned</text>
        `;
      }
      return `
        <rect x="16" y="16" width="206" height="184" rx="10" fill="#0F172A" stroke="rgba(148,163,184,0.2)"/>
        <text x="119" y="36" text-anchor="middle" fill="${accent}" font-size="10.5" font-weight="700" font-family="Space Mono,monospace">BFS · LEVEL BY LEVEL</text>
        <line x1="119" y1="62" x2="72" y2="108" stroke="${accent}" stroke-width="1.8"/>
        <line x1="119" y1="62" x2="166" y2="108" stroke="${accent}" stroke-width="1.8"/>
        <line x1="72" y1="108" x2="48" y2="156" stroke="#475569" stroke-width="1.4"/>
        <line x1="72" y1="108" x2="96" y2="156" stroke="#475569" stroke-width="1.4"/>
        <line x1="166" y1="108" x2="190" y2="156" stroke="#475569" stroke-width="1.4"/>
        <circle cx="119" cy="62" r="13" fill="${accent}33" stroke="${accent}" stroke-width="2"/><text x="119" y="66" text-anchor="middle" fill="#FFF" font-size="9.5" font-weight="700">1</text>
        <circle cx="72" cy="108" r="13" fill="${accent}22" stroke="${accent}" stroke-width="1.8"/><text x="72" y="112" text-anchor="middle" fill="#FFF" font-size="9.5" font-weight="700">2</text>
        <circle cx="166" cy="108" r="13" fill="${accent}22" stroke="${accent}" stroke-width="1.8"/><text x="166" y="112" text-anchor="middle" fill="#FFF" font-size="9.5" font-weight="700">3</text>
        <circle cx="48" cy="156" r="11" fill="#1E293B" stroke="#64748B"/><text x="48" y="160" text-anchor="middle" fill="#CBD5E1" font-size="9">4</text>
        <circle cx="96" cy="156" r="11" fill="#1E293B" stroke="#64748B"/><text x="96" y="160" text-anchor="middle" fill="#CBD5E1" font-size="9">5</text>
        <circle cx="190" cy="156" r="11" fill="#1E293B" stroke="#64748B"/><text x="190" y="160" text-anchor="middle" fill="#CBD5E1" font-size="9">6</text>
        <text x="119" y="188" text-anchor="middle" fill="#94A3B8" font-size="9.5">Shortest hops (Queue)</text>

        <rect x="238" y="16" width="206" height="184" rx="10" fill="#0F172A" stroke="rgba(148,163,184,0.2)"/>
        <text x="341" y="36" text-anchor="middle" fill="#86EFAC" font-size="10.5" font-weight="700" font-family="Space Mono,monospace">DFS · DEEP BRANCH FIRST</text>
        <line x1="341" y1="62" x2="294" y2="108" stroke="#5EC132" stroke-width="2.2"/>
        <line x1="341" y1="62" x2="388" y2="108" stroke="#475569" stroke-width="1.4"/>
        <line x1="294" y1="108" x2="270" y2="156" stroke="#5EC132" stroke-width="2.2"/>
        <line x1="294" y1="108" x2="318" y2="156" stroke="#475569" stroke-width="1.4"/>
        <line x1="388" y1="108" x2="412" y2="156" stroke="#475569" stroke-width="1.4"/>
        <circle cx="341" cy="62" r="13" fill="#5EC13233" stroke="#5EC132" stroke-width="2"/><text x="341" y="66" text-anchor="middle" fill="#FFF" font-size="9.5" font-weight="700">1</text>
        <circle cx="294" cy="108" r="13" fill="#5EC13233" stroke="#5EC132" stroke-width="2"/><text x="294" y="112" text-anchor="middle" fill="#FFF" font-size="9.5" font-weight="700">2</text>
        <circle cx="270" cy="156" r="13" fill="#5EC13233" stroke="#5EC132" stroke-width="2"/><text x="270" y="160" text-anchor="middle" fill="#FFF" font-size="9.5" font-weight="700">3</text>
        <circle cx="318" cy="156" r="11" fill="#1E293B" stroke="#64748B"/><text x="318" y="160" text-anchor="middle" fill="#CBD5E1" font-size="9">4</text>
        <circle cx="388" cy="108" r="11" fill="#1E293B" stroke="#64748B"/><text x="388" y="112" text-anchor="middle" fill="#CBD5E1" font-size="9">5</text>
        <circle cx="412" cy="156" r="11" fill="#1E293B" stroke="#64748B"/><text x="412" y="160" text-anchor="middle" fill="#CBD5E1" font-size="9">6</text>
        <text x="341" y="188" text-anchor="middle" fill="#94A3B8" font-size="9.5">Low memory (Stack)</text>
      `;
    },

    'agent-loop': (data, accent) => {
      return `
        <rect x="135" y="20" width="190" height="50" rx="12" fill="${accent}22" stroke="${accent}" stroke-width="2"/>
        <text x="230" y="49" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700" font-family="Inter,sans-serif">${esc(data.agent || 'Intelligent Agent')}</text>
        <rect x="135" y="146" width="190" height="48" rx="12" fill="#0F172A" stroke="#5EC132" stroke-width="2"/>
        <text x="230" y="175" text-anchor="middle" fill="#DCFCE7" font-size="12" font-weight="700" font-family="Inter,sans-serif">${esc(data.env || 'Environment')}</text>
        <path d="M 135 170 C 56 170, 56 45, 130 45" fill="none" stroke="${accent}" stroke-width="2.2" marker-end="url(#arrAcc)"/>
        <path d="M 325 45 C 404 45, 404 170, 330 170" fill="none" stroke="#5EC132" stroke-width="2.2" marker-end="url(#arrGrn)"/>
        <text x="58" y="108" text-anchor="middle" fill="${accent}" font-size="10" font-weight="700" font-family="Space Mono,monospace">${esc(data.top || 'SENSORS')}</text>
        <text x="402" y="108" text-anchor="middle" fill="#86EFAC" font-size="10" font-weight="700" font-family="Space Mono,monospace">${esc(data.bottom || 'ACTUATORS')}</text>
      `;
    },

    'peas-quad': (data, accent) => {
      const cells = [
        { k: 'P · Performance', v: data.P, x: 18, y: 16, col: '#5EC132' },
        { k: 'E · Environment', v: data.E, x: 236, y: 16, col: accent },
        { k: 'A · Actuators', v: data.A, x: 18, y: 112, col: '#F59E0B' },
        { k: 'S · Sensors', v: data.S, x: 236, y: 112, col: '#A855F7' }
      ];
      return cells.map((c) => `
        <rect x="${c.x}" y="${c.y}" width="206" height="86" rx="10" fill="#0F172A" stroke="${c.col}" stroke-width="1.4"/>
        <text x="${c.x + 12}" y="${c.y + 22}" fill="${c.col}" font-size="10.5" font-weight="700" font-family="Space Mono,monospace">${esc(c.k)}</text>
        <foreignObject x="${c.x + 12}" y="${c.y + 30}" width="182" height="50">
          <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Inter,sans-serif;font-size:11px;line-height:1.35;color:#E2E8F0;">${esc(c.v)}</div>
        </foreignObject>
      `).join('');
    },

    'agent-ladder': (data, accent) => {
      const levels = data.levels || [];
      return levels.map((lv, i) => {
        const y = 160 - i * 44;
        const x = 24 + i * 24;
        const w = 412 - i * 24;
        const isTop = i === levels.length - 1;
        return `
          <rect x="${x}" y="${y}" width="${w}" height="36" rx="8" fill="${isTop ? '#5EC13228' : accent + '1A'}" stroke="${isTop ? '#5EC132' : accent}" stroke-width="${isTop ? 2 : 1.3}"/>
          <text x="${x + 14}" y="${y + 22}" fill="#F8FAFC" font-size="11" font-weight="${isTop ? 700 : 600}" font-family="Inter,sans-serif">${esc(lv)}</text>
        `;
      }).join('');
    },

    'sector-grid': (data, accent) => {
      const sectors = data.sectors || [];
      return sectors.map((s, i) => {
        const x = 16 + i * 146;
        const cols = [accent, '#5EC132', '#A855F7'];
        const c = cols[i % cols.length];
        return `
          <rect x="${x}" y="22" width="136" height="172" rx="11" fill="#0F172A" stroke="${c}" stroke-width="1.4"/>
          <rect x="${x + 10}" y="34" width="116" height="22" rx="11" fill="${c}25"/>
          <text x="${x + 68}" y="49" text-anchor="middle" fill="${c}" font-size="10.5" font-weight="700" font-family="Space Mono,monospace">${esc(s.title)}</text>
          <text x="${x + 68}" y="82" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800" font-family="Inter,sans-serif">${esc(s.metric)}</text>
          <foreignObject x="${x + 10}" y="96" width="116" height="86">
            <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Inter,sans-serif;font-size:11px;line-height:1.4;color:#CBD5E1;text-align:center;">${esc(s.detail)}</div>
          </foreignObject>
        `;
      }).join('');
    },

    'tensor-dims': (data, accent) => {
      return `
        <!-- 0D Scalar -->
        <rect x="16" y="34" width="84" height="148" rx="10" fill="#0F172A" stroke="rgba(148,163,184,0.25)"/>
        <text x="58" y="54" text-anchor="middle" fill="${accent}" font-size="10" font-weight="700" font-family="Space Mono,monospace">0D SCALAR</text>
        <rect x="38" y="88" width="40" height="36" rx="7" fill="${accent}28" stroke="${accent}" stroke-width="1.6"/>
        <text x="58" y="111" text-anchor="middle" fill="#FFF" font-size="12" font-weight="700" font-family="Space Mono,monospace">23.5</text>
        <text x="58" y="168" text-anchor="middle" fill="#94A3B8" font-size="9.5">1 number</text>

        <!-- 1D Vector -->
        <rect x="112" y="34" width="96" height="148" rx="10" fill="#0F172A" stroke="rgba(148,163,184,0.25)"/>
        <text x="160" y="54" text-anchor="middle" fill="${accent}" font-size="10" font-weight="700" font-family="Space Mono,monospace">1D VECTOR</text>
        ${[0, 1, 2, 3].map((k) => `<rect x="${124 + k * 18}" y="92" width="17" height="28" fill="${accent}22" stroke="${accent}"/><text x="${132.5 + k * 18}" y="110" text-anchor="middle" fill="#FFF" font-size="9" font-family="Space Mono,monospace">${k + 1}</text>`).join('')}
        <text x="160" y="168" text-anchor="middle" fill="#94A3B8" font-size="9.5">shape: (4,)</text>

        <!-- 2D Matrix -->
        <rect x="220" y="34" width="106" height="148" rx="10" fill="#0F172A" stroke="rgba(148,163,184,0.25)"/>
        <text x="273" y="54" text-anchor="middle" fill="#86EFAC" font-size="10" font-weight="700" font-family="Space Mono,monospace">2D MATRIX</text>
        ${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${243 + c * 20}" y="${76 + r * 20}" width="19" height="19" fill="#5EC132" fill-opacity="${(0.14 + (r + c) * 0.12).toFixed(2)}" stroke="#5EC132"/>`).join('')).join('')}
        <text x="273" y="168" text-anchor="middle" fill="#94A3B8" font-size="9.5">Grayscale (H×W)</text>

        <!-- 3D Tensor -->
        <rect x="338" y="34" width="106" height="148" rx="10" fill="#0F172A" stroke="rgba(148,163,184,0.25)"/>
        <text x="391" y="54" text-anchor="middle" fill="#F59E0B" font-size="10" font-weight="700" font-family="Space Mono,monospace">3D TENSOR</text>
        <rect x="366" y="74" width="54" height="54" rx="4" fill="#3B82F630" stroke="#60A5FA" stroke-width="1.4"/>
        <rect x="360" y="80" width="54" height="54" rx="4" fill="#22C55E30" stroke="#4ADE80" stroke-width="1.4"/>
        <rect x="354" y="86" width="54" height="54" rx="4" fill="#EF444430" stroke="#F87171" stroke-width="1.4"/>
        <text x="381" y="117" text-anchor="middle" fill="#FFF" font-size="10" font-weight="700" font-family="Space Mono,monospace">R·G·B</text>
        <text x="391" y="168" text-anchor="middle" fill="#94A3B8" font-size="9.5">(H×W×3)</text>
      `;
    },

    'data-split': (data, accent) => {
      if (data.mode === 'kfold') {
        let out = `<text x="230" y="26" text-anchor="middle" fill="#86EFAC" font-size="10.5" font-weight="700" font-family="Space Mono,monospace">5-FOLD CROSS-VALIDATION (OUT-OF-FOLD AVG)</text>`;
        for (let f = 0; f < 5; f++) {
          const y = 42 + f * 30;
          out += `<text x="22" y="${y + 15}" fill="#94A3B8" font-size="9.5" font-family="Space Mono,monospace">Fold ${f + 1}</text>`;
          for (let b = 0; b < 5; b++) {
            const isVal = b === f;
            const x = 76 + b * 72;
            out += `<rect x="${x}" y="${y}" width="66" height="22" rx="5" fill="${isVal ? '#F59E0B38' : accent + '24'}" stroke="${isVal ? '#F59E0B' : accent}" stroke-width="${isVal ? 1.8 : 1}"/>`;
            out += `<text x="${x + 33}" y="${y + 14.5}" text-anchor="middle" fill="${isVal ? '#FDE68A' : '#E2E8F0'}" font-size="9" font-weight="700" font-family="Space Mono,monospace">${isVal ? 'VAL' : 'TRAIN'}</text>`;
          }
        }
        out += `<text x="230" y="202" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Inter,sans-serif">Every study is validated once unseen → Honest OOF Benchmark</text>`;
        return out;
      }
      return `
        <text x="230" y="34" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="700" font-family="Space Mono,monospace">100% LABELED DATASET</text>
        <rect x="24" y="54" width="276" height="58" rx="9" fill="${accent}28" stroke="${accent}" stroke-width="1.8"/>
        <text x="162" y="80" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">TRAIN (70%)</text>
        <text x="162" y="98" text-anchor="middle" fill="#CBD5E1" font-size="9.5">Learns weights</text>

        <rect x="306" y="54" width="64" height="58" rx="9" fill="#5EC13228" stroke="#5EC132" stroke-width="1.8"/>
        <text x="338" y="80" text-anchor="middle" fill="#DCFCE7" font-size="10.5" font-weight="800">VAL</text>
        <text x="338" y="98" text-anchor="middle" fill="#86EFAC" font-size="9.5">15%</text>

        <line x1="376" y1="42" x2="376" y2="124" stroke="#EF4444" stroke-width="2.5" stroke-dasharray="4 3"/>

        <rect x="382" y="54" width="58" height="58" rx="9" fill="#EF444428" stroke="#EF4444" stroke-width="1.8"/>
        <text x="411" y="80" text-anchor="middle" fill="#FCA5A5" font-size="10.5" font-weight="800">TEST</text>
        <text x="411" y="98" text-anchor="middle" fill="#FECACA" font-size="9.5">15%</text>

        <rect x="64" y="138" width="332" height="46" rx="9" fill="#EF444418" stroke="#EF444488"/>
        <text x="230" y="158" text-anchor="middle" fill="#FCA5A5" font-size="10.5" font-weight="700" font-family="Space Mono,monospace">ZERO DATA LEAKAGE FIREWALL</text>
        <text x="230" y="175" text-anchor="middle" fill="#E2E8F0" font-size="10">Test set stays locked until final evaluation — never shared patient/ID!</text>
      `;
    },

    'fit-curves': (data, accent) => {
      if (data.mode === 'learning-curve') {
        return `
          <line x1="48" y1="172" x2="430" y2="172" stroke="#475569" stroke-width="1.4"/>
          <line x1="48" y1="172" x2="48" y2="28" stroke="#475569" stroke-width="1.4"/>
          <text x="22" y="100" transform="rotate(-90 22 100)" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Space Mono,monospace">LOSS</text>
          <text x="240" y="196" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Space Mono,monospace">EPOCHS →</text>
          <path d="M 54 44 C 120 110, 210 144, 420 162" fill="none" stroke="${accent}" stroke-width="2.6"/>
          <path d="M 54 50 C 120 118, 200 130, 250 124 C 310 118, 360 88, 420 62" fill="none" stroke="#F59E0B" stroke-width="2.6"/>
          <line x1="246" y1="30" x2="246" y2="172" stroke="#5EC132" stroke-width="1.8" stroke-dasharray="4 3"/>
          <rect x="190" y="24" width="112" height="22" rx="11" fill="#5EC13230" stroke="#5EC132"/>
          <text x="246" y="38.5" text-anchor="middle" fill="#DCFCE7" font-size="9.5" font-weight="700" font-family="Space Mono,monospace">BEST CHECKPOINT</text>
          <text x="355" y="156" fill="${accent}" font-size="10" font-weight="700">Train Loss</text>
          <text x="348" y="60" fill="#FCD34D" font-size="10" font-weight="700">Val Loss ↑ (Overfit!)</text>
        `;
      }
      const panels = [
        { title: 'UNDERFITTING', x: 16, col: '#F59E0B', path: 'M 32 138 L 142 84', note: 'Too simple' },
        { title: 'GOOD FIT', x: 162, col: '#5EC132', path: 'M 178 144 Q 230 62, 288 78', note: 'Generalizes!' },
        { title: 'OVERFITTING', x: 308, col: '#EF4444', path: 'M 324 142 L 344 96 L 366 130 L 392 64 L 414 114 L 434 72', note: 'Memorized noise' }
      ];
      return panels.map((p) => `
        <rect x="${p.x}" y="20" width="136" height="176" rx="10" fill="#0F172A" stroke="${p.col}" stroke-width="1.4"/>
        <text x="${p.x + 68}" y="40" text-anchor="middle" fill="${p.col}" font-size="10" font-weight="700" font-family="Space Mono,monospace">${p.title}</text>
        <path d="${p.path}" fill="none" stroke="${p.col}" stroke-width="2.5" stroke-linecap="round"/>
        ${[0, 1, 2, 3, 4].map((k) => `<circle cx="${p.x + 22 + k * 23}" cy="${136 - [0, 34, 48, 56, 52][k]}" r="3.5" fill="#E2E8F0"/>`).join('')}
        <text x="${p.x + 68}" y="182" text-anchor="middle" fill="#94A3B8" font-size="9.5">${p.note}</text>
      `).join('');
    },

    'hardware-compare': (data, accent) => {
      return `
        <rect x="18" y="20" width="204" height="176" rx="11" fill="#0F172A" stroke="${accent}" stroke-width="1.5"/>
        <text x="120" y="42" text-anchor="middle" fill="${accent}" font-size="11" font-weight="700" font-family="Space Mono,monospace">${esc(data.leftTitle)}</text>
        <text x="120" y="62" text-anchor="middle" fill="#FFFFFF" font-size="11.5" font-weight="700">${esc(data.leftMeta)}</text>
        ${[0, 1, 2, 3].map((i) => `<rect x="${44 + (i % 2) * 80}" y="${76 + Math.floor(i / 2) * 34}" width="72" height="26" rx="6" fill="${accent}26" stroke="${accent}"/>`).join('')}
        <text x="120" y="176" text-anchor="middle" fill="#CBD5E1" font-size="10">${esc(data.leftDesc)}</text>

        <rect x="238" y="20" width="204" height="176" rx="11" fill="#0F172A" stroke="#5EC132" stroke-width="1.8"/>
        <text x="340" y="42" text-anchor="middle" fill="#86EFAC" font-size="11" font-weight="700" font-family="Space Mono,monospace">${esc(data.rightTitle)}</text>
        <text x="340" y="62" text-anchor="middle" fill="#FFFFFF" font-size="11.5" font-weight="700">${esc(data.rightMeta)}</text>
        ${Array.from({ length: 40 }, (_, i) => `<rect x="${264 + (i % 10) * 15}" y="${76 + Math.floor(i / 10) * 15}" width="11" height="11" rx="2" fill="#5EC13245" stroke="#5EC132" stroke-width="0.9"/>`).join('')}
        <text x="340" y="176" text-anchor="middle" fill="#DCFCE7" font-size="10">${esc(data.rightDesc)}</text>
      `;
    },

    'ml-scatter': (data, accent) => {
      if (data.mode === 'unsupervised') {
        const clusters = [
          { cx: 112, cy: 84, col: '#38BDF8', pts: [[-18, -10], [10, -14], [-6, 12], [18, 6], [-2, -2]] },
          { cx: 244, cy: 132, col: '#5EC132', pts: [[-14, -8], [14, -12], [-8, 16], [16, 10], [2, 2]] },
          { cx: 356, cy: 78, col: '#A855F7', pts: [[-16, -6], [12, -16], [-4, 14], [18, 4], [0, -4]] }
        ];
        return `<text x="230" y="24" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-weight="700" font-family="Space Mono,monospace">UNLABELED DATA → DISCOVERED CLUSTERS</text>` +
          clusters.map((cl, i) => `
            <circle cx="${cl.cx}" cy="${cl.cy}" r="42" fill="${cl.col}1A" stroke="${cl.col}" stroke-dasharray="4 3" stroke-width="1.5"/>
            ${cl.pts.map(([dx, dy]) => `<circle cx="${cl.cx + dx}" cy="${cl.cy + dy}" r="4.5" fill="${cl.col}"/>`).join('')}
            <text x="${cl.cx}" y="${cl.cy + 56}" text-anchor="middle" fill="${cl.col}" font-size="9.5" font-weight="700">Cluster ${i + 1}</text>
          `).join('');
      }
      return `
        <rect x="16" y="18" width="206" height="180" rx="10" fill="#0F172A" stroke="rgba(148,163,184,0.22)"/>
        <text x="119" y="38" text-anchor="middle" fill="${accent}" font-size="10.5" font-weight="700" font-family="Space Mono,monospace">CLASSIFICATION</text>
        <line x1="48" y1="164" x2="188" y2="54" stroke="#F59E0B" stroke-width="2" stroke-dasharray="5 3"/>
        ${[[54, 72], [78, 86], [62, 108], [94, 68]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${accent}"/>`).join('')}
        ${[[142, 124], [166, 110], [150, 148], [178, 140]].map(([x, y]) => `<rect x="${x - 4}" y="${y - 4}" width="8" height="8" fill="#5EC132"/>`).join('')}
        <text x="119" y="184" text-anchor="middle" fill="#94A3B8" font-size="9.5">Separates Categories</text>

        <rect x="238" y="18" width="206" height="180" rx="10" fill="#0F172A" stroke="rgba(148,163,184,0.22)"/>
        <text x="341" y="38" text-anchor="middle" fill="#86EFAC" font-size="10.5" font-weight="700" font-family="Space Mono,monospace">REGRESSION</text>
        <line x1="264" y1="154" x2="416" y2="62" stroke="#5EC132" stroke-width="2.5"/>
        ${[[274, 146], [298, 138], [322, 114], [352, 104], [380, 82], [406, 72]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#E2E8F0"/>`).join('')}
        <text x="341" y="184" text-anchor="middle" fill="#94A3B8" font-size="9.5">Predicts Continuous Number</text>
      `;
    },

    'conv-kernel': (data, accent) => {
      if (data.mode === 'pool') {
        const vals = [[2, 8, 1, 3], [4, 6, 5, 2], [9, 1, 3, 7], [2, 3, 4, 1]];
        const maxs = [[8, 5], [9, 7]];
        return `
          <text x="230" y="24" text-anchor="middle" fill="#86EFAC" font-size="10.5" font-weight="700" font-family="Space Mono,monospace">2×2 MAX POOLING (KEEP STRONGEST SIGNAL)</text>
          ${vals.map((row, r) => row.map((v, c) => {
            const quad = (r < 2 ? 0 : 2) + (c < 2 ? 0 : 1);
            const qCols = ['#38BDF8', '#5EC132', '#A855F7', '#F59E0B'];
            return `<rect x="${44 + c * 34}" y="${44 + r * 34}" width="32" height="32" rx="4" fill="${qCols[quad]}24" stroke="${qCols[quad]}"/><text x="${60 + c * 34}" y="${64 + r * 34}" text-anchor="middle" fill="#F8FAFC" font-size="11" font-weight="700" font-family="Space Mono,monospace">${v}</text>`;
          }).join('')).join('')}
          <line x1="196" y1="112" x2="266" y2="112" stroke="#5EC132" stroke-width="2.4" marker-end="url(#arrGrn)"/>
          <text x="231" y="102" text-anchor="middle" fill="#86EFAC" font-size="9.5" font-weight="700">MAX</text>
          ${maxs.map((row, r) => row.map((v, c) => {
            const qCols = ['#38BDF8', '#5EC132', '#A855F7', '#F59E0B'];
            const idx = r * 2 + c;
            return `<rect x="${286 + c * 52}" y="${62 + r * 52}" width="48" height="48" rx="7" fill="${qCols[idx]}36" stroke="${qCols[idx]}" stroke-width="1.8"/><text x="${310 + c * 52}" y="${91 + r * 52}" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="800" font-family="Space Mono,monospace">${v}</text>`;
          }).join('')).join('')}
          <text x="230" y="198" text-anchor="middle" fill="#94A3B8" font-size="10">4×4 Feature Map → 2×2 Compact Map (4× fewer values, shift-tolerant)</text>
        `;
      }
      return `
        <text x="86" y="26" text-anchor="middle" fill="#CBD5E1" font-size="10" font-weight="700" font-family="Space Mono,monospace">INPUT (5×5)</text>
        ${[0, 1, 2, 3, 4].map((r) => [0, 1, 2, 3, 4].map((c) => {
          const inWin = r < 3 && c < 3;
          return `<rect x="${26 + c * 24}" y="${40 + r * 24}" width="22" height="22" rx="3" fill="${inWin ? accent + '35' : '#0F172A'}" stroke="${inWin ? accent : '#334155'}"/>`;
        }).join('')).join('')}
        <text x="166" y="106" text-anchor="middle" fill="${accent}" font-size="16" font-weight="800">×</text>
        <text x="230" y="26" text-anchor="middle" fill="#FCD34D" font-size="10" font-weight="700" font-family="Space Mono,monospace">3×3 KERNEL</text>
        ${[[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]].map((row, r) => row.map((v, c) => `<rect x="${192 + c * 26}" y="${62 + r * 26}" width="24" height="24" rx="3" fill="#F59E0B26" stroke="#F59E0B"/><text x="${204 + c * 26}" y="${78 + r * 26}" text-anchor="middle" fill="#FEF3C7" font-size="9.5" font-weight="700" font-family="Space Mono,monospace">${v}</text>`).join('')).join('')}
        <line x1="280" y1="100" x2="324" y2="100" stroke="#5EC132" stroke-width="2.2" marker-end="url(#arrGrn)"/>
        <text x="382" y="26" text-anchor="middle" fill="#86EFAC" font-size="10" font-weight="700" font-family="Space Mono,monospace">FEATURE MAP</text>
        ${[0, 1, 2].map((r) => [0, 1, 2].map((c) => {
          const isHot = r === 0 && c === 0;
          return `<rect x="${342 + c * 28}" y="${60 + r * 28}" width="26" height="26" rx="4" fill="${isHot ? '#5EC13250' : '#0F172A'}" stroke="${isHot ? '#5EC132' : '#475569'}" stroke-width="${isHot ? 2 : 1}"/>`;
        }).join('')).join('')}
        <text x="230" y="190" text-anchor="middle" fill="#94A3B8" font-size="10">Kernel slides across image → highlights vertical edges & textures</text>
      `;
    },

    'pipeline-steps': (data, accent) => {
      const steps = data.steps || [];
      const n = steps.length || 4;
      const pad = 16;
      const gap = 16;
      const w = (460 - pad * 2 - gap * (n - 1)) / n;
      return steps.map((st, i) => {
        const x = pad + i * (w + gap);
        const isLast = i === n - 1;
        const col = isLast ? '#5EC132' : accent;
        return `
          <rect x="${x}" y="58" width="${w}" height="92" rx="11" fill="${isLast ? '#5EC13222' : '#0F172A'}" stroke="${col}" stroke-width="${isLast ? 2 : 1.4}"/>
          <circle cx="${x + w / 2}" cy="84" r="14" fill="${col}30" stroke="${col}" stroke-width="1.5"/>
          <text x="${x + w / 2}" y="88" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="800" font-family="Space Mono,monospace">${i + 1}</text>
          <foreignObject x="${x + 5}" y="104" width="${w - 10}" height="42">
            <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Inter,sans-serif;font-size:10.5px;line-height:1.25;font-weight:600;color:#F1F5F9;text-align:center;">${esc(st)}</div>
          </foreignObject>
          ${!isLast ? `<line x1="${x + w + 2}" y1="104" x2="${x + w + gap - 3}" y2="104" stroke="${accent}" stroke-width="1.8" marker-end="url(#arrAcc)"/>` : ''}
        `;
      }).join('');
    },

    'confusion-iou': (data, accent) => {
      if (data.mode === 'iou') {
        return `
          <circle cx="176" cy="102" r="56" fill="${accent}30" stroke="${accent}" stroke-width="2.2"/>
          <circle cx="242" cy="102" r="56" fill="#5EC13230" stroke="#5EC132" stroke-width="2.2"/>
          <text x="142" y="106" text-anchor="middle" fill="#E0F2FE" font-size="10" font-weight="700">Ground</text>
          <text x="142" y="119" text-anchor="middle" fill="#E0F2FE" font-size="10" font-weight="700">Truth (A)</text>
          <text x="276" y="106" text-anchor="middle" fill="#DCFCE7" font-size="10" font-weight="700">Predicted</text>
          <text x="276" y="119" text-anchor="middle" fill="#DCFCE7" font-size="10" font-weight="700">Mask (B)</text>
          <text x="209" y="106" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">A ∩ B</text>
          <rect x="322" y="54" width="124" height="96" rx="10" fill="#0F172A" stroke="rgba(148,163,184,0.28)"/>
          <text x="384" y="80" text-anchor="middle" fill="${accent}" font-size="10.5" font-weight="700" font-family="Space Mono,monospace">IoU = |A∩B| / |A∪B|</text>
          <line x1="336" y1="96" x2="432" y2="96" stroke="rgba(148,163,184,0.2)"/>
          <text x="384" y="120" text-anchor="middle" fill="#86EFAC" font-size="10.5" font-weight="700" font-family="Space Mono,monospace">Dice = 2|A∩B|/(A+B)</text>
          <text x="230" y="192" text-anchor="middle" fill="#94A3B8" font-size="10">Measures exact pixel overlap — immune to 98% empty-background illusion</text>
        `;
      }
      return `
        <text x="164" y="24" text-anchor="middle" fill="#CBD5E1" font-size="10" font-weight="700" font-family="Space Mono,monospace">PREDICTED: POS | NEG</text>
        <rect x="64" y="38" width="96" height="68" rx="8" fill="#5EC13230" stroke="#5EC132" stroke-width="1.8"/>
        <text x="112" y="68" text-anchor="middle" fill="#DCFCE7" font-size="13" font-weight="800">TP</text>
        <text x="112" y="86" text-anchor="middle" fill="#86EFAC" font-size="9.5">Correct Hit</text>

        <rect x="168" y="38" width="96" height="68" rx="8" fill="#EF444428" stroke="#EF4444" stroke-width="1.8"/>
        <text x="216" y="68" text-anchor="middle" fill="#FCA5A5" font-size="13" font-weight="800">FN</text>
        <text x="216" y="86" text-anchor="middle" fill="#FECACA" font-size="9.5">Missed Case!</text>

        <rect x="64" y="114" width="96" height="68" rx="8" fill="#F59E0B26" stroke="#F59E0B" stroke-width="1.5"/>
        <text x="112" y="144" text-anchor="middle" fill="#FDE68A" font-size="13" font-weight="800">FP</text>
        <text x="112" y="162" text-anchor="middle" fill="#FCD34D" font-size="9.5">False Alarm</text>

        <rect x="168" y="114" width="96" height="68" rx="8" fill="${accent}22" stroke="${accent}" stroke-width="1.5"/>
        <text x="216" y="144" text-anchor="middle" fill="#E0F2FE" font-size="13" font-weight="800">TN</text>
        <text x="216" y="162" text-anchor="middle" fill="#93C5FD" font-size="9.5">True Clear</text>

        <rect x="284" y="38" width="160" height="144" rx="10" fill="#0F172A" stroke="rgba(148,163,184,0.28)"/>
        <text x="364" y="68" text-anchor="middle" fill="${accent}" font-size="10.5" font-weight="700" font-family="Space Mono,monospace">Precision = TP/(TP+FP)</text>
        <text x="364" y="106" text-anchor="middle" fill="#FCA5A5" font-size="10.5" font-weight="700" font-family="Space Mono,monospace">Recall = TP/(TP+FN)</text>
        <text x="364" y="146" text-anchor="middle" fill="#86EFAC" font-size="11" font-weight="800" font-family="Space Mono,monospace">F1 = 2·P·R / (P+R)</text>
      `;
    },

    'unet-arch': (data, accent) => {
      return `
        <text x="86" y="24" text-anchor="middle" fill="${accent}" font-size="10" font-weight="700" font-family="Space Mono,monospace">ENCODER (WHAT)</text>
        <text x="374" y="24" text-anchor="middle" fill="#86EFAC" font-size="10" font-weight="700" font-family="Space Mono,monospace">DECODER (WHERE)</text>
        <!-- Encoder blocks -->
        <rect x="34" y="36" width="84" height="28" rx="6" fill="${accent}30" stroke="${accent}" stroke-width="1.6"/>
        <text x="76" y="54" text-anchor="middle" fill="#FFF" font-size="9.5" font-weight="700">256×256</text>
        <rect x="66" y="84" width="76" height="28" rx="6" fill="${accent}26" stroke="${accent}" stroke-width="1.6"/>
        <text x="104" y="102" text-anchor="middle" fill="#FFF" font-size="9.5" font-weight="700">128×128</text>
        <rect x="106" y="132" width="68" height="28" rx="6" fill="${accent}20" stroke="${accent}" stroke-width="1.6"/>
        <text x="140" y="150" text-anchor="middle" fill="#FFF" font-size="9.5" font-weight="700">64×64</text>
        <!-- Bottleneck -->
        <rect x="182" y="168" width="96" height="28" rx="7" fill="#A855F733" stroke="#A855F7" stroke-width="2"/>
        <text x="230" y="186" text-anchor="middle" fill="#F3E8FF" font-size="9.5" font-weight="700">BOTTLENECK</text>
        <!-- Decoder blocks -->
        <rect x="286" y="132" width="68" height="28" rx="6" fill="#5EC13224" stroke="#5EC132" stroke-width="1.6"/>
        <text x="320" y="150" text-anchor="middle" fill="#DCFCE7" font-size="9.5" font-weight="700">64×64</text>
        <rect x="318" y="84" width="76" height="28" rx="6" fill="#5EC13230" stroke="#5EC132" stroke-width="1.6"/>
        <text x="356" y="102" text-anchor="middle" fill="#DCFCE7" font-size="9.5" font-weight="700">128×128</text>
        <rect x="342" y="36" width="84" height="28" rx="6" fill="#5EC13240" stroke="#5EC132" stroke-width="2"/>
        <text x="384" y="54" text-anchor="middle" fill="#FFFFFF" font-size="9.5" font-weight="800">MASK 256²</text>
        <!-- Skip connections -->
        <line x1="120" y1="50" x2="338" y2="50" stroke="#F59E0B" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arrAmb)"/>
        <line x1="144" y1="98" x2="314" y2="98" stroke="#F59E0B" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arrAmb)"/>
        <line x1="176" y1="146" x2="282" y2="146" stroke="#F59E0B" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arrAmb)"/>
        <text x="230" y="44" text-anchor="middle" fill="#FCD34D" font-size="9" font-weight="700" font-family="Space Mono,monospace">SKIP CONNECTIONS (SHARP EDGES)</text>
      `;
    },

    'dual-track': (data, accent) => {
      const a = data.trackA || [];
      const b = data.trackB || [];
      return `
        <rect x="16" y="16" width="206" height="140" rx="10" fill="#0F172A" stroke="${accent}" stroke-width="1.5"/>
        <text x="119" y="38" text-anchor="middle" fill="${accent}" font-size="10.5" font-weight="700" font-family="Space Mono,monospace">TRACK A · INTUITION</text>
        ${a.map((t, i) => `<text x="30" y="${66 + i * 28}" fill="#E2E8F0" font-size="11" font-family="Inter,sans-serif">• ${esc(t)}</text>`).join('')}

        <rect x="238" y="16" width="206" height="140" rx="10" fill="#0F172A" stroke="#5EC132" stroke-width="1.5"/>
        <text x="341" y="38" text-anchor="middle" fill="#86EFAC" font-size="10.5" font-weight="700" font-family="Space Mono,monospace">TRACK B · CODE STRETCH</text>
        ${b.map((t, i) => `<text x="252" y="${66 + i * 28}" fill="#DCFCE7" font-size="11" font-family="Inter,sans-serif">• ${esc(t)}</text>`).join('')}

        <rect x="60" y="168" width="340" height="32" rx="16" fill="${accent}22" stroke="${accent}"/>
        <text x="230" y="188" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="700" font-family="Inter,sans-serif">${esc(data.shared || 'Shared Classroom Outcome')}</text>
      `;
    },

    'myth-shield': (data, accent) => {
      const L = data.leftItems || [];
      const R = data.rightItems || [];
      return `
        <rect x="16" y="18" width="204" height="178" rx="10" fill="#EF444418" stroke="#EF4444" stroke-width="1.5"/>
        <text x="118" y="42" text-anchor="middle" fill="#FCA5A5" font-size="11" font-weight="700" font-family="Space Mono,monospace">✕ ${esc(data.leftTitle || 'RISK')}</text>
        ${L.map((t, i) => `<text x="30" y="${76 + i * 36}" fill="#FECACA" font-size="11" font-family="Inter,sans-serif">– ${esc(t)}</text>`).join('')}

        <rect x="240" y="18" width="204" height="178" rx="10" fill="#5EC1321A" stroke="#5EC132" stroke-width="1.6"/>
        <text x="342" y="42" text-anchor="middle" fill="#86EFAC" font-size="11" font-weight="700" font-family="Space Mono,monospace">✓ ${esc(data.rightTitle || 'ENGINEERING')}</text>
        ${R.map((t, i) => `<text x="254" y="${76 + i * 36}" fill="#DCFCE7" font-size="11" font-family="Inter,sans-serif">+ ${esc(t)}</text>`).join('')}
      `;
    },

    'augment-grid': (data, accent) => {
      const tiles = [
        { label: 'Original', x: 20, rot: 0, flip: 1, col: accent },
        { label: 'Flip H', x: 128, rot: 0, flip: -1, col: '#5EC132' },
        { label: 'Rotate +15°', x: 236, rot: 15, flip: 1, col: '#A855F7' },
        { label: 'Zoom + Bright', x: 344, rot: -10, flip: 1, col: '#F59E0B' }
      ];
      return `<text x="230" y="24" text-anchor="middle" fill="#86EFAC" font-size="10.5" font-weight="700" font-family="Space Mono,monospace">1 TRAINING IMAGE → 4 REALISTIC VARIATIONS</text>` +
        tiles.map((t) => `
          <rect x="${t.x}" y="42" width="96" height="112" rx="10" fill="#0F172A" stroke="${t.col}" stroke-width="1.5"/>
          <g transform="translate(${t.x + 48}, 96) rotate(${t.rot}) scale(${t.flip}, 1)">
            <polygon points="-18,18 0,-22 20,18" fill="${t.col}38" stroke="${t.col}" stroke-width="2"/>
            <circle cx="8" cy="-8" r="5" fill="#F8FAFC"/>
          </g>
          <text x="${t.x + 48}" y="176" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-weight="600">${t.label}</text>
        `).join('') +
        `<text x="230" y="202" text-anchor="middle" fill="#94A3B8" font-size="9.5">Applied on-the-fly during Training only — never on Validation / Test</text>`;
    },

    'label-formats': (data, accent) => {
      return `
        <!-- Left image with bbox -->
        <rect x="18" y="22" width="160" height="170" rx="10" fill="#0F172A" stroke="rgba(148,163,184,0.28)"/>
        <rect x="52" y="58" width="84" height="92" rx="4" fill="#5EC13224" stroke="#5EC132" stroke-width="2" stroke-dasharray="5 3"/>
        <circle cx="94" cy="104" r="4" fill="#F59E0B"/>
        <text x="56" y="52" fill="#86EFAC" font-size="9.5" font-weight="700" font-family="Space Mono,monospace">cls:0 [cx,cy,w,h]</text>
        <text x="98" y="176" text-anchor="middle" fill="#94A3B8" font-size="9.5">Annotated Target</text>

        <!-- Right comparison -->
        <rect x="194" y="22" width="248" height="78" rx="9" fill="#0F172A" stroke="${accent}" stroke-width="1.4"/>
        <text x="208" y="42" fill="${accent}" font-size="10" font-weight="700" font-family="Space Mono,monospace">YOLO (.txt · Normalized 0–1)</text>
        <text x="208" y="66" fill="#F8FAFC" font-size="11" font-family="Space Mono,monospace">0 0.52 0.48 0.24 0.30</text>
        <text x="208" y="86" fill="#94A3B8" font-size="9.5">1 text file per image · fast detection</text>

        <rect x="194" y="114" width="248" height="78" rx="9" fill="#0F172A" stroke="#5EC132" stroke-width="1.4"/>
        <text x="208" y="134" fill="#86EFAC" font-size="10" font-weight="700" font-family="Space Mono,monospace">COCO (.json · Pixel Coords + Masks)</text>
        <text x="208" y="158" fill="#DCFCE7" font-size="10.5" font-family="Space Mono,monospace">{"bbox":[52,58,84,92],"cat":1}</text>
        <text x="208" y="178" fill="#94A3B8" font-size="9.5">Master manifest · boxes + polygons</text>
      `;
    },

    'code-anatomy': (data, accent) => {
      const lines = data.lines || [];
      return `
        <rect x="20" y="18" width="420" height="178" rx="11" fill="#0B1220" stroke="${accent}" stroke-width="1.4"/>
        <rect x="20" y="18" width="420" height="28" rx="11" fill="#1E293B"/>
        <circle cx="38" cy="32" r="4.5" fill="#EF4444"/><circle cx="54" cy="32" r="4.5" fill="#F59E0B"/><circle cx="70" cy="32" r="4.5" fill="#22C55E"/>
        <text x="90" y="36" fill="#CBD5E1" font-size="10" font-weight="700" font-family="Space Mono,monospace">${esc(data.title || 'notebook.py')}</text>
        ${lines.map((ln, i) => `
          <text x="34" y="${74 + i * 28}" fill="#64748B" font-size="10.5" font-family="Space Mono,monospace">${i + 1}</text>
          <text x="54" y="${74 + i * 28}" fill="${i === lines.length - 1 ? '#86EFAC' : '#E2E8F0'}" font-size="10.8" font-family="Space Mono,monospace">${esc(ln)}</text>
        `).join('')}
      `;
    },

    'summary-pillars': (data, accent) => {
      const pillars = data.pillars || ['Anchor 1', 'Anchor 2', 'Anchor 3'];
      return pillars.map((p, i) => {
        const x = 18 + i * 146;
        return `
          <rect x="${x}" y="22" width="132" height="114" rx="11" fill="#0F172A" stroke="${accent}" stroke-width="1.5"/>
          <circle cx="${x + 66}" cy="52" r="16" fill="${accent}2A" stroke="${accent}" stroke-width="1.6"/>
          <text x="${x + 66}" y="57" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800" font-family="Space Mono,monospace">${i + 1}</text>
          <foreignObject x="${x + 8}" y="78" width="116" height="50">
            <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Inter,sans-serif;font-size:11.5px;line-height:1.3;font-weight:700;color:#F8FAFC;text-align:center;">${esc(p)}</div>
          </foreignObject>
        `;
      }).join('') + `
        <rect x="48" y="154" width="364" height="40" rx="20" fill="#5EC13226" stroke="#5EC132" stroke-width="1.6"/>
        <text x="230" y="179" text-anchor="middle" fill="#DCFCE7" font-size="11.5" font-weight="700" font-family="Inter,sans-serif">${esc(data.next || 'Ready for Next Module →')}</text>
      `;
    }
  };

  window.renderAI4LLVisual = function (visual, accent) {
    if (!visual || !visual.type) return '';
    const fn = RENDERERS[visual.type] || RENDERERS['summary-pillars'];
    const svg = wrapSvg(accent || '#38BDF8', fn(visual.data || {}, accent || '#38BDF8'));
    return svg;
  };
})();
