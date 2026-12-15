/**
 * GMM Engineering — Universal Mutual NDA (Revision 1215) Dynamic PDF Generator & Forensic Audit Logger
 * Zero external dependencies: builds a crisp single-page A4 vector + embedded-logo PDF directly in-browser
 * stamped with edge-verified IP, geo/ASN/colo trace, Cloudflare Ray ID, SHA-256 device fingerprint,
 * and UTC+3 timestamp, and actively logs every download (including PDF SHA-256) to Cloudflare D1 + Google Sheets.
 * Filename: "1215 Gmm Engineering Universal NDA for [<IP> - <DEVICE_FP>].pdf"
 */
(function () {
  'use strict';

  const NDA_REV = '1215';
  const LOGO_W = 320;
  const LOGO_H = 167;
  const LOGO_JPEG_B64 = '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';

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

  function b64ToBytes(b64) {
    if (typeof atob === 'function') {
      const bin = atob(b64);
      const out = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
      return out;
    }
    if (typeof Buffer !== 'undefined') {
      return new Uint8Array(Buffer.from(b64, 'base64'));
    }
    return new Uint8Array(0);
  }

  function strToAsciiBytes(str) {
    const out = new Uint8Array(str.length);
    for (let i = 0; i < str.length; i++) out[i] = str.charCodeAt(i) & 0xFF;
    return out;
  }

  async function sha256HexBytes(u8) {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      try {
        const buf = await crypto.subtle.digest('SHA-256', u8);
        return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
      } catch (_) {}
    }
    return '';
  }

  async function computeDeviceFingerprint() {
    const nav = (typeof window !== 'undefined' && window.navigator) ? window.navigator : {};
    const scr = (typeof window !== 'undefined' && window.screen) ? window.screen : {};
    const tz = (typeof Intl !== 'undefined' && Intl.DateTimeFormat)
      ? (Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC')
      : 'UTC';
    const raw = [
      nav.userAgent || '',
      nav.platform || '',
      nav.language || '',
      String(nav.hardwareConcurrency || ''),
      String(nav.deviceMemory || ''),
      `${scr.width || 0}x${scr.height || 0}x${scr.colorDepth || 0}`,
      String((typeof window !== 'undefined' && window.devicePixelRatio) || 1),
      tz
    ].join('|');

    if (typeof crypto !== 'undefined' && crypto.subtle && typeof TextEncoder !== 'undefined') {
      try {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw));
        const hex = Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
        return 'FP-' + hex.slice(0, 12);
      } catch (_) {}
    }
    let h = 2166136261;
    for (let i = 0; i < raw.length; i++) {
      h ^= raw.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return 'FP-' + (h >>> 0).toString(16).toUpperCase().padStart(8, '0');
  }

  async function resolveClientTrace() {
    const fallbackTs = getUtc3Timestamp();
    const out = {
      ip: 'UNKNOWN-IP',
      country: 'UNKNOWN',
      city: '',
      colo: 'EDGE',
      asn: '',
      as_org: '',
      cf_ray: '',
      tsHuman: fallbackTs.human,
      tsCompact: fallbackTs.compact
    };

    // 1) Primary: Authoritative Cloudflare Edge trace from our audit worker
    try {
      const r = await fetch('/api/nda-log/trace', { cache: 'no-store' });
      if (r.ok) {
        const j = await r.json();
        if (j && j.ok) {
          if (j.ip) out.ip = j.ip;
          if (j.country) out.country = j.country;
          if (j.city) out.city = j.city;
          if (j.colo) out.colo = j.colo;
          if (j.asn) out.asn = j.asn;
          if (j.as_org) out.as_org = j.as_org;
          if (j.cf_ray) out.cf_ray = j.cf_ray;
          if (j.server_utc3) out.tsHuman = j.server_utc3;
          if (j.compact_ts) out.tsCompact = j.compact_ts;
          return out;
        }
      }
    } catch (_) {}

    // 2) Fallback: Cloudflare /cdn-cgi/trace
    try {
      const r = await fetch('/cdn-cgi/trace', { cache: 'no-store' });
      if (r.ok) {
        const txt = await r.text();
        txt.split('\n').forEach((line) => {
          const idx = line.indexOf('=');
          if (idx > 0) {
            const k = line.slice(0, idx).trim();
            const v = line.slice(idx + 1).trim();
            if (k === 'ip' && v) out.ip = v;
            else if (k === 'loc' && v) out.country = v;
            else if (k === 'colo' && v) out.colo = v;
          }
        });
      }
    } catch (_) {}

    // 3) Fallback: Public IP resolver
    if (out.ip === 'UNKNOWN-IP') {
      try {
        const r2 = await fetch('https://api64.ipify.org?format=json', { cache: 'no-store' });
        if (r2.ok) {
          const j = await r2.json();
          if (j && j.ip) out.ip = j.ip;
        }
      } catch (_) {}
    }
    return out;
  }

  function pdfEsc(s) {
    return String(s || '')
      .replace(/[^\x20-\x7E]/g, (ch) => {
        const map = {
          'ü': 'u', 'Ü': 'U', 'ş': 's', 'Ş': 'S', 'ğ': 'g', 'Ğ': 'G',
          'ı': 'i', 'İ': 'I', 'ö': 'o', 'Ö': 'O', 'ç': 'c', 'Ç': 'C',
          '·': '-', '—': '-', '–': '-', '“': '"', '”': '"', '‘': "'", '’': "'"
        };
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

  function buildSinglePageNdaPdfBytes(meta) {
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

    // Real GMM Engineering Logo (Embedded DCTDecode JPEG XObject /Im1)
    const logoDispW = 64.0;
    const logoDispH = 33.4;
    const logoX = 40.0;
    const logoBottomY = H - 22.0 - logoDispH;
    ops.push(`q ${logoDispW.toFixed(2)} 0 0 ${logoDispH.toFixed(2)} ${logoX.toFixed(2)} ${logoBottomY.toFixed(2)} cm /Im1 Do Q`);

    // Corporate Header Text (cleanly spaced with zero overlap against stamp box)
    text(114, 32, 'GMM ENGINEERING', 'F2', 13.0, 0.043, 0.067, 0.125);
    text(114, 43.5, 'Multi-Disciplinary Systems Architecture | Applied AI & R&D', 'F1', 7.4, 0.28, 0.34, 0.42);
    text(114, 53.5, 'Kocaeli, Turkiye  |  gmmengineering.com  |  ai@gmmengineering.com', 'F1', 6.9, 0.45, 0.51, 0.59);

    // Controlled Document Stamp (Top-Right)
    fillRect(410, 21, 145, 36, 0.965, 0.976, 0.992);
    strokeRect(410, 21, 145, 36, 0.286, 0.435, 0.745, 0.85);
    text(418, 32, 'CONTROLLED MUTUAL NDA', 'F2', 7.2, 0.043, 0.067, 0.125);
    text(418, 42, 'REV 1215 | ' + meta.docId.replace('GMM-NDA-1215-', ''), 'F3', 6.4, 0.286, 0.435, 0.745);
    text(418, 51.5, 'SCOPE: UNIVERSAL / ALL SECTORS', 'F2', 6.0, 0.23, 0.56, 0.11);

    line(40, 64, 555, 64, 0.85, 0.88, 0.92, 0.8);

    // 2) Main Legal Title
    text(40, 81, 'UNIVERSAL MUTUAL NON-DISCLOSURE & CONFIDENTIALITY AGREEMENT (NDA - REV. 1215)', 'F2', 9.9, 0.043, 0.067, 0.125);
    text(40, 92, 'Subject-Matter Independent Multi-Sector Protection Protocol - Applicable to Any Project, R&D, Clinical, Engineering, or Commercial Engagement', 'F1', 6.9, 0.28, 0.34, 0.42);

    // 3) Forensic Digital Watermark Box (Edge-Verified IP + Geo + ASN + Device FP + CF-Ray)
    const locDisplay = [meta.city, meta.country, meta.colo ? '(' + meta.colo + ')' : ''].filter(Boolean).join(' / ') || 'EDGE';
    const rayDisplay = meta.cf_ray ? meta.cf_ray.slice(0, 20) : 'EDGE-DIRECT';
    fillRect(40, 100, 515, 41, 0.965, 0.976, 0.992);
    strokeRect(40, 100, 515, 41, 0.85, 0.88, 0.92, 0.7);
    fillRect(40, 100, 3.5, 41, 0.369, 0.757, 0.196);
    text(50, 112.5, `REQUESTER TRACE:  IP: ${meta.ip}  |  LOC: ${locDisplay}  |  DEVICE: ${meta.fp}`, 'F3', 6.8, 0.043, 0.067, 0.125);
    text(50, 124, `ISSUED (UTC+3):   ${meta.tsHuman}  |  DOC ID: ${meta.docId}  |  RAY: ${rayDisplay}`, 'F3', 6.7, 0.28, 0.34, 0.42);
    text(50, 134.5, 'CHAIN-OF-CUSTODY: Cryptographically fingerprinted and logged in an immutable audit ledger upon retrieval for evidentiary verification.', 'F1', 6.4, 0.45, 0.51, 0.59);

    // 4) 7 Universal, Subject-Matter-Independent Clauses (Rev. 1215)
    const clauses = [
      ['1. PURPOSE & SUBJECT-MATTER INDEPENDENCE (UNIVERSAL SCOPE)',
       'This Universal Mutual Non-Disclosure & Confidentiality Agreement ("Agreement", Revision 1215) governs the disclosure and protection of confidential technical, scientific, clinical, architectural, operational, and commercial information exchanged between GMM Engineering ("Disclosing Party") and the undersigned party ("Receiving Party") for evaluating or executing any current or future project, R&D collaboration, briefing, consulting, engineering, licensing, or business relationship ("Purpose"), strictly independent of industry, domain, or subject matter. Without limiting its universal applicability, this Agreement covers all domains including medical, healthcare, biomedical & clinical AI/imaging; aerospace, avionics & orbital systems; defense & security; automotive & mobility; industrial automation & robotics; software, AI/ML & data platforms; electronics, hardware & embedded systems; energy, telecommunications, scientific/academic research, and enterprise or commercial ventures.'],
      ['2. DEFINITION OF CONFIDENTIAL & PROPRIETARY INFORMATION',
       '"Confidential Information" includes all non-public information disclosed in any form (written, electronic, visual, oral, physical, or sample), whether or not explicitly marked "Confidential", including without limitation: inventions, system architectures, medical/clinical algorithms, DICOM and biomedical pipelines, diagnostic models, software source code, AI weights/prompts/datasets, mechanical/PCB/hardware schematics, aerospace/avionics/propulsion/autonomous concepts, RF/telemetry/communication protocols, simulations, prototypes, validation & test data, business models, pricing, partner/customer lists, trade secrets, and strategic briefings.'],
      ['3. MUTUALITY, STANDARD OF CARE & ACCESS CONTROL',
       'The confidentiality obligations hereunder are mutual wherever either Party discloses Confidential Information. Receiving Party shall safeguard Confidential Information using at least the highest standard of care applied to mission-critical, safety-sensitive, or regulated data - and never less than reasonable industry care. Access shall be restricted strictly on a documented need-to-know basis to authorized personnel, clinicians, engineers, or advisors bound by written confidentiality obligations no less restrictive than this Agreement.'],
      ['4. NON-USE, NO REVERSE ENGINEERING & EXTERNAL AI PROHIBITION',
       'Receiving Party shall not: (a) use Confidential Information for any purpose other than the Purpose; (b) disclose, publish, transmit, or input any portion into third-party services or external AI/LLM/cloud model training systems without prior written consent; or (c) reverse-engineer, decompile, disassemble, replicate, benchmark for competing products, or derive patent, design, or intellectual property filings from disclosed materials.'],
      ['5. REGULATORY, SECTORAL & FORENSIC AUDIT COMPLIANCE',
       'Both Parties shall handle regulated or sensitive data in compliance with all applicable national and international laws, including healthcare/medical data and device regulations (e.g., KVKK, GDPR, HIPAA, MDR/FDA principles where applicable), dual-use/export control rules, and information security standards. Receiving Party acknowledges that this controlled briefing copy carries an embedded network origin trace, cryptographic device fingerprint, and immutable server-side audit record (IP, geo/ASN, timestamp, document ID, and SHA-256 integrity hash) maintained solely for legal chain-of-custody verification.'],
      ['6. INTELLECTUAL PROPERTY, NO LICENSE, RETURN & DESTRUCTION',
       'All intellectual property, ownership, and moral rights remain exclusively with the Disclosing Party. Nothing herein grants or implies any license, option, or transfer of rights. Upon written request or conclusion of discussions, Receiving Party shall immediately cease all use and certify the return or permanent destruction of all tangible and electronic copies within ten (10) business days.'],
      ['7. TERM, SURVIVAL, INJUNCTIVE RELIEF & GOVERNING LAW',
       'Confidentiality obligations survive for five (5) years from the date of each disclosure, and indefinitely for trade secrets and proprietary know-how. Because monetary damages are inadequate for unauthorized disclosure, Disclosing Party is entitled to immediate injunctive relief without waiving further legal remedies. This Agreement is governed by the laws of the Republic of Turkiye (Kocaeli Courts & Enforcement Offices), without prejudice to international arbitral or cross-border enforcement.']
    ];

    let curY = 156;
    clauses.forEach(([head, body]) => {
      text(40, curY, head, 'F2', 7.6, 0.043, 0.067, 0.125);
      curY += 10.6;
      const lines = wrapLines(body, 118);
      lines.forEach((ln) => {
        text(40, curY, ln, 'F1', 7.05, 0.14, 0.18, 0.24);
        curY += 9.35;
      });
      curY += 5.5;
    });

    // 5) Mutual Execution Signature Block (anchored cleanly above footer)
    const sigY = 690;
    line(40, sigY - 9, 555, sigY - 9, 0.85, 0.88, 0.92, 0.8);
    text(40, sigY + 2, 'IN WITNESS WHEREOF, the Parties execute this Universal Mutual NDA (Revision 1215) for controlled project & briefing access:', 'F2', 7.2, 0.043, 0.067, 0.125);

    fillRect(40, sigY + 11, 248, 90, 0.965, 0.976, 0.992);
    strokeRect(40, sigY + 11, 248, 90, 0.85, 0.88, 0.92, 0.7);
    text(50, sigY + 25, 'DISCLOSING PARTY: GMM ENGINEERING', 'F2', 7.3, 0.043, 0.067, 0.125);
    text(50, sigY + 40, 'Authorized Rep:  M. Murat Gunes (FDE / Principal Architect)', 'F1', 6.9, 0.28, 0.34, 0.42);
    text(50, sigY + 54, 'Entity:          GMM Engineering Parent Group, Kocaeli, TR', 'F1', 6.9, 0.28, 0.34, 0.42);
    text(50, sigY + 71, 'Signature:       ____________________________________', 'F1', 6.9, 0.28, 0.34, 0.42);
    text(50, sigY + 87, 'Date & Seal:     ____________________  Stamp / Seal', 'F1', 6.9, 0.28, 0.34, 0.42);

    fillRect(302, sigY + 11, 253, 90, 0.965, 0.976, 0.992);
    strokeRect(302, sigY + 11, 253, 90, 0.85, 0.88, 0.92, 0.7);
    text(312, sigY + 25, 'RECEIVING PARTY (COUNTERPARTY / REQUESTER)', 'F2', 7.3, 0.043, 0.067, 0.125);
    text(312, sigY + 40, 'Full Name / Title: __________________________________', 'F1', 6.9, 0.28, 0.34, 0.42);
    text(312, sigY + 54, 'Org / Project:     __________________________________', 'F1', 6.9, 0.28, 0.34, 0.42);
    text(312, sigY + 71, 'Signature:         __________________________________', 'F1', 6.9, 0.28, 0.34, 0.42);
    text(312, sigY + 87, 'Date & Email:      __________________________________', 'F1', 6.9, 0.28, 0.34, 0.42);

    // 6) Footer + Forensic Watermark Line
    line(40, 806, 555, 806, 0.85, 0.88, 0.92, 0.6);
    text(40, 818, `GMM Engineering Universal Mutual NDA (Rev. 1215) | Return signed copy to ai@gmmengineering.com | Trace: ${meta.ip} / ${meta.fp}`, 'F1', 6.2, 0.45, 0.51, 0.59);
    text(476, 818, 'PAGE 1 OF 1 - VERIFIED', 'F2', 6.3, 0.286, 0.435, 0.745);
    fillRect(0, 836, 595.28, 5.89, 0.043, 0.067, 0.125);

    // Assemble byte-accurate PDF 1.4 with binary JPEG XObject (/Im1)
    const contentStreamBytes = strToAsciiBytes(ops.join('\n'));
    const logoBytes = b64ToBytes(LOGO_JPEG_B64);

    const chunks = [];
    let cursor = 0;
    const pushStr = (s) => {
      const b = strToAsciiBytes(s);
      chunks.push(b);
      cursor += b.length;
    };
    const pushBytes = (b) => {
      chunks.push(b);
      cursor += b.length;
    };

    // Header (with binary comment marker per PDF spec)
    pushStr('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');

    const offsets = [0];
    const addTextObj = (objStr) => {
      offsets.push(cursor);
      pushStr(objStr + '\n');
    };

    addTextObj('1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj');
    addTextObj('2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj');
    addTextObj('3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> /XObject << /Im1 8 0 R >> >> /Contents 7 0 R >> endobj');
    addTextObj('4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj');
    addTextObj('5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj');
    addTextObj('6 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Courier >> endobj');

    // Object 7: Page Content Stream
    offsets.push(cursor);
    pushStr(`7 0 obj << /Length ${contentStreamBytes.length} >> stream\n`);
    pushBytes(contentStreamBytes);
    pushStr('\nendstream endobj\n');

    // Object 8: Embedded Real GMM Engineering Logo (JPEG /DCTDecode)
    offsets.push(cursor);
    pushStr(`8 0 obj << /Type /XObject /Subtype /Image /Width ${LOGO_W} /Height ${LOGO_H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${logoBytes.length} >> stream\n`);
    pushBytes(logoBytes);
    pushStr('\nendstream endobj\n');

    const xrefPos = cursor;
    const objCount = offsets.length;
    let xref = `xref\n0 ${objCount}\n0000000000 65535 f \n`;
    for (let i = 1; i < objCount; i++) {
      xref += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
    }
    xref += `trailer << /Size ${objCount} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;
    pushStr(xref);

    const finalPdf = new Uint8Array(cursor);
    let pos = 0;
    for (let i = 0; i < chunks.length; i++) {
      finalPdf.set(chunks[i], pos);
      pos += chunks[i].length;
    }
    return finalPdf;
  }

  async function logNdaDownload(payload) {
    try {
      const prev = JSON.parse(localStorage.getItem('gmm_nda_audit_v1') || '[]');
      prev.unshift(payload);
      localStorage.setItem('gmm_nda_audit_v1', JSON.stringify(prev.slice(0, 30)));
    } catch (_) {}

    const bodyStr = JSON.stringify(payload);
    // Primary durable forensic log via POST /api/nda-log (Cloudflare Worker -> D1 -> Google Sheets Live Feed)
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await fetch('/api/nda-log', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: bodyStr,
          keepalive: true
        });
        if (res.ok) {
          return await res.json().catch(() => ({ ok: true }));
        }
      } catch (_) {}
    }

    // Guaranteed fallback beacon if fetch was interrupted by navigation/download
    try {
      if (navigator && typeof navigator.sendBeacon === 'function') {
        navigator.sendBeacon('/api/nda-log', new Blob([bodyStr], { type: 'text/plain' }));
      }
    } catch (_) {}
    return { ok: false };
  }

  if (typeof window !== 'undefined') {
    window.__buildGmmNdaPdfBytes = buildSinglePageNdaPdfBytes;
    window.downloadGmmNdaPdf = async function (triggerEl) {
      const origText = triggerEl ? triggerEl.textContent : '';
      if (triggerEl) {
        triggerEl.style.pointerEvents = 'none';
        triggerEl.textContent = 'Generating Universal NDA (Rev. 1215)...';
      }
      try {
        const [trace, fp] = await Promise.all([resolveClientTrace(), computeDeviceFingerprint()]);
        const safeIp = String(trace.ip).replace(/[^0-9a-zA-Z.:_-]/g, '_').replace(/:/g, '-');
        const docId = `GMM-NDA-${NDA_REV}-${trace.tsCompact}-${fp.slice(3, 7)}`;
        const filename = `1215 Gmm Engineering Universal NDA for [${safeIp} - ${fp}].pdf`;

        const meta = {
          docId,
          ip: trace.ip,
          country: trace.country,
          city: trace.city,
          colo: trace.colo,
          asn: trace.asn,
          cf_ray: trace.cf_ray,
          fp,
          tsHuman: trace.tsHuman,
          filename
        };

        const pdfBytes = buildSinglePageNdaPdfBytes(meta);
        const pdfSha256 = await sha256HexBytes(pdfBytes);

        // Log BEFORE/CONCURRENTLY with file download so audit record is guaranteed captured
        const logPromise = logNdaDownload({
          nda_rev: NDA_REV,
          timestamp_utc3: trace.tsHuman,
          doc_id: docId,
          ip: trace.ip,
          location: [trace.city, trace.country, trace.colo].filter(Boolean).join(' / '),
          device_fp: fp,
          pdf_sha256: pdfSha256,
          user_agent: (navigator.userAgent || '').slice(0, 220),
          source_page: window.location.href,
          pdf_filename: filename,
          status: 'DOWNLOADED'
        });

        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 15000);

        const auditRes = await logPromise;

        if (triggerEl) {
          triggerEl.textContent = (auditRes && auditRes.ok)
            ? 'NDA 1215 Downloaded & Logged ✓'
            : 'NDA 1215 PDF Downloaded ✓';
          setTimeout(() => {
            triggerEl.textContent = origText;
            triggerEl.style.pointerEvents = '';
          }, 3400);
        }
      } catch (e) {
        if (triggerEl) {
          triggerEl.textContent = origText;
          triggerEl.style.pointerEvents = '';
        }
      }
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildSinglePageNdaPdfBytes };
  }
})();
