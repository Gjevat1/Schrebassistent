const $ = (id) => document.getElementById(id);

const OCC = {
  "Privat": "Privat, natürlich und ohne Tabu, aber respektvoll. Persönliche Nachricht.",
  "Beruflich": "Beruflich und klar. Je nach Art als E-Mail, Regiebericht oder Tätigkeitsbeschreibung.",
  "Soziale Medien": "Für soziale Medien. Je nach Art Facebook, TikTok oder E-Mail. Beitrag beantworten, kurz und passend zur Plattform."
};

const KINDS = {
  "Privat": ["Nachricht", "Einladung", "Absage", "Entschuldigung", "Dankeschön", "Ohne Tabu"],
  "Beruflich": ["E-Mail", "Regiebericht", "Tätigkeit", "Termin", "Angebot", "Reklamation"],
  "Soziale Medien": ["Facebook", "TikTok", "E-Mail", "Beitrag beantworten", "Kommentar"]
};

const I18N = {
  de: {
    subtitle: "Sätze schreiben, korrigieren, übersetzen",
    occ: "Bereich", kind: "Art", received: "Nachricht / Beitrag",
    mine: "Meine Meinung (Stichworte)", tone: "Ton", edit: "Text bearbeiten",
    lang: "Übersetzen nach", result: "Ergebnis",
    wait: "Bitte kurz warten …", empty: "Hier erscheinen deine 3 Varianten.",
    copyOne: "📋 Diese Variante kopieren", copied: "✅ Kopiert",
    copyFail: "Kopieren nicht möglich – bitte Text manuell markieren.",
    pasteFail: "Einfügen bitte lange ins Feld drücken und „Einfügen“ wählen.",
    noKeySaved: "Kein Schlüssel eingegeben.", keySaved: "Gemini-Schlüssel gespeichert.",
    keyCleared: "Gemini-Schlüssel entfernt.", keyStatusOn: "Gemini-Schlüssel gespeichert", keyStatusOff: "Kein Schlüssel gespeichert",
    showKey: "👁 Anzeigen", hideKey: "🙈 Verbergen",
    promptCopied: "KI-Prompt kopiert.", variant: "Variante",
    invalidKey: "Ungültiger Gemini-Schlüssel. Ein Gemini-API-Key beginnt meist mit „AIza“."
  },
  at: {
    subtitle: "Sätze schreiben, ausbessern, übersetzen",
    occ: "Bereich", kind: "Art", received: "Nachricht / Beitrag",
    mine: "Meine Meinung (Stichwörter)", tone: "Ton", edit: "Text bearbeiten",
    lang: "Übersetzen auf", result: "Ergebnis",
    wait: "Bitte kurz warten …", empty: "Da erscheinen deine 3 Varianten.",
    copyOne: "📋 Diese Variante kopieren", copied: "✅ Kopiert",
    copyFail: "Kopieren geht grad net – bitte Text händisch markieren.",
    pasteFail: "Zum Einfügen bitte lang ins Feld drucken und „Einfügen“ wählen.",
    noKeySaved: "Kein Schlüssel eingegeben.", keySaved: "Gemini-Schlüssel gespeichert.",
    keyCleared: "Gemini-Schlüssel entfernt.", keyStatusOn: "Gemini-Schlüssel gespeichert", keyStatusOff: "Kein Schlüssel gespeichert",
    showKey: "👁 Anzeigen", hideKey: "🙈 Verbergen",
    promptCopied: "KI-Prompt kopiert.", variant: "Variante",
    invalidKey: "Ungültiger Gemini-Schlüssel. Ein Gemini-Key fangt meist mit „AIza“ an."
  },
  ka: {
    subtitle: "Sätz schreiben, ausbessern und übersetzen",
    occ: "Bereich", kind: "Art", received: "Nachricht / Beitrag",
    mine: "Meine Meinung (Stichwörter)", tone: "Ton", edit: "Text bearbeiten",
    lang: "Übersetzen auf", result: "Ergebnis",
    wait: "Bitte kurz warten …", empty: "Do erscheinen deine 3 Varianten.",
    copyOne: "📋 Die Variante kopieren", copied: "✅ Kopiert",
    copyFail: "Kopieren geht nit – bitte den Text selber markieren.",
    pasteFail: "Zum Einfügen bitte lang ins Feld drucken und „Einfügen“ nehmen.",
    noKeySaved: "Ka Schlüssel drin.", keySaved: "Gemini-Schlüssel is gespeichert.",
    keyCleared: "Gemini-Schlüssel is weg.", keyStatusOn: "Gemini-Schlüssel is gespeichert", keyStatusOff: "Ka Schlüssel gespeichert",
    showKey: "👁 Anzeigen", hideKey: "🙈 Verbergen",
    promptCopied: "KI-Prompt kopiert.", variant: "Variante",
    invalidKey: "Falscher Gemini-Schlüssel. Der fangt meist mit „AIza“ an."
  },
  sq: {
    subtitle: "Shkruaj, korrigjo dhe përkthe fjali",
    occ: "Fusha", kind: "Lloji", received: "Mesazhi / postimi",
    mine: "Mendimi im (fjalë kyçe)", tone: "Toni", edit: "Redakto tekstin",
    lang: "Përkthe në", result: "Rezultati",
    wait: "Ju lutem prisni pak …", empty: "Këtu do të shfaqen 3 variantet tuaja.",
    copyOne: "📋 Kopjo këtë variant", copied: "✅ U kopjua",
    copyFail: "Kopjimi nuk është i mundur – zgjidhni tekstin manualisht.",
    pasteFail: "Për ngjitje mbani shtypur fushën dhe zgjidhni „Ngjit“.",
    noKeySaved: "Nuk është futur asnjë çelës.", keySaved: "Çelësi Gemini u ruajt.",
    keyCleared: "Çelësi Gemini u fshi.", keyStatusOn: "Çelësi Gemini është i ruajtur", keyStatusOff: "Asnjë çelës i ruajtur",
    showKey: "👁 Shfaq", hideKey: "🙈 Fshih",
    promptCopied: "Kërkesa AI u kopjua.", variant: "Varianti",
    invalidKey: "Çelës i pavlefshëm Gemini. Zakonisht fillon me „AIza“."
  },
  hr: {
    subtitle: "Pisanje, ispravljanje i prevođenje rečenica",
    occ: "Područje", kind: "Vrsta", received: "Poruka / objava",
    mine: "Moje mišljenje (natuknice)", tone: "Ton", edit: "Uredi tekst",
    lang: "Prevedi na", result: "Rezultat",
    wait: "Molim pričekajte …", empty: "Ovdje će se prikazati vaše 3 varijante.",
    copyOne: "📋 Kopiraj ovu varijantu", copied: "✅ Kopirano",
    copyFail: "Kopiranje nije uspjelo – označite tekst ručno.",
    pasteFail: "Za lijepljenje držite pritisnuto u polju i odaberite „Zalijepi“.",
    noKeySaved: "Ključ nije unesen.", keySaved: "Gemini ključ je spremljen.",
    keyCleared: "Gemini ključ je uklonjen.", keyStatusOn: "Gemini ključ je spremljen", keyStatusOff: "Nema spremljenog ključa",
    showKey: "👁 Prikaži", hideKey: "🙈 Sakrij",
    promptCopied: "AI upit je kopiran.", variant: "Varijanta",
    invalidKey: "Neispravan Gemini ključ. Obično počinje sa „AIza“."
  },
  bs: {
    subtitle: "Pisanje, ispravljanje i prevođenje rečenica",
    occ: "Područje", kind: "Vrsta", received: "Poruka / objava",
    mine: "Moje mišljenje (ključne riječi)", tone: "Ton", edit: "Uredi tekst",
    lang: "Prevedi na", result: "Rezultat",
    wait: "Molimo sačekajte …", empty: "Ovdje će se prikazati vaše 3 varijante.",
    copyOne: "📋 Kopiraj ovu varijantu", copied: "✅ Kopirano",
    copyFail: "Kopiranje nije uspjelo – označite tekst ručno.",
    pasteFail: "Za lijepljenje držite pritisnuto polje i odaberite „Zalijepi“.",
    noKeySaved: "Ključ nije unesen.", keySaved: "Gemini ključ je sačuvan.",
    keyCleared: "Gemini ključ je uklonjen.", keyStatusOn: "Gemini ključ je sačuvan", keyStatusOff: "Nema sačuvanog ključa",
    showKey: "👁 Prikaži", hideKey: "🙈 Sakrij",
    promptCopied: "AI upit je kopiran.", variant: "Varijanta",
    invalidKey: "Neispravan Gemini ključ. Obično počinje sa „AIza“."
  },
  sr: {
    subtitle: "Pisanje, ispravljanje i prevođenje rečenica",
    occ: "Oblast", kind: "Vrsta", received: "Poruka / objava",
    mine: "Moje mišljenje (ključne reči)", tone: "Ton", edit: "Uredi tekst",
    lang: "Prevedi na", result: "Rezultat",
    wait: "Molimo sačekajte …", empty: "Ovde će se prikazati vaše 3 varijante.",
    copyOne: "📋 Kopiraj ovu varijantu", copied: "✅ Kopirano",
    copyFail: "Kopiranje nije uspelo – označite tekst ručno.",
    pasteFail: "Za lepljenje držite pritisnuto polje i izaberite „Nalepi“.",
    noKeySaved: "Ključ nije unet.", keySaved: "Gemini ključ je sačuvan.",
    keyCleared: "Gemini ključ je uklonjen.", keyStatusOn: "Gemini ključ je sačuvan", keyStatusOff: "Nema sačuvanog ključa",
    showKey: "👁 Prikaži", hideKey: "🙈 Sakrij",
    promptCopied: "AI upit je kopiran.", variant: "Varijanta",
    invalidKey: "Neispravan Gemini ključ. Obično počinje sa „AIza“."
  },
  en: {
    subtitle: "Write, correct and translate sentences",
    occ: "Area", kind: "Type", received: "Message / post",
    mine: "My opinion (keywords)", tone: "Tone", edit: "Edit text",
    lang: "Translate to", result: "Result",
    wait: "Please wait a moment …", empty: "Your 3 variants will appear here.",
    copyOne: "📋 Copy this variant", copied: "✅ Copied",
    copyFail: "Could not copy – please select the text manually.",
    pasteFail: "Long-press the field and choose “Paste”.",
    noKeySaved: "No key entered.", keySaved: "Gemini key saved.",
    keyCleared: "Gemini key removed.", keyStatusOn: "Gemini key saved", keyStatusOff: "No key saved",
    showKey: "👁 Show", hideKey: "🙈 Hide",
    promptCopied: "AI prompt copied.", variant: "Variant",
    invalidKey: "Invalid Gemini key. Usually starts with “AIza”."
  },
  tr: {
    subtitle: "Cümle yaz, düzelt ve çevir",
    occ: "Alan", kind: "Tür", received: "Mesaj / gönderi",
    mine: "Fikrim (anahtar kelimeler)", tone: "Ton", edit: "Metni düzenle",
    lang: "Şuraya çevir", result: "Sonuç",
    wait: "Lütfen biraz bekleyin …", empty: "3 seçeneğiniz burada görünecek.",
    copyOne: "📋 Bu seçeneği kopyala", copied: "✅ Kopyalandı",
    copyFail: "Kopyalanamadı – metni elle seçin.",
    pasteFail: "Yapıştırmak için alana uzun basıp „Yapıştır“ı seçin.",
    noKeySaved: "Anahtar girilmedi.", keySaved: "Gemini anahtarı kaydedildi.",
    keyCleared: "Gemini anahtarı silindi.", keyStatusOn: "Gemini anahtarı kayıtlı", keyStatusOff: "Kayıtlı anahtar yok",
    showKey: "👁 Göster", hideKey: "🙈 Gizle",
    promptCopied: "AI komutu kopyalandı.", variant: "Seçenek",
    invalidKey: "Geçersiz Gemini anahtarı. Genellikle “AIza” ile başlar."
  },
  it: {
    subtitle: "Scrivi, correggi e traduci frasi",
    occ: "Area", kind: "Tipo", received: "Messaggio / post",
    mine: "La mia opinione (parole chiave)", tone: "Tono", edit: "Modifica testo",
    lang: "Traduci in", result: "Risultato",
    wait: "Attendere un momento …", empty: "Qui appariranno le tue 3 varianti.",
    copyOne: "📋 Copia questa variante", copied: "✅ Copiato",
    copyFail: "Impossibile copiare – seleziona il testo manualmente.",
    pasteFail: "Tieni premuto il campo e scegli “Incolla”.",
    noKeySaved: "Nessuna chiave inserita.", keySaved: "Chiave Gemini salvata.",
    keyCleared: "Chiave Gemini rimossa.", keyStatusOn: "Chiave Gemini salvata", keyStatusOff: "Nessuna chiave salvata",
    showKey: "👁 Mostra", hideKey: "🙈 Nascondi",
    promptCopied: "Prompt AI copiato.", variant: "Variante",
    invalidKey: "Chiave Gemini non valida. Di solito inizia con “AIza”."
  }
};

