/* ============================================================================
   VZONED Studio — Google Sheets Bridge + Zero-Dependency PDF 1.4 Engine
============================================================================ */
(function (global) {
  'use strict';

  const DEFAULT_VIDEO_PIPELINES = {
    reels: {
      label: 'High-Retention Instagram Reel',
      timelineDays: '3–4 Working Days',
      stages: [
        { step: '01', title: 'Hook & Storyboard Architecture', duration: 'Day 1', detail: '3-second scroll-stop hook script, pacing rhythm beat-map, and reference framing.' },
        { step: '02', title: 'Assembly Cut & Speed Ramping', duration: 'Day 2', detail: 'Smooth fast-to-slow speed ramps, J/L audio bridges, and clean rhythmic transitions.' },
        { step: '03', title: 'Motion Graphics & Captions', duration: 'Day 2–3', detail: 'Kinetic typography, After Effects callouts, and brand-synced lower thirds.' },
        { step: '04', title: 'Color Grade & Studio SFX Mix', duration: 'Day 3', detail: 'Skin-tone balanced LUT grade, whooshes/risers, and loudness-normalized mix.' },
        { step: '05', title: 'QA Review & 9:16 4K Export', duration: 'Day 3–4', detail: '1 revision round included; final H.264/HEVC master ready for Reels & Shorts.' }
      ]
    },
    cgi: {
      label: '3D & CGI Product Commercial',
      timelineDays: '7–12 Working Days',
      stages: [
        { step: '01', title: 'Concept, Moodboard & Shotlist', duration: 'Day 1–2', detail: 'Camera choreography, lighting bible, surface shaders, and product CAD/reference prep.' },
        { step: '02', title: '3D Modeling, Lookdev & Physics', duration: 'Day 3–6', detail: 'Blender 3D / Rigid-body / Fluid & Cloth simulations, PBR lighting & keyframing.' },
        { step: '03', title: 'Multi-Pass Render & ACES Comp', duration: 'Day 7–9', detail: 'Cryptomatte passes, depth-of-field bokeh, optical flares, and live-plate tracking.' },
        { step: '04', title: 'Color Grading & Sound Design', duration: 'Day 10–11', detail: 'Cinematic grade, bespoke foley/bass impacts, and brand sting animation.' },
        { step: '05', title: 'Multi-Aspect Delivery', duration: 'Day 12', detail: 'Delivered in 16:9 Cinema Master + 9:16 vertical cut + clean stinger variants.' }
      ]
    },
    ai: {
      label: 'AI Hybrid Brand Film (Google Flow + Edit)',
      timelineDays: '4–6 Working Days',
      stages: [
        { step: '01', title: 'Prompt Engineering & Keyframes', duration: 'Day 1', detail: 'Brand-consistent hero keyframes generated via 2026 visual prompting architecture.' },
        { step: '02', title: 'Image-to-Video & Motion Synthesis', duration: 'Day 2–3', detail: 'Google Flow / Runway motion plates upscaled and flow-stabilized at high frame rate.' },
        { step: '03', title: 'Live-Action / Voiceover Integration', duration: 'Day 4', detail: 'Seamless editorial storytelling, lip-sync/VO alignment, and pacing tightening.' },
        { step: '04', title: 'Compositing, Grain & Color Match', duration: 'Day 5', detail: '35mm film halation, optical edge unification, and spatial audio mastering.' },
        { step: '05', title: 'Final Campaign Kit Delivery', duration: 'Day 6', detail: 'Ready-to-run ad variants with tailored hook variations for performance testing.' }
      ]
    },
    film: {
      label: 'Commercial Brand Film / Podcast Multi-Cam',
      timelineDays: '5–8 Working Days',
      stages: [
        { step: '01', title: 'Ingest, Sync & Story Assembly', duration: 'Day 1–2', detail: 'Multi-cam timecode sync, music bed licensing, and narrative selects.' },
        { step: '02', title: 'Fine Cut & B-Roll Layering', duration: 'Day 3–4', detail: 'Emotional pacing arc, archival/overlay cutaways, and title cards.' },
        { step: '03', title: 'DaVinci Resolve Color Grade', duration: 'Day 5', detail: 'Rec.709 color balance, shot matching across cameras, and filmic contrast.' },
        { step: '04', title: 'Dialogue Clean-Up & Mastering', duration: 'Day 6', detail: 'De-reverb, EQ compression, and broadcast/social LUFS loudness compliance.' },
        { step: '05', title: 'Master Export & Cutdowns', duration: 'Day 7–8', detail: 'Full 16:9 YouTube master plus highlight 9:16 teaser clips.' }
      ]
    },
    design: {
      label: 'Campaign Identity, Posters & Key Visuals',
      timelineDays: '3–5 Working Days',
      stages: [
        { step: '01', title: 'Creative Brief & Visual Audit', duration: 'Day 1', detail: 'Typography hierarchy, palette direction, and reference silhouette exploration.' },
        { step: '02', title: 'Hero 4:5 Key Art Composition', duration: 'Day 2', detail: 'Photomanipulation, subject lighting integration, and layered Photoshop artwork.' },
        { step: '03', title: 'Typography, Badges & Print Prep', duration: 'Day 3', detail: 'Hierarchy lock, vector logos, bleed margins, and CMYK/RGB profile tuning.' },
        { step: '04', title: 'Format Adaptation Matrix', duration: 'Day 4', detail: 'Re-framing across 4:5 feed, 9:16 stories, banners, and print hoardings.' },
        { step: '05', title: 'Source & Print Handoff', duration: 'Day 5', detail: 'Final PNG/WEBP social masters + high-res CMYK press PDF deliverables.' }
      ]
    }
  };

  const STUDIO_PRESET_PACKAGES = [
    { serviceCode: 'VZ-REEL', title: 'High-Retention Vertical Reel (45–60s)', sacCode: '998386', rateInr: 4500, rateUsd: 75, preset: 'reels' },
    { serviceCode: 'VZ-REEL4', title: 'Monthly Reels Retainer Pack (4 Reels)', sacCode: '998386', rateInr: 16000, rateUsd: 260, preset: 'reels' },
    { serviceCode: 'VZ-CGI', title: '3D & CGI Product Commercial (30s)', sacCode: '998386', rateInr: 35000, rateUsd: 480, preset: 'cgi' },
    { serviceCode: 'VZ-AI', title: 'AI Hybrid Brand Film (Google Flow + Edit)', sacCode: '998386', rateInr: 18000, rateUsd: 260, preset: 'ai' },
    { serviceCode: 'VZ-FILM', title: 'Commercial Film / Podcast Multi-Cam Edit', sacCode: '998386', rateInr: 24000, rateUsd: 320, preset: 'film' },
    { serviceCode: 'VZ-GFX', title: 'Campaign Poster & Key Visual (4:5 + Story)', sacCode: '998313', rateInr: 6000, rateUsd: 95, preset: 'design' }
  ];

  const PORTFOLIO_CLIENTS = [
    { name: 'Murphism', email: 'hello@murphism.com', phone: '+91 95750 91584', brand: 'Murphism Creative Academy · Indore' },
    { name: 'ScaleUp.Co', email: 'growth@scaleup.co', phone: '', brand: 'ScaleUp.Co Studio Partner · Indore' },
    { name: 'SamXInk Studio', email: '', phone: '6262828242', brand: 'SamXInk Tattoos · Mahalaxmi Nagar, Indore' },
    { name: 'Samsung Experience Store', email: '', phone: '', brand: 'Samsung Experience Store · Scheme 140, Indore' },
    { name: 'Retro Events', email: '', phone: '9111500023', brand: 'Retro Carnival & Hospitality Events' },
    { name: 'Estairra AI', email: '', phone: '', brand: 'Estairra AI Construction SaaS' },
    { name: 'Zuper TV / Zuper', email: '', phone: '', brand: 'Zuper Entertainment' },
    { name: 'Sahab Ji', email: '', phone: '', brand: 'Sahab Ji Hospitality · Indore' },
    { name: 'Felina', email: '', phone: '', brand: 'Felina Lifestyle' },
    { name: 'Vilayti Baisa', email: '', phone: '', brand: 'Vilayti Baisa Apparel' }
  ];

  function formatMoney(amount, currency) {
    const n = Number(amount) || 0;
    if (currency === 'USD') {
      return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    return '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function formatMoneyPdfSafe(amount, currency) {
    const n = Number(amount) || 0;
    if (currency === 'USD') {
      return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    return 'INR ' + n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  /* -------------------------------------------------------------------------
     Google Apps Script Bridge (No Preflight CORS — text/plain POST + GET)
  ------------------------------------------------------------------------- */
  const VZSheetsBridge = {
    async requestGet(webAppUrl, params) {
      if (!webAppUrl) throw new Error('Google Apps Script Web App URL is not configured.');
      const url = new URL(webAppUrl.trim());
      Object.entries(params || {}).forEach(([k, v]) => {
        if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v));
      });
      const res = await fetch(url.toString(), { method: 'GET', redirect: 'follow' });
      if (!res.ok) throw new Error('Sheet request failed (HTTP ' + res.status + ')');
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || 'Google Sheet rejected request');
      return data;
    },

    async requestPost(webAppUrl, payload) {
      if (!webAppUrl) throw new Error('Google Apps Script Web App URL is not configured.');
      const res = await fetch(webAppUrl.trim(), {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('Sheet write failed (HTTP ' + res.status + ')');
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || 'Google Sheet update failed');
      return data;
    },

    authenticate(webAppUrl, { pin, token, trustDevice, deviceLabel }) {
      return this.requestPost(webAppUrl, {
        action: 'auth',
        pin: pin || '',
        token: token || '',
        trustDevice: Boolean(trustDevice),
        deviceLabel: deviceLabel || navigator.userAgent.slice(0, 60)
      });
    },

    loadAll(webAppUrl, auth) {
      return this.requestGet(webAppUrl, { pin: auth.pin || '', token: auth.token || '' });
    },

    upsertInvoice(webAppUrl, auth, record) {
      return this.requestPost(webAppUrl, { action: 'upsertInvoice', pin: auth.pin || '', token: auth.token || '', record });
    },

    markInvoiceStatus(webAppUrl, auth, docId, status, paidAmount) {
      return this.requestPost(webAppUrl, { action: 'markInvoiceStatus', pin: auth.pin || '', token: auth.token || '', docId, status, paidAmount });
    },

    deleteInvoice(webAppUrl, auth, docId) {
      return this.requestPost(webAppUrl, { action: 'deleteInvoice', pin: auth.pin || '', token: auth.token || '', docId });
    },

    upsertProject(webAppUrl, auth, record) {
      return this.requestPost(webAppUrl, { action: 'upsertProject', pin: auth.pin || '', token: auth.token || '', record });
    },

    deleteProject(webAppUrl, auth, projectId) {
      return this.requestPost(webAppUrl, { action: 'deleteProject', pin: auth.pin || '', token: auth.token || '', projectId });
    }
  };

  /* -------------------------------------------------------------------------
     Canvas2D Multi-Template A4 Renderer + Pure PDF 1.4 Binary Encoder
  ------------------------------------------------------------------------- */
  function wrapTextLines(ctx, text, maxWidth) {
    const words = String(text || '').split(/\s+/);
    const lines = [];
    let current = '';
    words.forEach((w) => {
      const test = current ? current + ' ' + w : w;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = w;
      } else {
        current = test;
      }
    });
    if (current) lines.push(current);
    return lines.length ? lines : [''];
  }

  function roundedRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function drawDocPage1(doc, cfg) {
    const W = 1240;
    const H = 1754;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const tpl = doc.templateStyle || 'obsidian';
    const isLightTpl = tpl === 'gst-formal' || tpl === 'murphism';
    const isPipeline = tpl === 'pipeline-quote';

    const bg = isLightTpl ? '#ffffff' : (isPipeline ? '#080a12' : '#090b10');
    const ink = isLightTpl ? '#0f172a' : '#f8fafc';
    const muted = isLightTpl ? '#475569' : '#94a3b8';
    const border = isLightTpl ? '#cbd5e1' : 'rgba(255,255,255,0.14)';
    const panelBg = isLightTpl ? '#f8fafc' : 'rgba(255,255,255,0.045)';
    const accent = tpl === 'murphism' ? '#7c3aed' : (tpl === 'gst-formal' ? '#1e293b' : (isPipeline ? '#38bdf8' : '#c084fc'));
    const accentSoft = tpl === 'murphism' ? '#ede9fe' : (tpl === 'gst-formal' ? '#f1f5f9' : 'rgba(157, 80, 187, 0.16)');

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Top Studio Header Bar
    if (!isLightTpl) {
      const grad = ctx.createLinearGradient(0, 0, W, 240);
      grad.addColorStop(0, tpl === 'pipeline-quote' ? '#0f172a' : '#1b1130');
      grad.addColorStop(1, '#090b10');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, 250);
    } else if (tpl === 'murphism') {
      const grad = ctx.createLinearGradient(0, 0, W, 0);
      grad.addColorStop(0, '#7c3aed');
      grad.addColorStop(0.55, '#c084fc');
      grad.addColorStop(1, '#38bdf8');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, 14);
    } else {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, W, 14);
    }

    // Studio Identity Left
    ctx.fillStyle = accent;
    ctx.font = '700 18px "JetBrains Mono", monospace';
    ctx.fillText('VZONED STUDIO · VAIBHAV PATIL', 72, 86);

    ctx.fillStyle = ink;
    ctx.font = '700 48px "Bebas Neue", "Helvetica Neue", sans-serif';
    ctx.fillText(doc.docType === 'Quotation' ? 'PROJECT QUOTATION' : (doc.docType === 'Proforma' ? 'PROFORMA INVOICE' : 'STUDIO TAX INVOICE'), 72, 142);

    ctx.fillStyle = muted;
    ctx.font = '400 19px Inter, sans-serif';
    ctx.fillText((cfg.studioTagline || 'Video Editing • CGI / 3D Production • AI Media Studio · Indore, MP'), 72, 178);
    ctx.fillText('Email: ' + (cfg.studioEmail || 'patilvaibhav5619@gmail.com') + '   |   Ph: ' + (cfg.studioPhone || '+91 95750 91584'), 72, 206);

    // Right Document Badge & Status Seal
    ctx.textAlign = 'right';
    ctx.fillStyle = ink;
    ctx.font = '700 28px "JetBrains Mono", monospace';
    ctx.fillText(doc.docId || 'VZ-INV-2026-001', W - 72, 92);

    ctx.fillStyle = muted;
    ctx.font = '500 18px "JetBrains Mono", monospace';
    ctx.fillText('ISSUE: ' + (doc.issueDate || '-'), W - 72, 128);
    ctx.fillText((doc.docType === 'Quotation' ? 'VALID UNTIL: ' : 'DUE DATE: ') + (doc.dueDate || '-'), W - 72, 156);

    // Status Pill
    const statusText = String(doc.status || 'Unpaid').toUpperCase();
    const isPaid = statusText === 'PAID' || statusText === 'ACCEPTED';
    const badgeColor = isPaid ? '#22c55e' : (statusText === 'PARTIAL' ? '#f59e0b' : '#ef4444');
    roundedRect(ctx, W - 252, 174, 180, 42, 21);
    ctx.fillStyle = badgeColor;
    ctx.globalAlpha = 0.16;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = badgeColor;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = badgeColor;
    ctx.font = '700 19px "JetBrains Mono", monospace';
    ctx.fillText(statusText, W - 162, 202);
    ctx.textAlign = 'left';

    // Divider
    ctx.strokeStyle = border;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(72, 250);
    ctx.lineTo(W - 72, 250);
    ctx.stroke();

    // Billed To & Payment Summary Grid
    roundedRect(ctx, 72, 282, 540, 186, 18);
    ctx.fillStyle = panelBg;
    ctx.fill();
    ctx.strokeStyle = border;
    ctx.stroke();

    roundedRect(ctx, 628, 282, 540, 186, 18);
    ctx.fillStyle = panelBg;
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = accent;
    ctx.font = '700 16px "JetBrains Mono", monospace';
    ctx.fillText(doc.docType === 'Quotation' ? 'PREPARED FOR' : 'BILLED TO CLIENT', 100, 318);
    ctx.fillStyle = ink;
    ctx.font = '700 25px Inter, sans-serif';
    ctx.fillText(doc.clientName || 'Client Name', 100, 356);
    ctx.fillStyle = muted;
    ctx.font = '400 18px Inter, sans-serif';
    ctx.fillText(doc.clientBrand || '', 100, 386);
    ctx.fillText([doc.clientEmail, doc.clientPhone].filter(Boolean).join('  •  '), 100, 414);
    if (doc.clientGst) ctx.fillText('GSTIN / Tax ID: ' + doc.clientGst, 100, 444);

    ctx.fillStyle = accent;
    ctx.font = '700 16px "JetBrains Mono", monospace';
    ctx.fillText('STUDIO & PAYMENT DETAILS', 656, 318);
    ctx.fillStyle = ink;
    ctx.font = '600 19px Inter, sans-serif';
    ctx.fillText(cfg.studioEntity || 'Vaibhav Patil (VZONED)', 656, 356);
    ctx.fillStyle = muted;
    ctx.font = '400 18px Inter, sans-serif';
    ctx.fillText('UPI / Pay ID: ' + (cfg.upiId || '9575091584@ybl'), 656, 388);
    ctx.fillText('Bank: ' + (cfg.bankInfo || 'HDFC / ICICI Creative Studio A/C'), 656, 416);
    if (cfg.studioGst) ctx.fillText('Studio GSTIN: ' + cfg.studioGst, 656, 444);

    // Table Header
    let y = 508;
    roundedRect(ctx, 72, y, W - 144, 52, 12);
    ctx.fillStyle = isLightTpl ? (tpl === 'gst-formal' ? '#0f172a' : '#7c3aed') : accentSoft;
    ctx.fill();

    ctx.fillStyle = isLightTpl ? '#ffffff' : ink;
    ctx.font = '700 16px "JetBrains Mono", monospace';
    ctx.fillText('DELIVERABLE / SCOPE', 96, y + 32);
    ctx.fillText('SAC', 670, y + 32);
    ctx.textAlign = 'right';
    ctx.fillText('QTY', 810, y + 32);
    ctx.fillText('RATE', 980, y + 32);
    ctx.fillText('AMOUNT', W - 96, y + 32);
    ctx.textAlign = 'left';

    y += 72;
    const items = Array.isArray(doc.lineItems) ? doc.lineItems : [];
    const cur = doc.currency || 'INR';
    items.slice(0, 7).forEach((item, idx) => {
      if (idx % 2 === 1) {
        ctx.fillStyle = isLightTpl ? '#f8fafc' : 'rgba(255,255,255,0.025)';
        ctx.fillRect(72, y - 24, W - 144, 56);
      }
      const lineTitle = String(item.desc || 'Creative Deliverable');
      ctx.fillStyle = ink;
      ctx.font = '600 19px Inter, sans-serif';
      const wrapped = wrapTextLines(ctx, lineTitle, 540);
      ctx.fillText(wrapped[0], 96, y + 6);
      if (wrapped[1]) {
        ctx.fillStyle = muted;
        ctx.font = '400 16px Inter, sans-serif';
        ctx.fillText(wrapped[1], 96, y + 28);
      }

      ctx.fillStyle = muted;
      ctx.font = '500 17px "JetBrains Mono", monospace';
      ctx.fillText(item.sac || '998386', 670, y + 6);

      ctx.textAlign = 'right';
      ctx.fillStyle = ink;
      ctx.fillText(String(item.qty || 1), 810, y + 6);
      ctx.fillText(formatMoneyPdfSafe(item.rate || 0, cur), 980, y + 6);
      ctx.font = '700 19px "JetBrains Mono", monospace';
      ctx.fillText(formatMoneyPdfSafe((Number(item.qty) || 0) * (Number(item.rate) || 0), cur), W - 96, y + 6);
      ctx.textAlign = 'left';

      y += wrapped[1] ? 74 : 58;
    });

    // Divider before totals
    y = Math.max(y + 18, 980);
    ctx.strokeStyle = border;
    ctx.beginPath();
    ctx.moveTo(72, y);
    ctx.lineTo(W - 72, y);
    ctx.stroke();

    // Notes Left + Totals Right
    const summaryY = y + 32;
    ctx.fillStyle = accent;
    ctx.font = '700 16px "JetBrains Mono", monospace';
    ctx.fillText('TERMS & DELIVERABLES NOTES', 72, summaryY + 10);
    ctx.fillStyle = muted;
    ctx.font = '400 17px Inter, sans-serif';
    const noteLines = wrapTextLines(ctx, doc.notes || 'Includes up to 2 structured revision rounds. 50% booking advance to lock studio calendar; balance prior to final 4K/master delivery.', 540);
    noteLines.slice(0, 5).forEach((ln, idx) => {
      ctx.fillText(ln, 72, summaryY + 44 + idx * 26);
    });

    // Totals box
    roundedRect(ctx, 680, summaryY - 12, W - 752, 240, 18);
    ctx.fillStyle = panelBg;
    ctx.fill();
    ctx.strokeStyle = border;
    ctx.stroke();

    const rows = [
      ['Subtotal', formatMoneyPdfSafe(doc.subtotal, cur), muted],
      ['Discount (' + (doc.discountPct || 0) + '%)', '-' + formatMoneyPdfSafe(doc.discountAmount || 0, cur), muted],
      ['Tax / GST (' + (doc.taxRate || 0) + '%)', formatMoneyPdfSafe(doc.taxAmount, cur), muted],
      ['Paid / Advance', formatMoneyPdfSafe(doc.paidAmount || 0, cur), '#22c55e']
    ];
    rows.forEach((r, idx) => {
      const ry = summaryY + 26 + idx * 36;
      ctx.fillStyle = r[2];
      ctx.font = '500 18px Inter, sans-serif';
      ctx.fillText(r[0], 710, ry);
      ctx.textAlign = 'right';
      ctx.font = '600 18px "JetBrains Mono", monospace';
      ctx.fillText(r[1], W - 100, ry);
      ctx.textAlign = 'left';
    });

    const balanceDue = Math.max(0, (Number(doc.totalAmount) || 0) - (Number(doc.paidAmount) || 0));
    ctx.strokeStyle = accent;
    ctx.beginPath();
    ctx.moveTo(710, summaryY + 170);
    ctx.lineTo(W - 100, summaryY + 170);
    ctx.stroke();

    ctx.fillStyle = ink;
    ctx.font = '700 22px Inter, sans-serif';
    ctx.fillText(doc.docType === 'Quotation' ? 'TOTAL ESTIMATE' : 'BALANCE DUE', 710, summaryY + 206);
    ctx.textAlign = 'right';
    ctx.fillStyle = accent;
    ctx.font = '700 26px "JetBrains Mono", monospace';
    ctx.fillText(formatMoneyPdfSafe(doc.docType === 'Quotation' ? doc.totalAmount : balanceDue, cur), W - 100, summaryY + 206);
    ctx.textAlign = 'left';

    // Footer Signature Strip
    ctx.strokeStyle = border;
    ctx.beginPath();
    ctx.moveTo(72, H - 110);
    ctx.lineTo(W - 72, H - 110);
    ctx.stroke();
    ctx.fillStyle = muted;
    ctx.font = '500 16px "JetBrains Mono", monospace';
    ctx.fillText('VZONED STUDIO · TURNING VISIONS · INDORE, INDIA', 72, H - 68);
    ctx.textAlign = 'right';
    ctx.fillText('Authorized Signature: Vaibhav Patil', W - 72, H - 68);
    ctx.textAlign = 'left';

    return canvas;
  }

  function drawPipelinePage2(doc) {
    const W = 1240;
    const H = 1754;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const tpl = doc.templateStyle || 'obsidian';
    const isLight = tpl === 'gst-formal' || tpl === 'murphism';
    const bg = isLight ? '#ffffff' : '#080a12';
    const ink = isLight ? '#0f172a' : '#f8fafc';
    const muted = isLight ? '#475569' : '#94a3b8';
    const panelBg = isLight ? '#f8fafc' : 'rgba(255,255,255,0.045)';
    const border = isLight ? '#cbd5e1' : 'rgba(255,255,255,0.14)';
    const accent = tpl === 'murphism' ? '#7c3aed' : (tpl === 'gst-formal' ? '#1e293b' : '#38bdf8');

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = accent;
    ctx.font = '700 17px "JetBrains Mono", monospace';
    ctx.fillText('PRODUCTION ARCHITECTURE · ' + (doc.docId || ''), 72, 92);

    ctx.fillStyle = ink;
    ctx.font = '700 46px "Bebas Neue", sans-serif';
    ctx.fillText('HOW YOUR VIDEO IS CREATED — STUDIO WORKFLOW', 72, 146);

    const pipe = doc.videoPipeline || DEFAULT_VIDEO_PIPELINES.reels;
    ctx.fillStyle = muted;
    ctx.font = '500 20px Inter, sans-serif';
    ctx.fillText('Workflow: ' + (pipe.label || 'Custom Production') + '   •   Estimated Window: ' + (pipe.timelineDays || '5 Days'), 72, 186);

    let y = 250;
    (pipe.stages || []).forEach((st, idx) => {
      roundedRect(ctx, 72, y, W - 144, 210, 22);
      ctx.fillStyle = panelBg;
      ctx.fill();
      ctx.strokeStyle = border;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Step circle
      roundedRect(ctx, 102, y + 32, 74, 74, 37);
      ctx.fillStyle = accent;
      ctx.globalAlpha = 0.16;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = accent;
      ctx.stroke();

      ctx.fillStyle = accent;
      ctx.font = '700 24px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(st.step || ('0' + (idx + 1)), 139, y + 77);
      ctx.textAlign = 'left';

      ctx.fillStyle = accent;
      ctx.font = '700 16px "JetBrains Mono", monospace';
      ctx.fillText(String(st.duration || ('STAGE ' + (idx + 1))).toUpperCase(), 204, y + 52);

      ctx.fillStyle = ink;
      ctx.font = '700 27px Inter, sans-serif';
      ctx.fillText(st.title || '', 204, y + 92);

      ctx.fillStyle = muted;
      ctx.font = '400 19px Inter, sans-serif';
      const lines = wrapTextLines(ctx, st.detail || '', W - 320);
      lines.slice(0, 3).forEach((ln, li) => {
        ctx.fillText(ln, 204, y + 132 + li * 28);
      });

      y += 238;
    });

    ctx.fillStyle = muted;
    ctx.font = '500 16px "JetBrains Mono", monospace';
    ctx.fillText('VZONED STUDIO · PRODUCTION ROADMAP & DELIVERABLES GUARANTEE', 72, H - 68);
    return canvas;
  }

  function dataUrlToUint8Array(dataUrl) {
    const b64 = dataUrl.split(',')[1] || '';
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function buildPdfBlobFromCanvases(canvases) {
    // Standard multi-page A4 (595.28 x 841.89 pt) JPEG/DCTDecode PDF 1.4 binary writer
    const encoder = new TextEncoder();
    const chunks = [];
    const offsets = [];
    let bytePos = 0;

    const pushBytes = (bytes) => {
      chunks.push(bytes);
      bytePos += bytes.length;
    };
    const pushStr = (str) => pushBytes(encoder.encode(str));

    pushStr('%PDF-1.4\n');
    pushBytes(new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));

    const startObj = (num) => {
      offsets[num] = bytePos;
      pushStr(num + ' 0 obj\n');
    };
    const endObj = () => pushStr('\nendobj\n');

    // Reserve object numbers:
    // 1 = Catalog, 2 = Pages, per page i: [3 + i*3 = Page, 4 + i*3 = Contents, 5 + i*3 = Image XObject]
    const n = canvases.length;
    const kidsRefs = [];
    for (let i = 0; i < n; i++) kidsRefs.push((3 + i * 3) + ' 0 R');

    startObj(1);
    pushStr('<< /Type /Catalog /Pages 2 0 R >>');
    endObj();

    startObj(2);
    pushStr('<< /Type /Pages /Kids [ ' + kidsRefs.join(' ') + ' ] /Count ' + n + ' >>');
    endObj();

    for (let i = 0; i < n; i++) {
      const cv = canvases[i];
      const imgBytes = dataUrlToUint8Array(cv.toDataURL('image/jpeg', 0.93));
      const pageObj = 3 + i * 3;
      const contentObj = 4 + i * 3;
      const imgObj = 5 + i * 3;
      const imgName = '/Im' + (i + 1);
      const streamCmd = 'q\n595.28 0 0 841.89 0 0 cm\n' + imgName + ' Do\nQ\n';

      startObj(pageObj);
      pushStr('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << ' + imgName + ' ' + imgObj + ' 0 R >> >> /Contents ' + contentObj + ' 0 R >>');
      endObj();

      startObj(contentObj);
      pushStr('<< /Length ' + streamCmd.length + ' >>\nstream\n' + streamCmd + 'endstream');
      endObj();

      startObj(imgObj);
      pushStr('<< /Type /XObject /Subtype /Image /Width ' + cv.width + ' /Height ' + cv.height + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + imgBytes.length + ' >>\nstream\n');
      pushBytes(imgBytes);
      pushStr('\nendstream');
      endObj();
    }

    const totalObjs = 2 + n * 3;
    const xrefPos = bytePos;
    pushStr('xref\n0 ' + (totalObjs + 1) + '\n0000000000 65535 f \n');
    for (let id = 1; id <= totalObjs; id++) {
      pushStr(String(offsets[id]).padStart(10, '0') + ' 00000 n \n');
    }
    pushStr('trailer\n<< /Size ' + (totalObjs + 1) + ' /Root 1 0 R >>\nstartxref\n' + xrefPos + '\n%%EOF');

    return new Blob(chunks, { type: 'application/pdf' });
  }

  function downloadPdfDocument(doc, studioConfig) {
    const page1 = drawDocPage1(doc, studioConfig || {});
    const pages = [page1];
    if (doc.includePipelinePage === true || (doc.includePipelinePage !== false && (doc.docType === 'Quotation' || doc.templateStyle === 'pipeline-quote'))) {
      pages.push(drawPipelinePage2(doc));
    }
    const blob = buildPdfBlobFromCanvases(pages);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = (doc.docId || 'VZONED-Document') + '.pdf';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    return blob;
  }

  function toCsvCell(val) {
    const s = typeof val === 'object' && val !== null ? JSON.stringify(val) : String(val ?? '');
    return '"' + s.replace(/"/g, '""') + '"';
  }

  function downloadCsvFile(filename, headers, rows) {
    const lines = [headers.map(toCsvCell).join(',')];
    rows.forEach((r) => lines.push(headers.map((h) => toCsvCell(r[h])).join(',')));
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
  }

  global.VZPdfEngine = {
    DEFAULT_VIDEO_PIPELINES,
    STUDIO_PRESET_PACKAGES,
    PORTFOLIO_CLIENTS,
    formatMoney,
    buildPdfBlobFromCanvases,
    downloadPdfDocument,
    downloadCsvFile
  };
  global.VZSheetsBridge = VZSheetsBridge;
})(window);
