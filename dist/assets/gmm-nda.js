/**
 * GMM Engineering — Controlled 1-Page Aerospace-Grade NDD PDF Generator & Forensic Audit Logger
 * Zero external dependencies: builds a crisp single-page A4 vector PDF directly in-browser
 * stamped with the requester's live IP, geo/colo trace, SHA-256 device fingerprint, and UTC+3 timestamp.
 * Filename: "Gmm Engineering NDD for [<IP> - <DEVICE_FP>].pdf"
 */
(function () {
  'use strict';

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }

  function getUtc3Timestamp() {
    const now = new Date();
    const utc3 = new Date(now.getTime() + 3 * 3600 * 1000);
    const yyyy = utc3.getUTCFullYear();
    const mm = pad2(utc3.getUTCMonth() + 1);
    const dd = pad2(utc3.getUTCDate());
    const hh = pad2(utc3.getUTCHours());
    const mi = pad2(utc3.getUTCMinutes());
    const ss = pad2(utc3.getUTCSeconds());
    return {
      human: `${yyyy}-${mm}-${dd} ${hh}:${mi}:${ss} UTC+3`,
      compact: `${String(yyyy).slice(2)}${mm}${dd}-${hh}${mi}${ss}`
    };
  }

  async function computeDeviceFingerprint() {
    const nav = window.navigator || {};
    const scr = window.screen || {};
    const tz = (Intl && Intl.DateTimeFormat) ? (Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC') : 'UTC';
    const raw = [
      nav.userAgent || '',
      nav.platform || '',
      nav.language || '',
      String(nav.hardwareConcurrency || ''),
      String(nav.deviceMemory || ''),
      `${scr.width || 0}x${scr.height || 0}x${scr.colorDepth || 0}`,
      String(window.devicePixelRatio || 1),
      tz
    ].join('|');

    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      try {
        const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw));
        const hex = Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
        return 'FP-' + hex.slice(0, 12);
      } catch (_) {}
    }
    // Deterministic FNV-1a fallback if SubtleCrypto is unavailable on insecure origin
    let h = 2166136261;
    for (let i = 0; i < raw.length; i++) {
      h ^= raw.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return 'FP-' + (h >>> 0).toString(16).toUpperCase().padStart(8, '0');
  }

  async function resolveClientTrace() {
    let ip = 'UNKNOWN-IP';
    let loc = 'UNKNOWN';
    let colo = 'EDGE';
    try {
      const r = await fetch('/cdn-cgi/trace', { cache: 'no-store' });
      if (r.ok) {
        const txt = await r.text();
        txt.split('\n').forEach((line) => {
          const idx = line.indexOf('=');
          if (idx > 0) {
            const k = line.slice(0, idx).trim();
            const v = line.slice(idx + 1).trim();
            if (k === 'ip' && v) ip = v;
            else if (k === 'loc' && v) loc = v;
            else if (k === 'colo' && v) colo = v;
          }
        });
      }
    } catch (_) {}

    if (ip === 'UNKNOWN-IP') {
      try {
        const r2 = await fetch('https://api64.ipify.org?format=json', { cache: 'no-store' });
        if (r2.ok) {
          const j = await r2.json();
          if (j && j.ip) ip = j.ip;
        }
      } catch (_) {}
    }
    return { ip, loc, colo };
  }

  function pdfEsc(s) {
    return String(s || '')
      .replace(/[^\x20-\x7E]/g, (ch) => {
        const map = { 'ü': 'u', 'Ü': 'U', 'ş': 's', 'Ş': 'S', 'ğ': 'g', 'Ğ': 'G', 'ı': 'i', 'İ': 'I', 'ö': 'o', 'Ö': 'O', 'ç': 'c', 'Ç': 'C', '·': '-', '—': '-', '–': '-' };
        return map[ch] || ' ';
      })
      .replace(/\\/g, '\\\\')
      .replace(/\(/g, '\\(')
      .replace(/\)/g, '\\)');
  }

  function wrapLines(text, maxChars) {
    const words = String(text).split(/\s+/);
    const lines = [];
    let cur = '';
    for (let i = 0; i < words.length; i++) {
      const w = words[i];
      if (!cur) cur = w;
      else if ((cur.length + 1 + w.length) <= maxChars) cur += ' ' + w;
      else { lines.push(cur); cur = w; }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function buildSinglePageNdaPdf(meta) {
    // A4 Portrait: 595.28 x 841.89 pt (PDF origin is bottom-left)
    const H = 841.89;
    const ops = [];
    const yTop = (top) => (H - top).toFixed(2);

    const fillRect = (x, top, w, h, r, g, b) => {
      ops.push(`${r} ${g} ${b} rg ${x.toFixed(2)} ${(H - top - h).toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re f`);
    };
    const strokeRect = (x, top, w, h, r, g, b, lw) => {
      ops.push(`${lw || 0.7} w ${r} ${g} ${b} RG ${x.toFixed(2)} ${(H - top - h).toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re S`);
    };
    const line = (x1, top1, x2, top2, r, g, b, lw) => {
      ops.push(`${lw || 0.7} w ${r} ${g} ${b} RG ${x1.toFixed(2)} ${yTop(top1)} m ${x2.toFixed(2)} ${yTop(top2)} l S`);
    };
    const text = (x, top, str, font, size, r, g, b) => {
      ops.push(`BT /${font} ${size} Tf ${r} ${g} ${b} rg ${x.toFixed(2)} ${yTop(top)} Td (${pdfEsc(str)}) Tj ET`);
    };

    // 1) GMM Engineering Letterhead Bars
    fillRect(0, 0, 595.28, 7, 0.043, 0.067, 0.125);
    fillRect(0, 7, 380, 3, 0.369, 0.757, 0.196);
    fillRect(380, 7, 215.28, 3, 0.286, 0.435, 0.745);

    // Geometric GMM Brand Mark (Vector Letterhead Emblem)
    fillRect(42, 22, 34, 34, 0.043, 0.067, 0.125);
    strokeRect(42, 22, 34, 34, 0.369, 0.757, 0.196, 1.4);
    text(47.5, 43.5, 'GMM', 'F2', 10.5, 0.369, 0.757, 0.196);

    text(86, 33, 'GMM ENGINEERING', 'F2', 13.5, 0.043, 0.067, 0.125);
    text(86, 45, 'Mission-Critical Systems Architecture | Orbital & Harsh-Environment Edge R&D', 'F1', 7.6, 0.28, 0.34, 0.42);
    text(86, 55, 'Kocaeli, Turkiye  |  gmmengineering.com  |  ai@gmmengineering.com', 'F1', 7.1, 0.45, 0.51, 0.59);

    // Controlled Document Stamp (Top-Right)
    fillRect(416, 22, 137, 34, 0.965, 0.976, 0.992);
    strokeRect(416, 22, 137, 34, 0.286, 0.435, 0.745, 0.8);
    text(424, 33, 'CONTROLLED TECHNICAL NDD', 'F2', 7.2, 0.043, 0.067, 0.125);
    text(424, 43, 'ID: ' + meta.docId, 'F3', 6.8, 0.286, 0.435, 0.745);
    text(424, 52, 'CLASS: AEROSPACE / ORBITAL R&D', 'F2', 6.2, 0.25, 0.56, 0.14);

    line(42, 65, 553, 65, 0.85, 0.88, 0.92, 0.8);

    // 2) Main Legal Title
    text(42, 84, 'MUTUAL NON-DISCLOSURE & TECHNICAL DATA PROTECTION AGREEMENT (NDD)', 'F2', 11.0, 0.043, 0.067, 0.125);
    text(42, 96, 'Aerospace, Avionics, Orbital Maintenance & Harsh-Environment Autonomous Systems Briefing Protocol', 'F1', 7.8, 0.28, 0.34, 0.42);

    // 3) Forensic Digital Watermark Box (Unique per Requester IP + Device FP)
    fillRect(42, 105, 511, 40, 0.965, 0.976, 0.992);
    strokeRect(42, 105, 511, 40, 0.85, 0.88, 0.92, 0.7);
    fillRect(42, 105, 3.5, 40, 0.369, 0.757, 0.196);
    text(52, 118, `REQUESTER TRACE:  IP: ${meta.ip}   |   LOC: ${meta.loc} (${meta.colo})   |   DEVICE: ${meta.fp}`, 'F3', 7.1, 0.043, 0.067, 0.125);
    text(52, 130, `ISSUED (UTC+3):   ${meta.tsHuman}   |   DOC ID: ${meta.docId}`, 'F3', 7.1, 0.28, 0.34, 0.42);
    text(52, 140, 'CHAIN-OF-CUSTODY: This unique copy is digitally fingerprinted and logged upon retrieval.', 'F1', 6.7, 0.45, 0.51, 0.59);

    // 4) 7 Aerospace-Grade Clauses (Zero Direct Agency References)
    const clauses = [
      ['1. PURPOSE & PROTECTED SCOPE',
       'This Mutual Non-Disclosure & Technical Data Protection Agreement ("Agreement") governs the exchange of confidential technical, architectural, simulation, algorithmic, and operational information between GMM Engineering ("Disclosing Party") and the undersigned recipient ("Receiving Party") solely for evaluating potential R&D, system architecture, avionics, autonomous micro-robotics, and orbital maintenance collaboration ("Purpose").'],
      ['2. DEFINITION OF CONFIDENTIAL & CONTROLLED TECHNICAL DATA',
       '"Confidential Information" includes all non-public designs, propulsion or attitude-control concepts, flight-grade software, telemetry protocols, RF/energy-transfer architectures, simulation models, source code, prototypes, schematics, test datasets, trade secrets, and oral briefings disclosed in any medium, whether or not explicitly marked confidential.'],
      ['3. STANDARD OF CARE, ACCESS CONTROL & NEED-TO-KNOW',
       'Receiving Party shall safeguard Confidential Information using at least the same degree of care applied to mission-critical aerospace technical data - and never less than reasonable industry care. Access shall be restricted strictly on a documented need-to-know basis to authorized personnel bound by written confidentiality obligations no less restrictive than this Agreement.'],
      ['4. NON-USE, NO REVERSE ENGINEERING & NON-DISCLOSURE',
       'Receiving Party shall not: (a) use Confidential Information for any purpose other than the Purpose; (b) disclose, publish, or transmit any portion to third parties or external AI/cloud training systems without prior written consent; or (c) reverse-engineer, disassemble, replicate, or derive competing architectures or patent filings from disclosed materials.'],
      ['5. EXPORT, REGULATORY & DIGITAL TRACEABILITY COMPLIANCE',
       'Both Parties agree to handle controlled technical data in compliance with applicable national and international aerospace, dual-use, and data-protection regulations. Receiving Party acknowledges that this briefing copy carries an embedded cryptographic device fingerprint and network origin record solely for audit integrity.'],
      ['6. OWNERSHIP, RETURN & DESTRUCTION',
       'All intellectual property rights remain exclusively with the Disclosing Party. No license or transfer is implied. Upon written request or termination of discussions, Receiving Party shall immediately cease use and certify destruction or return of all tangible and electronic copies within ten (10) business days.'],
      ['7. TERM, SURVIVAL & GOVERNING LAW',
       'Confidentiality obligations survive for five (5) years from disclosure, and indefinitely for trade secrets. Monetary damages being insufficient for unauthorized disclosure, Disclosing Party is entitled to immediate injunctive relief. Governed by the laws of the Republic of Turkiye (Kocaeli Courts & Enforcement Offices), without prejudice to international arbitral enforcement.']
    ];

    let curY = 162;
    clauses.forEach(([head, body]) => {
      text(42, curY, head, 'F2', 8.1, 0.043, 0.067, 0.125);
      curY += 12;
      const lines = wrapLines(body, 108);
      lines.forEach((ln) => {
        text(42, curY, ln, 'F1', 7.6, 0.14, 0.18, 0.24);
        curY += 10.2;
      });
      curY += 7.5;
    });

    // 5) Mutual Execution Signature Block
    const sigY = 684;
    line(42, sigY - 10, 553, sigY - 10, 0.85, 0.88, 0.92, 0.8);
    text(42, sigY + 2, 'IN WITNESS WHEREOF, the Parties execute this Agreement for controlled technical briefing access:', 'F2', 7.5, 0.043, 0.067, 0.125);

    fillRect(42, sigY + 12, 244, 92, 0.965, 0.976, 0.992);
    strokeRect(42, sigY + 12, 244, 92, 0.85, 0.88, 0.92, 0.7);
    text(52, sigY + 26, 'DISCLOSING PARTY: GMM ENGINEERING', 'F2', 7.6, 0.043, 0.067, 0.125);
    text(52, sigY + 41, 'Authorized Rep:  M. Murat Gunes (Principal Architect)', 'F1', 7.2, 0.28, 0.34, 0.42);
    text(52, sigY + 55, 'Entity:          GMM Engineering Parent Group, Kocaeli', 'F1', 7.2, 0.28, 0.34, 0.42);
    text(52, sigY + 73, 'Signature:       ___________________________________', 'F1', 7.2, 0.28, 0.34, 0.42);
    text(52, sigY + 90, 'Date:            ___________________  Stamp / Seal', 'F1', 7.2, 0.28, 0.34, 0.42);

    fillRect(302, sigY + 12, 251, 92, 0.965, 0.976, 0.992);
    strokeRect(302, sigY + 12, 251, 92, 0.85, 0.88, 0.92, 0.7);
    text(312, sigY + 26, 'RECEIVING PARTY (BRIEFING REQUESTER)', 'F2', 7.6, 0.043, 0.067, 0.125);
    text(312, sigY + 41, 'Full Name & Title: _________________________________', 'F1', 7.2, 0.28, 0.34, 0.42);
    text(312, sigY + 55, 'Organization:      _________________________________', 'F1', 7.2, 0.28, 0.34, 0.42);
    text(312, sigY + 73, 'Signature:         _________________________________', 'F1', 7.2, 0.28, 0.34, 0.42);
    text(312, sigY + 90, 'Date & Email:      _________________________________', 'F1', 7.2, 0.28, 0.34, 0.42);

    // 6) Footer + Forensic Watermark Line
    line(42, 804, 553, 804, 0.85, 0.88, 0.92, 0.6);
    text(42, 816, `GMM Engineering Controlled Mutual NDD | Return signed copy to ai@gmmengineering.com | Trace: ${meta.ip} / ${meta.fp}`, 'F1', 6.4, 0.45, 0.51, 0.59);
    text(472, 816, 'PAGE 1 OF 1 - VERIFIED', 'F2', 6.5, 0.286, 0.435, 0.745);
    fillRect(0, 836, 595.28, 5.89, 0.043, 0.067, 0.125);

    const stream = ops.join('\n');
    const objects = [
      '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
      '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
      '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> >> /Contents 7 0 R >> endobj',
      '4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj',
      '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj',
      '6 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Courier >> endobj',
      `7 0 obj << /Length ${stream.length} >> stream\n${stream}\nendstream endobj`
    ];

    let pdf = '%PDF-1.4\n';
    const offsets = [0];
    objects.forEach((obj) => {
      offsets.push(pdf.length);
      pdf += obj + '\n';
    });
    const xrefPos = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
    for (let i = 1; i <= objects.length; i++) {
      pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
    }
    pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;
    return new Blob([pdf], { type: 'application/pdf' });
  }

  async function logNdaDownload(payload) {
    try {
      const prev = JSON.parse(localStorage.getItem('gmm_nda_audit_v1') || '[]');
      prev.unshift(payload);
      localStorage.setItem('gmm_nda_audit_v1', JSON.stringify(prev.slice(0, 25)));
    } catch (_) {}

    // Fire-and-forget forensic audit beacon to GMM telemetry endpoint
    try {
      await fetch('/api/nda-log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true
      });
    } catch (_) {}
  }

  window.downloadGmmNdaPdf = async function (triggerEl) {
    const origText = triggerEl ? triggerEl.textContent : '';
    if (triggerEl) {
      triggerEl.style.pointerEvents = 'none';
      triggerEl.textContent = 'Generating Controlled NDD PDF...';
    }
    try {
      const [trace, fp] = await Promise.all([resolveClientTrace(), computeDeviceFingerprint()]);
      const ts = getUtc3Timestamp();
      const safeIp = String(trace.ip).replace(/[^0-9a-zA-Z.:_-]/g, '_').replace(/:/g, '-');
      const docId = `GMM-NDD-${ts.compact}-${fp.slice(3, 7)}`;
      const filename = `Gmm Engineering NDD for [${safeIp} - ${fp}].pdf`;

      const meta = {
        docId,
        ip: trace.ip,
        loc: trace.loc,
        colo: trace.colo,
        fp,
        tsHuman: ts.human,
        filename
      };

      const blob = buildSinglePageNdaPdf(meta);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 15000);

      await logNdaDownload({
        timestamp_utc3: ts.human,
        doc_id: docId,
        ip: trace.ip,
        location: `${trace.loc} / ${trace.colo}`,
        device_fp: fp,
        user_agent: (navigator.userAgent || '').slice(0, 140),
        source_page: window.location.href,
        pdf_filename: filename,
        status: 'DOWNLOADED'
      });

      if (triggerEl) {
        triggerEl.textContent = 'NDD PDF Downloaded ✓';
        setTimeout(() => {
          triggerEl.textContent = origText;
          triggerEl.style.pointerEvents = '';
        }, 3200);
      }
    } catch (e) {
      if (triggerEl) {
        triggerEl.textContent = origText;
        triggerEl.style.pointerEvents = '';
      }
    }
  };
})();