const undoStack = [];
let activeController = null;
let lastVariants = [];
let objectUrl = null;
let installPrompt = null;

function currentLang() {
  return I18N[$("ui").value] ? $("ui").value : "de";
}
function t() {
  return I18N[currentLang()];
}

function getSavedKey() {
  return (localStorage.getItem("schreibassistent-gemini-key") || localStorage.getItem("schreibassistent-key") || "").trim();
}

function snapshotInputs() {
  undoStack.push({
    received: $("received").value,
    mine: $("mine").value,
    edit: $("edit").value
  });
  if (undoStack.length > 30) undoStack.shift();
}

function setKinds() {
  const list = KINDS[$("occ").value] || KINDS.Privat;
  const prev = $("kind").value;
  $("kind").innerHTML = "";
  for (const x of list) {
    const opt = document.createElement("option");
    opt.value = x;
    opt.textContent = x;
    $("kind").appendChild(opt);
  }
  if (list.includes(prev)) $("kind").value = prev;
}

function updateKeyUI() {
  const tr = t();
  const saved = getSavedKey();
  if ($("apiKey") && document.activeElement !== $("apiKey")) {
    $("apiKey").value = saved;
  }
  if ($("keyStatus")) {
    if (!saved) {
      $("keyStatus").textContent = `⚠️ ${tr.keyStatusOff}`;
    } else if (!saved.startsWith("AIza")) {
      $("keyStatus").textContent = `⚠️ ${tr.keyStatusOn} (${tr.invalidKey})`;
    } else {
      $("keyStatus").textContent = `✅ ${tr.keyStatusOn}`;
    }
  }
  if ($("toggleKeyBtn")) {
    $("toggleKeyBtn").textContent = $("apiKey").type === "password" ? tr.showKey : tr.hideKey;
  }
}

