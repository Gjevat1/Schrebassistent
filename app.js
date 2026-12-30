const $ = id => document.getElementById(id);
const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const put = (k, v) => {
  try { localStorage.setItem(k, JSON.stringify(v)); return true; }
  catch (e) { console.error('localStorage setItem failed:', e); return false; }
};
const del = k => { try { localStorage.removeItem(k); } catch {} };
let undo = [];
const ui = get('ui', 'de'), DICT = get('ui_' + ui, {}), T = s => (ui !== 'de' && DICT[s]) || s;
const NAMES = { de:'Deutsch', hr:'Kroatisch', bs:'Bosnisch', sr:'Serbisch (lateinisch)', sl:'Slowenisch', sq:'Albanisch', en:'Englisch', fr:'Französisch', it:'Italienisch', tr:'Türkisch' };
const VOICE = { de:'de-DE', hr:'hr-HR', sr:'sr-RS', bs:'bs-BA', sl:'sl-SI', sq:'sq-AL', en:'en-US', fr:'fr-FR', it:'it-IT', tr:'tr-TR' };
const codeOf = name => Object.keys(NAMES).find(k => NAMES[k] === name) || 'de';
const parts = [];
const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
for (let n; n = walk.nextNode();) {
  const el = n.parentElement, t = n.textContent.trim();
  if (!/\p{L}{2}/u.test(t) || el.closest('script,textarea,#ui,header small')) continue;
  parts.push([t, v => n.textContent = v]);
}
for (const a of ['placeholder', 'title', 'aria-label']) {
  document.querySelectorAll('[' + a + ']').forEach(el => parts.push([el.getAttribute(a), v => el.setAttribute(a, v)]));
}
const applyUi = () => parts.forEach(([s, set]) => set(T(s)));
applyUi(); document.documentElement.lang = ui;

const apiKey = () => ($('key').value.trim() || get('key', ''));
const workerUrl = () => (($('workerUrl').value.trim() || get('workerUrl', '')).replace(/\/+$/, ''));
const msg = t => { t = T(t); $('msg').textContent = t; $('msg').classList.toggle('busy', t.endsWith('…')); };
const count = () => $('count').textContent = `${$('text').value.length} / 5000`;
function setText(v) { undo.push($('text').value); $('text').value = v.slice(0, 5000); count(); }

for (const [id, d] of [['size','17px'],['occ','Beruflich'],['style','professionell'],['num','3'],['adr',''],['dia',''],['lang','Englisch'],['ex',''],['kind','höflich widersprechen']]) {
  $(id).value = get(id, d);
  $(id).onchange = () => { put(id, $(id).value.trim()); if (id === 'size') document.documentElement.style.setProperty('--s', $('size').value); };
}
document.documentElement.style.setProperty('--s', $('size').value);

$('key').value = get('key', '');
$('workerUrl').value = get('workerUrl', '');
$('model').value = get('model', 'gemini-flash-lite-latest');

