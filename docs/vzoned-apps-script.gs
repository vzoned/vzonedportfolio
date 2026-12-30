/**
 * VZONED STUDIO — Google Sheets Backend Bridge (Zero External Database)
 * ============================================================================
 * Setup (60 seconds):
 * 1. Open https://sheets.new in Google Sheets (under your Vaibhav account).
 * 2. Click Extensions -> Apps Script.
 * 3. Paste this entire file into Code.gs and click Save.
 * 4. Select "setupTemplate" in the top toolbar dropdown and click Run once
 *    to create & format the 3 VZONED sheets and set your default Admin PIN.
 *    (Change ADMIN_PIN below or run setAdminPin('your-secret-pin') anytime!)
 * 5. Click Deploy -> New deployment -> Type: "Web app"
 *    - Execute as: "Me"
 *    - Who has access: "Anyone" (protected by your Admin PIN & Device Token!)
 * 6. Copy the Web App URL into VZONED Admin Portal -> Sheets Setup.
 * ============================================================================
 */

const DEFAULT_ADMIN_PIN = 'vzoned2026';
const TAB_INVOICES = 'Invoices_Quotations';
const TAB_PROJECTS = 'Projects_Priority';
const TAB_PACKAGES = 'Portfolio_Packages';

function getPin_() {
  const props = PropertiesService.getScriptProperties();
  return props.getProperty('VZ_ADMIN_PIN') || DEFAULT_ADMIN_PIN;
}

function setAdminPin(newPin) {
  if (!newPin || String(newPin).trim().length < 4) {
    throw new Error('PIN must be at least 4 characters.');
  }
  PropertiesService.getScriptProperties().setProperty('VZ_ADMIN_PIN', String(newPin).trim());
  return 'Admin PIN updated cleanly.';
}

function issueDeviceToken_(label) {
  const token = Utilities.getUuid() + '-' + Date.now();
  const props = PropertiesService.getScriptProperties();
  const list = JSON.parse(props.getProperty('VZ_DEVICE_TOKENS') || '[]');
  list.push({ token: token, label: String(label || 'Trusted Device'), createdAt: new Date().toISOString() });
  props.setProperty('VZ_DEVICE_TOKENS', JSON.stringify(list.slice(-12)));
  return token;
}

function isAuthorized_(pin, deviceToken) {
  const validPin = getPin_();
  if (pin && String(pin).trim() === validPin) return true;
  if (deviceToken) {
    const props = PropertiesService.getScriptProperties();
    const list = JSON.parse(props.getProperty('VZ_DEVICE_TOKENS') || '[]');
    return list.some(function (t) { return t.token === String(deviceToken).trim(); });
  }
  return false;
}