function applyUiLang() {
  const tr = t();
  $("subtitle").textContent = tr.subtitle;
  $("occLabel").textContent = tr.occ;
  $("kindLabel").textContent = tr.kind;
  $("receivedTitle").textContent = tr.received;
  $("mineTitle").textContent = tr.mine;
  $("toneLabel").textContent = tr.tone;
  $("editTitle").textContent = tr.edit;
  $("langLabel").textContent = tr.lang;
  $("resultTitle").textContent = tr.result;
  document.documentElement.lang = currentLang() === "at" || currentLang() === "ka" ? "de-AT" : currentLang();
  localStorage.setItem("schreibassistent-ui", currentLang());
  updateKeyUI();
  if (lastVariants.length) renderVariants(lastVariants);
  else $("results").innerHTML = `<p class="hint">${tr.empty}</p>`;
}

function clean(s) {
  return String(s || "").trim().replace(/\s+/g, " ").replace(/\s+([,.!?;:])/g, "$1");
}

function sentence(s) {
  const c = clean(s);
  if (!c) return "";
  const cap = c[0].toUpperCase() + c.slice(1);
  return /[.!?…]$/.test(cap) ? cap : cap + ".";
}

async function copyText(text, btn) {
  const tr = t();
  try {
    await navigator.clipboard.writeText(text);
    if (btn) {
      const orig = btn.textContent;
      btn.textContent = tr.copied;
      setTimeout(() => { btn.textContent = orig; }, 1400);
    }
  } catch {
    alert(tr.copyFail);
  }
}