const LITE = 'gemini-flash-lite-latest', FLASH = 'gemini-flash-latest';
function parseJsonLoose(raw) { return JSON.parse(String(raw || '').replace(/^```json\s*|```$/gim, '').trim()); }
async function ask(prompt) {
  const proxy = workerUrl();
  if (proxy && !Array.isArray(prompt)) {
    const r = await fetch(proxy, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw Error(d.error || 'Worker-Anfrage fehlgeschlagen.');
    try { return parseJsonLoose(d.text); } catch { return [d.text]; }
  }
  const main = $('model').value.trim() || LITE, other = main === LITE ? FLASH : LITE;
  let text = 'Keine Verbindung. Bitte Internet prüfen.';
  for (const [i, m] of [main, other, main].entries()) {
    if (i) { msg('Neuer Versuch mit Ersatzmodell …'); if (i === 2) await new Promise(r => setTimeout(r, 1500)); }
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 20000);
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(m)}:generateContent`, {
        method: 'POST', signal: stop.signal, headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey() },
        body: JSON.stringify({ contents: [{ parts: Array.isArray(prompt) ? prompt : [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json' } })
      });
      const d = await r.json();
      if (r.ok) return parseJsonLoose(d.candidates[0].content.parts[0].text);
      const why = d.error?.message || '';
      if (r.status === 401 || r.status === 403 || /api.?key/i.test(why)) throw { stop: 'Der Gemini-API-Schlüssel funktioniert nicht. Bitte im Admin-Bereich prüfen.' };
      text = r.status === 429 ? 'Das Limit deines Schlüssels ist erreicht.' : r.status >= 500 ? 'Die KI ist gerade überlastet.' : 'Fehler: ' + (why || r.status);
    } catch (e) {
      if (e.stop) throw Error(e.stop);
      text = e.name === 'AbortError' ? 'Zeitüberschreitung.' : 'Keine brauchbare Antwort erhalten.';
    } finally { clearTimeout(timer); }
  }
  throw Error(text);
}

async function askImage(prompt, base64, mimeType) {
  if (workerUrl()) throw Error('Screenshots funktionieren nur mit direktem Gemini-API-Schlüssel, nicht über Worker.');
  const main = $('model').value.trim() || LITE;
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(main)}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey() },
    body: JSON.stringify({
      contents: [{
        parts: [
          { inline_data: { mime_type: mimeType, data: base64 } },
          { text: prompt }
        ]
      }]
    })
  });
  const d = await r.json();
  if (!r.ok) throw Error(d.error?.message || 'Bild konnte nicht gelesen werden.');
  return d.candidates[0].content.parts[0].text;
}

const STYLES = { freundlich:'deutlich freundlicher und herzlicher.', kurz:'so kurz wie möglich.', höflich:'deutlich höflicher.', professionell:'professionell und sachlich.', einfach:'in einfachem Deutsch.', präzise:'klar und ohne Füllwörter.', ausführlich:'ausführlicher mit ganzen Sätzen.' };
const DIALEKT = {
  k1: 'Sprache: Kärntnerisch Stufe 1 (leicht, wie in Villach oder Klagenfurt). Normales österreichisches Deutsch mit nur ganz dezentem Kärntner Klang, keine schweren Dialektwörter, für alle gut lesbar. ',
  k2: 'Sprache: Kärntnerisch Stufe 2 (mittel). Alltägliche Kärntner Umgangssprache, spürbar regional gefärbt und locker, aber ohne übertriebene oder schwer verständliche Dialektwörter. ',
  k3: 'Sprache: Kärntnerisch Stufe 3 (stark). Deutlicher Kärntner Dialekt, aber weiterhin verständlich geschrieben. '
};
const OCC = {
  'Privat': 'Kontext: Privat (persönlich, unter Freunden/Familie, ohne Tabu, natürliche Sprache). ',
  'Beruflich': 'Kontext: Beruflich (E-Mail, Regiebericht, Tätigkeit, sachlich, nur Arbeit, professionell). ',
  'Soziale Medien': 'Kontext: Soziale Medien (Facebook, TikTok, E-Mail, kurze prägnante Antwort auf einen Beitrag/Kommentar, meinungsstark, aber respektvoll). '
};
function extra() {
  let x = OCC[$('occ').value] || '';
  const a = $('adr').value;
  if (a === 'du') x += 'Anrede: du. ';
  if (a === 'Sie') x += 'Anrede: Sie. ';
  const d = $('dia').value;
  if (d && DIALEKT[d]) { x += DIALEKT[d]; const ex = $('ex').value.trim().slice(-2000); if (ex) x += 'Stilvorbild (Inhalt nicht übernehmen): ' + ex + ' '; }
  return x;
}

function needKey() {
  if (workerUrl()) return;
  $('nav').hidden = false;
  window.scrollTo(0, 0);
  msg('Bitte 🔑 Admin öffnen und Gemini-Schlüssel oder Worker eintragen.');
}

/* ===== HASH mit Fallback (funktioniert auch ohne crypto.subtle) ===== */
async function hash(pw, salt) {
  const data = salt + ':' + pw;
  if (typeof crypto !== 'undefined' && crypto.subtle && crypto.subtle.digest) {
    try {
      const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(data));
      return Array.from(new Uint8Array(d), x => x.toString(16).padStart(2, '0')).join('');
    } catch (e) {
      console.warn('crypto.subtle failed, using fallback', e);
    }
  }
  let out = '';
  for (let r = 0; r < 8; r++) {
    let h = 2166136261 ^ (r * 2654435761);
    for (let i = 0; i < data.length; i++) {
      h ^= data.charCodeAt(i) + r;
      h = Math.imul(h, 16777619);
    }
    out += (h >>> 0).toString(16).padStart(8, '0');
  }
  return out;
}

/* ===== Admin-Bereich ===== */
function closeAdmin() {
  $('adminbox').hidden = true;
  $('pwbox').hidden = true;
  $('pwresetrow').hidden = true;
  $('pw').value = '';
  $('pw2').value = '';
}
function openAdminBox() {
  $('key').value = get('key', '');
  $('workerUrl').value = get('workerUrl', '');
  $('model').value = get('model', 'gemini-flash-lite-latest');
  $('adminbox').hidden = false;
}

$('lock').onclick = () => {
  if (!$('adminbox').hidden || !$('pwbox').hidden) { closeAdmin(); return msg(''); }
  const has = !!get('admin');
  $('pw2box').hidden = has;
  $('pwresetrow').hidden = !has;
  $('pw').value = ''; $('pw2').value = '';
  $('pwhint').textContent = has
    ? 'Passwort eingeben. Falls du es vergessen hast → zurücksetzen.'
    : 'Neues Passwort festlegen (min. 4 Zeichen). Bitte zweimal eingeben.';
  $('pwbox').hidden = false;
  $('pw').focus();
};

$('pwok').onclick = async () => {
  try {
    const pw = $('pw').value; let a = get('admin');
    if (!a) {
      if (pw.length < 4) return msg('Mindestens 4 Zeichen.');
      if (pw !== $('pw2').value) return msg('Passwörter ungleich.');
      const salt = String(crypto.getRandomValues(new Uint32Array(2)));
      const h = await hash(pw, salt);
      const ok = put('admin', { salt, h });
      if (!ok) return msg('Speichern fehlgeschlagen. Browser-Speicher voll oder blockiert?');
      // Verifizieren
      const check = get('admin');
      if (!check || check.h !== h) return msg('Speichern wurde nicht übernommen. Bitte Browser-Daten prüfen.');
    } else {
      const h = await hash(pw, a.salt);
      if (h !== a.h) return msg('Falsches Passwort. Bei Vergessen: „Passwort zurücksetzen".');
    }
    $('pw').value = ''; $('pw2').value = '';
    $('pwbox').hidden = true;
    $('pwresetrow').hidden = true;
    openAdminBox();
    msg('✓ Admin-Bereich geöffnet.');
  } catch (e) {
    console.error(e);
    msg('Fehler: ' + e.message);
  }
};

$('pwcancel').onclick = () => { closeAdmin(); msg(''); };

$('pwreset').onclick = () => {
  if (!confirm('Passwort und gespeicherten API-Schlüssel wirklich löschen?\nDu kannst danach ein neues Passwort setzen.')) return;
  del('admin');
  del('key');
  del('workerUrl');
  del('model');
  closeAdmin();
  msg('Passwort + Schlüssel gelöscht. Bitte 🔑 Admin neu öffnen und Passwort setzen.');
};

$('pwchange').onclick = async () => {
  const oldPw = prompt('Altes Passwort:');
  if (!oldPw) return;
  const a = get('admin');
  if (!a || await hash(oldPw, a.salt) !== a.h) return msg('Falsches Passwort.');
  const newPw = prompt('Neues Passwort (min. 4 Zeichen):');
  if (!newPw || newPw.length < 4) return msg('Mindestens 4 Zeichen.');
  const salt = String(crypto.getRandomValues(new Uint32Array(2)));
  const h = await hash(newPw, salt);
  if (!put('admin', { salt, h })) return msg('Speichern fehlgeschlagen.');
  msg('✓ Passwort geändert.');
};

$('keysave').onclick = () => {
  const k = $('key').value.trim();
  const w = $('workerUrl').value.trim();
  const m = $('model').value.trim();
  if (k) put('key', k); else del('key');
  if (w) put('workerUrl', w); else del('workerUrl');
  if (m) put('model', m); else del('model');
  const check = get('key', '');
  if (k && check !== k) return msg('Speichern fehlgeschlagen – bitte Browser-Speicher prüfen.');
  msg('✓ Gespeichert.');
};

/* ===== UI-Sprache ===== */
$('ui').value = ui;
$('ui').onchange = () => {
  const l = $('ui').value;
  if (l !== 'de' && !apiKey() && !workerUrl()) { $('ui').value = ui; return needKey(); }
  put('ui', l);
  location.reload();
};

/* ===== Kommentar / Screenshot ===== */
$('cpaste').onclick = async () => { try { $('com').value = (await navigator.clipboard.readText()).slice(0, 3000); } catch { msg('Einfügen nicht möglich.'); } };
$('ctrans').onclick = async () => { const t = $('com').value.trim(); if (!t) return msg('Text fehlt.'); if (!apiKey() && !workerUrl()) return needKey(); msg('Einen Moment …'); try { const r = await ask('Übersetze ins ' + NAMES[ui] + ': ' + t); $('out').replaceChildren(); card(Array.isArray(r) ? r[0] : (r.t || r), '', true, ui); msg(''); } catch (e) { msg(e.message); } };
$('cexp').onclick = async () => { const t = $('com').value.trim(); if (!t) return msg('Text fehlt.'); if (!apiKey() && !workerUrl()) return needKey(); msg('Einen Moment …'); try { const r = await ask('Erkläre kurz auf ' + NAMES[ui] + ': ' + t); $('out').replaceChildren(); card(Array.isArray(r) ? r[0] : (r.t || r), '', true, ui); msg(''); } catch (e) { msg(e.message); } };

$('cscreen').onclick = () => $('cscreenFile').click();
$('cscreenFile').onchange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  if (!apiKey()) { e.target.value = ''; return msg('Bitte zuerst Admin öffnen und Gemini-Schlüssel eintragen.'); }
  msg('Lese Screenshot …');
  const reader = new FileReader();
  reader.onload = async () => {
    const base64 = reader.result.split(',')[1];
    try {
      const text = await askImage('Extrahiere den gesamten Text aus diesem Screenshot. Gib nur den Text zurück, ohne Kommentare.', base64, file.type);
      $('com').value = text.trim().slice(0, 3000);
      msg('Text aus Screenshot übernommen.');
    } catch (err) {
      msg(err.message);
    } finally {
      e.target.value = '';
    }
  };
  reader.readAsDataURL(file);
};

/* ===== Hauptaktionen ===== */
async function run(mode) {
  const ans = mode === 'ans', tr = mode === 'trans', text = $(ans ? 'com' : 'text').value.trim(), mine = $('mine').value.trim();
  if (!text) return msg('Bitte zuerst einen Text eingeben.');
  if (!apiKey() && !workerUrl()) return needKey();
  const n = +$('num').value, info = $('info').value.trim(), lang = $('lang').value;
  const q = tr ? `Übersetze ins ${lang}. ${extra()}Antworte als JSON-Array mit ${n} Texten: ${text}`
    : ans ? `Schreibe ${n} Antworten auf diesen Beitrag (${$('kind').value}, ${$('style').value}). ${mine ? 'Meine Meinung: ' + mine + '. ' : 'Denke dir eine passende Meinung selbst. '}${extra()}Antworte als JSON-Array: ${text}`
    : `${mode === 'fix' ? 'Korrigiere' : 'Schreibe ' + (STYLES[$('style').value] || '')} . ${info} ${extra()}Antworte als JSON-Array mit ${n} Texten: ${text}`;
  $('fix').disabled = $('rew').disabled = $('ans').disabled = $('trans').disabled = true;
  msg('Einen Moment …'); $('out').replaceChildren();
  try {
    const r = await ask(q); const arr = Array.isArray(r) ? r : [String(r)];
    arr.forEach(v => card(v, ans || tr ? '' : text, tr, tr ? codeOf(lang) : ui));
    put('hist', [arr[0], ...get('hist', [])].slice(0, 20)); history_(); msg('');
  } catch (e) { msg(e.message); }
  $('fix').disabled = $('rew').disabled = $('ans').disabled = $('trans').disabled = false;
}

async function autoAnswer() {
  const text = $('com').value.trim();
  if (!text) return msg('Bitte Beitrag/Kommentar einfügen.');
  if (!apiKey() && !workerUrl()) return needKey();
  $('out').replaceChildren();
  msg('KI denkt sich 3 Antworten aus …');
  try {
    const q = `Du bist ein hilfreicher Assistent für soziale Medien. Ein Nutzer hat folgenden Beitrag/Kommentar gesehen: """${text}""". Schreibe 3 verschiedene, kurze, natürliche Antworten (Variante 1: zustimmend, Variante 2: höflich widersprechend, Variante 3: nachfragend). Antworte als JSON-Array mit 3 Texten.`;
    const r = await ask(q);
    const arr = Array.isArray(r) ? r : [String(r)];
    arr.forEach(v => card(v, '', false, ui));
    msg('');
  } catch (e) { msg(e.message); }
}

const ICONS = { Kopieren:'📋', Teilen:'📤', Übernehmen:'⬆️', Vorlesen:'🔊', 'Als Favorit speichern':'⭐', Entfernen:'🗑️' };
function btn(label, fn) { const b = document.createElement('button'); b.type = 'button'; b.textContent = ICONS[label] || label; b.title = T(label); b.setAttribute('aria-label', T(label)); b.onclick = fn; return b; }
const copy = v => navigator.clipboard.writeText(v).then(() => msg('Kopiert.'), () => msg('Kopieren nicht möglich.'));
function speak(v, l) { const s = window.speechSynthesis; if (!s) return; if (s.speaking) return s.cancel(); const u = new SpeechSynthesisUtterance(v); u.lang = VOICE[l] || 'de-DE'; s.speak(u); }
function fav(v) { put('saved', [v, ...get('saved', []).filter(x => x !== v)].slice(0, 100)); saved_(); msg('Gemerkt.'); }
function saved_() {
  const list = get('saved', []);
  $('saved').replaceChildren(...list.map(v => {
    const d = document.createElement('div'), p = document.createElement('p'), r = document.createElement('div');
    r.className = 'tools'; p.textContent = v;
    r.append(
      btn('Übernehmen', () => { setText(v); $('nav').hidden = true; }),
      btn('Kopieren', () => copy(v)),
      btn('Entfernen', () => { put('saved', get('saved', []).filter(x => x !== v)); saved_(); })
    );
    d.append(p, r); return d;
  }));
}
function card(v, orig, tr, lg) {
  const c = document.createElement('div'), p = document.createElement('p'), r = document.createElement('div');
  c.className = 'card'; r.className = 'tools'; p.textContent = v;
  r.append(
    btn('Kopieren', () => copy(v)),
    btn('Teilen', () => navigator.share ? navigator.share({ text: v }).catch(() => {}) : copy(v)),
    btn('Übernehmen', () => setText(v)),
    btn('Vorlesen', () => speak(v, lg)),
    btn('Als Favorit speichern', () => fav(v))
  );
  c.append(p, r); $('out').append(c);
}
function history_() {
  $('hist').replaceChildren(...get('hist', []).map(v => {
    const p = document.createElement('p'); p.textContent = v;
    p.style.cursor = 'pointer';
    p.onclick = () => { setText(v); $('nav').hidden = true; };
    return p;
  }));
}

let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  $('install').hidden = false;
});
$('install').onclick = async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  $('install').hidden = true;
};

$('menu').onclick = () => $('nav').hidden = !$('nav').hidden;
$('clearHist').onclick = () => { put('hist', []); history_(); };
$('text').oninput = count;
$('ans').onclick = () => run('ans');
$('trans').onclick = () => run('trans');
$('fix').onclick = () => run('fix');
$('rew').onclick = () => run('rew');
$('autoans').onclick = autoAnswer;
$('clear').onclick = () => { setText(''); $('info').value = $('com').value = $('mine').value = ''; $('out').replaceChildren(); msg(''); };
$('del').onclick = () => { setText(''); $('out').replaceChildren(); msg(''); };
$('undo').onclick = () => { if (undo.length) { $('text').value = undo.pop(); count(); } };
$('paste').onclick = async () => { try { setText($('text').value + await navigator.clipboard.readText()); } catch { msg('Einfügen nicht möglich.'); } };
$('copyText').onclick = () => copy($('text').value);
$('mic').onclick = () => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return msg('Spracherkennung nicht verfügbar.');
  const r = new SR(); r.lang = VOICE[ui] || 'de-DE'; r.interimResults = false;
  r.onresult = e => { const t = e.results[0][0].transcript; setText(($('text').value ? $('text').value + ' ' : '') + t); msg(''); };
  r.onerror = e => msg('Spracherkennung: ' + e.error);
  r.start(); msg('Höre zu …');
};

count(); history_(); saved_();
if (!apiKey() && !workerUrl()) msg('Bitte 🔑 Admin öffnen und Gemini-Schlüssel oder Worker eintragen.');
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