function setupTemplate() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('VZ_ADMIN_PIN')) {
    props.setProperty('VZ_ADMIN_PIN', DEFAULT_ADMIN_PIN);
  }

  // 1. Invoices & Quotations Sheet
  let invSheet = ss.getSheetByName(TAB_INVOICES);
  if (!invSheet) invSheet = ss.insertSheet(TAB_INVOICES);
  if (invSheet.getLastRow() === 0) {
    const headers = [
      'docId', 'docType', 'templateStyle', 'status', 'issueDate', 'dueDate',
      'clientName', 'clientBrand', 'clientEmail', 'clientPhone', 'clientGst',
      'currency', 'taxRate', 'discountPct', 'subtotal', 'taxAmount',
      'totalAmount', 'paidAmount', 'videoPipelineJson', 'lineItemsJson',
      'notes', 'updatedAt'
    ];
    invSheet.appendRow(headers);
    styleHeaderRow_(invSheet, headers.length);
    invSheet.setFrozenRows(1);
  }

  // 2. Projects Priority & Completion Tracker Sheet
  let projSheet = ss.getSheetByName(TAB_PROJECTS);
  if (!projSheet) projSheet = ss.insertSheet(TAB_PROJECTS);
  if (projSheet.getLastRow() === 0) {
    const pHeaders = [
      'projectId', 'clientName', 'projectTitle', 'category',
      'urgencyScore', 'impactScore', 'effortScore', 'priorityScore', 'priorityTier',
      'status', 'completionPct', 'deadline', 'checklistJson',
      'linkedDocId', 'notes', 'updatedAt'
    ];
    projSheet.appendRow(pHeaders);
    styleHeaderRow_(projSheet, pHeaders.length);
    projSheet.setFrozenRows(1);
  }

  // 3. Portfolio Service Packages & Video Pipeline Rates
  let pkgSheet = ss.getSheetByName(TAB_PACKAGES);
  if (!pkgSheet) pkgSheet = ss.insertSheet(TAB_PACKAGES);
  if (pkgSheet.getLastRow() === 0) {
    const pkgHeaders = ['serviceCode', 'title', 'category', 'defaultRateInr', 'defaultRateUsd', 'sacCode', 'pipelinePreset', 'notes'];
    pkgSheet.appendRow(pkgHeaders);
    styleHeaderRow_(pkgSheet, pkgHeaders.length);
    pkgSheet.setFrozenRows(1);
    const defaults = [
      // VIDEO EDIT — Reels (60s), Long Form (4 min+), Podcasts (45 min)
      ['VZ-REEL-T1', 'Reels (60s) · Simple Cuts + Transitions', 'Video Edit', 1000, 18, '998386', 'reels', '+Rs 100 added on videos over 60 seconds'],
      ['VZ-REEL-T2', 'Reels (60s) · Simple Cuts + Subtitles', 'Video Edit', 1500, 25, '998386', 'reels', '+Rs 100 added on videos over 60 seconds'],
      ['VZ-REEL-T3', 'Reels (60s) · Effects + Motion Graphics', 'Video Edit', 2500, 40, '998386', 'reels', '+Rs 100 added on videos over 60 seconds'],
      ['VZ-LF-T1', 'Long Form (4 min+) · Simple Cuts + Transitions (/min)', 'Video Edit', 1200, 20, '998386', 'film', 'Additional revisions after 3 revisions: Rs 100 each'],
      ['VZ-LF-T2', 'Long Form (4 min+) · Cuts + Subtitles + AI Content (/min)', 'Video Edit', 2000, 32, '998386', 'film', 'Additional revisions after 3 revisions: Rs 100 each'],
      ['VZ-LF-T3', 'Long Form (4 min+) · Effects + Motion Graphics (/min)', 'Video Edit', 4000, 60, '998386', 'cgi', 'Additional revisions after 3 revisions: Rs 100 each'],
      ['VZ-POD-T1', 'Podcast (45 min) · Basic Intro', 'Podcasts', 6000, 90, '998386', 'film', 'Separately individual thumbnail Rs 600'],
      ['VZ-POD-T2', 'Podcast (45 min) · Subtitles + Motion Graphic Intro', 'Podcasts', 8000, 120, '998386', 'film', 'Separately individual thumbnail Rs 600'],
      ['VZ-POD-T3', 'Podcast (45 min) · Intro + 4 Reels + Thumbnail', 'Podcasts', 10000, 150, '998386', 'film', 'Full podcast episode + 4 cutdown reels + cover'],
      // POSTERS AND GRAPHICS — Posts, Invitations, Brandings
      ['VZ-IG-2R', 'Instagram Post · 2 Revisions', 'Graphics', 1200, 20, '998313', 'design', '2 revision rounds included'],
      ['VZ-IG-4R', 'Instagram Post · 4 Revisions', 'Graphics', 2000, 32, '998313', 'design', '4 revision rounds included'],
      ['VZ-IG-CAR', 'Instagram 4-Slide Carousel + 5 Revisions', 'Graphics', 3000, 48, '998313', 'design', 'Rs 500 for each extra slide'],
      ['VZ-INV-2R', 'Invitation / Flyer · 2 Revisions', 'Graphics', 1000, 16, '998313', 'design', '2 revision rounds'],
      ['VZ-INV-4R', 'Invitation / Flyer · Multi-Size + 4 Revisions', 'Graphics', 1500, 24, '998313', 'design', 'Adapted sizes + 4 revisions'],
      ['VZ-INV-VID', 'Invitation Video (30-45 Seconds)', 'Video Edit', 2500, 40, '998386', 'reels', '30-45 second animated video invite'],
      ['VZ-BRD-LOG', 'Brandings · Logo Design', 'Branding', 5000, 75, '998313', 'design', 'Primary vector identity design'],
      ['VZ-BRD-SYS', 'Brandings · Logo Design + Brand Designs', 'Branding', 8000, 120, '998313', 'design', 'Identity system + brand collateral'],
      ['VZ-BRD-ANI', 'Brandings · Logo Design + Animation (10 Sec)', 'Branding', 12000, 180, '998386', 'cgi', 'Logo identity + 10 sec intro animation'],
      // AI CONTENT
      ['VZ-AI-POST', 'AI Instagram Post (2 Revisions)', 'AI Content', 700, 12, '998313', 'ai', 'Rs 200 each extra revision'],
      ['VZ-AI-REEL', 'AI Reel · Storytelling (2 Revisions)', 'AI Content', 1500, 25, '998386', 'ai', 'Rs 200 each extra revision'],
      ['VZ-AI-MG', 'AI Video + Motion Graphics (Max 2 min, 2 Rev)', 'AI Content', 2500, 40, '998386', 'ai', 'Rs 200/rev; Rs 500 surcharge over 2 min'],
      ['VZ-RET-MON', 'Monthly Retainer (8 Reels + 15 Graphics + Postings)', 'Retainer', 15500, 240, '998386', 'reels', '6 Months Rs 85,000 | Yearly Rs 1,50,000 | 60% Advance required']
    ];
    defaults.forEach(function (r) { pkgSheet.appendRow(r); });
  }

  return ss.getUrl();
}

function styleHeaderRow_(sheet, colCount) {
  const rng = sheet.getRange(1, 1, 1, colCount);
  rng.setBackground('#1e1b38');
  rng.setFontColor('#f3e8ff');
  rng.setFontWeight('bold');
  rng.setFontFamily('Inter');
}