function renderVariants(list) {
  lastVariants = list.filter(Boolean).slice(0, 4);
  const container = $("results");
  container.innerHTML = "";
  const tr = t();

  lastVariants.forEach((text, i) => {
    const card = document.createElement("div");
    card.className = "variant";

    const title = document.createElement("strong");
    title.textContent = i < 3 ? `${tr.variant} ${i + 1}` : "Hinweis";

    const p = document.createElement("p");
    p.textContent = text;

    card.append(title, p);

    if (i < 3) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.copy = String(i);
      btn.textContent = tr.copyOne;
      btn.addEventListener("click", () => copyText(text, btn));
      card.appendChild(btn);
    }
    container.appendChild(card);
  });
}

function styleHint() {
  const ui = currentLang();
  if (ui === "at") return "Sprachstil: Natürliches österreichisches Deutsch (z. B. Jause, passt schon, ausgehen, bitte/danke).";
  if (ui === "ka") return "Sprachstil: Freundliches Deutsch mit leichtem Kärntner Einschlag (locker, herzlich, gut verständlich, nicht übertrieben).";
  return "";
}

function buildPrompt(task) {
  const occ = $("occ").value;
  return [
    `Du bist Schreibassistent. Bereich: ${occ}. Art: ${$("kind").value}. Regel: ${OCC[occ] || ""}`,
    styleHint(),
    `Ton: ${$("tone").value}.`,
    `Nachricht/Beitrag:\n${$("received").value.trim() || "-"}`,
    `Meine Meinung/Stichworte:\n${$("mine").value.trim() || "-"}`,
    `Text:\n${$("edit").value.trim() || "-"}`,
    `Aufgabe: ${task}`,
    "Gib genau 3 Varianten aus, getrennt durch eine eigene Zeile mit ---. Keine Einleitung oder Erklärung."
  ].filter(Boolean).join("\n");
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const res = String(reader.result || "");
      const idx = res.indexOf(",");
      resolve(idx >= 0 ? res.slice(idx + 1) : res);
    };
    reader.onerror = () => reject(new Error("Bild konnte nicht gelesen werden."));
    reader.readAsDataURL(file);
  });
}

