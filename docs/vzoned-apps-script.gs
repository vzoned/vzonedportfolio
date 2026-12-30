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
      ['VZ-REEL', 'High-Retention Vertical Reel (45-60s)', 'Reels', 4500, 75, '998386', 'reels', 'Hook script + speed ramps + kinetic captions + SFX'],
      ['VZ-CGI', '3D & CGI Product Commercial (30s)', '3D / CGI', 35000, 480, '998386', 'cgi', 'Blender 3D lookdev + physics sim + compositing + grade'],
      ['VZ-AI', 'AI Hybrid Brand Film (Google Flow + Edit)', 'AI Video Lab', 18000, 260, '998386', 'ai', 'Generative keyframes + 60fps flow + voice/SFX cut'],
      ['VZ-FILM', 'Commercial Film / Podcast Multi-Cam Edit', 'Long-Form', 24000, 320, '998386', 'film', 'Full narrative cut + DaVinci color + mastered stereo mix'],
      ['VZ-GFX', 'Campaign Poster & Key Visual System', 'Graphics', 6000, 95, '998313', 'design', '4:5 hero key art + story sizes + print-ready export']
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