function sheetToObjects_(sheet) {
  if (!sheet || sheet.getLastRow() < 2) return [];
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const rows = [];
  for (let i = 1; i < data.length; i++) {
    const obj = {};
    let hasKey = false;
    for (let j = 0; j < headers.length; j++) {
      const k = String(headers[j]).trim();
      if (!k) continue;
      obj[k] = data[i][j];
      if (j === 0 && obj[k]) hasKey = true;
    }
    if (hasKey) rows.push(obj);
  }
  return rows;
}

function upsertRow_(sheet, keyField, record) {
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const keyCol = headers.indexOf(keyField);
  if (keyCol < 0) throw new Error('Missing key column: ' + keyField);

  const rowValues = headers.map(function (h) {
    const v = record[h];
    if (v === undefined || v === null) return '';
    return typeof v === 'object' ? JSON.stringify(v) : v;
  });

  const targetKey = String(record[keyField]);
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][keyCol]) === targetKey) {
      sheet.getRange(i + 1, 1, 1, headers.length).setValues([rowValues]);
      return 'updated';
    }
  }
  sheet.appendRow(rowValues);
  return 'inserted';
}

function deleteRow_(sheet, keyField, keyValue) {
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const keyCol = headers.indexOf(keyField);
  if (keyCol < 0) return false;
  for (let i = data.length - 1; i >= 1; i--) {
    if (String(data[i][keyCol]) === String(keyValue)) {
      sheet.deleteRow(i + 1);
      return true;
    }
  }
  return false;
}

function jsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    const params = (e && e.parameter) || {};
    const pin = params.pin || '';
    const token = params.token || '';
    if (!isAuthorized_(pin, token)) {
      return jsonResponse_({ ok: false, error: 'Unauthorized: invalid Admin PIN or device token.' });
    }
    setupTemplate();
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    return jsonResponse_({
      ok: true,
      sheetUrl: ss.getUrl(),
      sheetName: ss.getName(),
      invoices: sheetToObjects_(ss.getSheetByName(TAB_INVOICES)),
      projects: sheetToObjects_(ss.getSheetByName(TAB_PROJECTS)),
      packages: sheetToObjects_(ss.getSheetByName(TAB_PACKAGES))
    });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || '{}';
    const body = JSON.parse(raw);
    if (!isAuthorized_(body.pin, body.token)) {
      return jsonResponse_({ ok: false, error: 'Unauthorized: invalid Admin PIN or device token.' });
    }

    setupTemplate();
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const action = body.action || '';

    if (action === 'auth') {
      const issuedToken = body.trustDevice ? issueDeviceToken_(body.deviceLabel || 'Studio Browser') : '';
      return jsonResponse_({
        ok: true,
        deviceToken: issuedToken,
        sheetUrl: ss.getUrl(),
        sheetName: ss.getName()
      });
    }

    if (action === 'changePin') {
      setAdminPin(body.newPin);
      return jsonResponse_({ ok: true, message: 'Admin PIN updated.' });
    }

    if (action === 'upsertInvoice') {
      const rec = body.record || {};
      rec.updatedAt = new Date().toISOString();
      const mode = upsertRow_(ss.getSheetByName(TAB_INVOICES), 'docId', rec);
      return jsonResponse_({ ok: true, mode: mode, docId: rec.docId, sheetUrl: ss.getUrl() });
    }

    if (action === 'markInvoiceStatus') {
      const sheet = ss.getSheetByName(TAB_INVOICES);
      const rows = sheetToObjects_(sheet);
      const found = rows.find(function (r) { return String(r.docId) === String(body.docId); });
      if (!found) return jsonResponse_({ ok: false, error: 'Document not found in Google Sheet.' });
      found.status = body.status || 'Paid';
      if (body.paidAmount !== undefined) found.paidAmount = Number(body.paidAmount);
      found.updatedAt = new Date().toISOString();
      upsertRow_(sheet, 'docId', found);
      return jsonResponse_({ ok: true, docId: found.docId, status: found.status });
    }

    if (action === 'deleteInvoice') {
      const deleted = deleteRow_(ss.getSheetByName(TAB_INVOICES), 'docId', body.docId);
      return jsonResponse_({ ok: true, deleted: deleted });
    }

    if (action === 'upsertProject') {
      const rec = body.record || {};
      rec.updatedAt = new Date().toISOString();
      const mode = upsertRow_(ss.getSheetByName(TAB_PROJECTS), 'projectId', rec);
      return jsonResponse_({ ok: true, mode: mode, projectId: rec.projectId, sheetUrl: ss.getUrl() });
    }

    if (action === 'deleteProject') {
      const deleted = deleteRow_(ss.getSheetByName(TAB_PROJECTS), 'projectId', body.projectId);
      return jsonResponse_({ ok: true, deleted: deleted });
    }

    return jsonResponse_({ ok: false, error: 'Unknown action: ' + action });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err) });
  }
}