function parseVariants(raw) {
  const parts = String(raw || "")
    .split(/\n\s*-{3,}\s*\n/g)
    .map((x) => x.replace(/^\s*(Variante\s*\d+\s*[:.-]?|\d+[.)]\s*)/i, "").trim())
    .filter(Boolean);
  return parts.slice(0, 3);
}

function setBusy(busy) {
  for (const id of ["answersBtn", "autoans", "correctBtn", "rewriteBtn", "translateBtn"]) {
    const el = $(id);
    if (el) el.disabled = busy;
  }
}

async function askAI(task, signal) {
  const key = getSavedKey();
  if (!key) return null;

  const parts = [{ text: buildPrompt(task) }];
  const shotFile = $("shot").files?.[0];
  if (shotFile && shotFile.size <= 4 * 1024 * 1024) {
    const base64Data = await fileToBase64(shotFile);
    parts.push({
      inline_data: {
        mime_type: shotFile.type || "image/jpeg",
        data: base64Data
      }
    });
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(key)}`;
  const res = await fetch(endpoint, {
    method: "POST",
    signal,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts }],
      generationConfig: { temperature: 0.7 }
    })
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Gemini-Anfrage fehlgeschlagen (${res.status})${errText ? ": " + errText.slice(0, 140) : ""}`);
  }

  const data = await res.json();
  const content = data?.candidates?.[0]?.content?.parts
    ?.map((p) => p.text || "")
    .join("\n")
    .trim();
  if (!content) throw new Error("Leere Gemini-Antwort erhalten.");
  return parseVariants(content);
}

function localAnswers(auto = false) {
  const mine = sentence($("mine").value);
  const base = mine || (auto
    ? "Danke für deine Nachricht. Ich habe sie gelesen und melde mich dazu."
    : "Danke für deine Nachricht.");

  if ($("occ").value === "Beruflich") {
    return [
      `Guten Tag,\n\nvielen Dank für Ihre Nachricht. ${base}\n\nMit freundlichen Grüßen`,
      `Guten Tag,\n\n${base} Bitte geben Sie mir kurz Bescheid, ob das so passt.\n\nMit freundlichen Grüßen`,
      `Hallo,\n\nkurz dazu: ${base}\n\nViele Grüße`
    ];
  }
  if ($("occ").value === "Soziale Medien") {
    return [base, `Danke für deinen Beitrag! ${base}`, `${base} Wie siehst du das?`];
  }
  if (currentLang() === "ka") {
    return [base, `Servus, danke für deine Nachricht. ${base}`, `${base} Gib ma kurz Bescheid, ob des so passt.`];
  }
  if (currentLang() === "at") {
    return [base, `Hallo, danke für deine Nachricht. ${base}`, `${base} Sag ma bitte kurz, ob das für dich passt.`];
  }
  return [base, `Hallo, danke für deine Nachricht. ${base}`, `${base} Sag mir bitte kurz, ob das für dich passt.`];
}

async function run(task, fallbackFn) {
  if (activeController) activeController.abort();
  activeController = new AbortController();
  setBusy(true);
  $("results").innerHTML = `<p class="hint">${t().wait}</p>`;

  try {
    const ai = await askAI(task, activeController.signal);
    if (ai && ai.length) {
      renderVariants(ai);
    } else {
      renderVariants(fallbackFn());
    }
  } catch (e) {
    if (e.name === "AbortError") return;
    const fb = fallbackFn();
    renderVariants([...fb, e.message]);
  } finally {
    activeController = null;
    setBusy(false);
  }
}

$("occ").addEventListener("change", setKinds);
setKinds();

$("ui").addEventListener("change", applyUiLang);
const savedUi = localStorage.getItem("schreibassistent-ui");
if (savedUi && I18N[savedUi]) $("ui").value = savedUi;
applyUiLang();
updateKeyUI();

$("clearBtn").onclick = () => {
  snapshotInputs();
  $("received").value = "";
  $("mine").value = "";
  $("edit").value = "";
  $("shot").value = "";
  if (objectUrl) { URL.revokeObjectURL(objectUrl); objectUrl = null; }
  $("shotPreview").removeAttribute("src");
  $("shotPreview").hidden = true;
};

$("undoBtn").onclick = () => {
  const prev = undoStack.pop();
  if (!prev) return;
  $("received").value = prev.received;
  $("mine").value = prev.mine;
  $("edit").value = prev.edit;
};

$("pasteBtn").onclick = async () => {
  try {
    const txt = await navigator.clipboard.readText();
    snapshotInputs();
    $("received").value = txt;
  } catch {
    alert(t().pasteFail);
  }
};

$("shot").addEventListener("change", (e) => {
  const f = e.target.files?.[0];
  if (!f) return;
  if (objectUrl) URL.revokeObjectURL(objectUrl);
  objectUrl = URL.createObjectURL(f);
  $("shotPreview").src = objectUrl;
  $("shotPreview").hidden = false;
});

$("answersBtn").onclick = () =>
  run("Schreibe 3 passende Antworten und verwende meine Meinung/Stichworte.", () => localAnswers(false));

$("autoans").onclick = () =>
  run("Denke dir selbst 3 passende Antworten auf die Nachricht/den Beitrag aus.", () => localAnswers(true));

$("correctBtn").onclick = () =>
  run("Korrigiere Rechtschreibung und Grammatik, behalte die Bedeutung. 3 Varianten.", () => {
    const s = sentence($("edit").value || $("received").value);
    return s ? [s] : [];
  });

$("rewriteBtn").onclick = () =>
  run("Schreibe den Text in 3 besseren Varianten um, gleiche Bedeutung.", () => {
    const s = sentence($("edit").value || $("received").value);
    return s ? [s, "Kurz gesagt: " + s, "Ich möchte dir Folgendes sagen: " + s] : [];
  });

$("translateBtn").onclick = async () => {
  const targetLang = $("lang").value;
  const task = `Übersetze den Text vollständig nach ${targetLang}. 3 Varianten: normal, höflich, kurz.`;
  const key = getSavedKey();
  if (key) return run(task, () => []);
  const p = buildPrompt(task);
  await copyText(p);
  renderVariants([
    `Für die Übersetzung nach ${targetLang} wurde der fertige KI-Prompt kopiert. Füge ihn in Gemini ein. Mit eigenem Gemini-Schlüssel übersetzt Schreibassistent direkt hier.`
  ]);
};

$("copyAllBtn").onclick = () => {
  const texts = lastVariants.slice(0, 3).join("\n\n---\n\n");
  if (texts) copyText(texts, $("copyAllBtn"));
};

$("toggleKeyBtn").onclick = () => {
  const inp = $("apiKey");
  inp.type = inp.type === "password" ? "text" : "password";
  updateKeyUI();
};

$("saveKeyBtn").onclick = () => {
  const k = $("apiKey").value.trim();
  if (!k) {
    alert(t().noKeySaved);
    return;
  }
  localStorage.setItem("schreibassistent-gemini-key", k);
  localStorage.removeItem("schreibassistent-key");
  $("apiKey").type = "password";
  updateKeyUI();
  alert(t().keySaved);
};

$("deleteKeyBtn").onclick = () => {
  localStorage.removeItem("schreibassistent-gemini-key");
  localStorage.removeItem("schreibassistent-key");
  $("apiKey").value = "";
  $("apiKey").type = "password";
  updateKeyUI();
  alert(t().keyCleared);
};

$("promptBtn").onclick = async () => {
  await copyText(buildPrompt("Schreibe 3 passende Antworten."));
  alert(t().promptCopied);
};

addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installPrompt = e;
  $("installBtn").hidden = false;
});

$("installBtn").onclick = async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  $("installBtn").hidden = true;
};

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(console.error));
}
