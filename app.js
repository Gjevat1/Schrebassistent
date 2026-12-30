const $=id=>document.getElementById(id);
const OCC={
 "Privat":"Privat, natürlich und ohne Tabu, aber respektvoll. Persönliche Nachricht.",
 "Beruflich":"Beruflich und klar. Je nach Art als E-Mail, Regiebericht oder Tätigkeitsbeschreibung.",
 "Soziale Medien":"Für soziale Medien. Je nach Art Facebook, TikTok oder E-Mail. Beitrag beantworten, kurz und passend zur Plattform."
};
const KINDS={
 "Privat":["Nachricht","Einladung","Absage","Entschuldigung","Dankeschön","Ohne Tabu"],
 "Beruflich":["E-Mail","Regiebericht","Tätigkeit","Termin","Angebot","Reklamation"],
 "Soziale Medien":["Facebook","TikTok","E-Mail","Beitrag beantworten","Kommentar"]
};
const I18N={
 de:{subtitle:"Sätze schreiben, korrigieren, übersetzen",occ:"Bereich",kind:"Art",received:"Nachricht / Beitrag",mine:"Meine Meinung (Stichworte)",tone:"Ton",edit:"Text bearbeiten",lang:"Übersetzen nach",result:"Ergebnis"},
 hr:{subtitle:"Pisanje, ispravljanje i prevođenje rečenica",occ:"Područje",kind:"Vrsta",received:"Poruka / objava",mine:"Moje mišljenje (natuknice)",tone:"Ton",edit:"Uredi tekst",lang:"Prevedi na",result:"Rezultat"},
 en:{subtitle:"Write, correct and translate sentences",occ:"Area",kind:"Type",received:"Message / post",mine:"My opinion (keywords)",tone:"Tone",edit:"Edit text",lang:"Translate to",result:"Result"}
};
let history=[];
function remember(){history.push($("com").value);if(history.length>30)history.shift()}
function setKinds(){$("style").innerHTML=KINDS[$("occ").value].map(x=>`<option>${x}</option>`).join("")}
$("occ").addEventListener("change",setKinds);setKinds();
$("ui").addEventListener("change",()=>{
 const t=I18N[$("ui").value];$("subtitle").textContent=t.subtitle;$("occLabel").textContent=t.occ;
 $("kindLabel").textContent=t.kind;$("receivedTitle").textContent=t.received;$("mineTitle").textContent=t.mine;
 $("toneLabel").textContent=t.tone;$("editTitle").textContent=t.edit;$("langLabel").textContent=t.lang;$("resultTitle").textContent=t.result;
 document.documentElement.lang=$("ui").value;localStorage.setItem("schreibassistent-ui",$("ui").value);
});
const savedUi=localStorage.getItem("schreibassistent-ui");if(savedUi){$("ui").value=savedUi;$("ui").dispatchEvent(new Event("change"))}
$("clearBtn").onclick=()=>{remember();$("com").value="";$("mine").value="";$("text").value="";$("shotPreview").hidden=true};
$("undoBtn").onclick=()=>{const v=history.pop();if(v!==undefined)$("com").value=v};
$("pasteBtn").onclick=async()=>{try{remember();$("com").value=await navigator.clipboard.readText()}catch{alert("Einfügen bitte lange ins Feld drücken und „Einfügen“ wählen.")}};
$("shot").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;$("shotPreview").src=URL.createObjectURL(f);$("shotPreview").hidden=false});
function clean(s){return s.trim().replace(/\s+/g," ").replace(/\s+([,.!?;:])/g,"$1")}
function sentence(s){s=clean(s);if(!s)return"";s=s[0].toUpperCase()+s.slice(1);if(!/[.!?]$/.test(s))s+=".";return s}
function show(list){
 $("results").innerHTML=list.map((x,i)=>`<div class="variant"><strong>Variante ${i+1}</strong><p></p><button data-copy="${i}">📋 Diese Variante kopieren</button></div>`).join("");
 [...$("results").querySelectorAll("p")].forEach((p,i)=>p.textContent=list[i]);
 [...$("results").querySelectorAll("[data-copy]")].forEach(b=>b.onclick=()=>navigator.clipboard.writeText(list[+b.dataset.copy]));
}
function prompt(task){
 return `Du bist Schreibassistent. Bereich: ${$("occ").value}. Art: ${$("style").value}. Regel: ${OCC[$("occ").value]}\nTon: ${$("tone").value}.\nNachricht/Beitrag:\n${$("com").value||"-"}\nMeine Meinung/Stichworte:\n${$("mine").value||"-"}\nText:\n${$("text").value||"-"}\nAufgabe: ${task}\nGib genau 3 Varianten aus, getrennt durch ---. Keine Erklärung.`;
}
async function gemini(parts){
 const key=localStorage.getItem("schreibassistent-gemini-key");
 if(!key)return null;
 const r=await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key="+encodeURIComponent(key),
 {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts}]})});
 if(!r.ok)throw new Error("Gemini-Anfrage fehlgeschlagen ("+r.status+")");
 const d=await r.json();
 return d.candidates?.[0]?.content?.parts?.map(x=>x.text||"").join("")||"";
}
async function askAI(task){
 const out=await gemini([{text:prompt(task)}]);
 if(out===null)return null;
 return out.split(/\n---\n/).map(x=>x.trim()).filter(Boolean).slice(0,3);
}
async function run(task,fallback){
 $("results").innerHTML="<p class='hint'>Bitte kurz warten …</p>";
 try{const ai=await askAI(task);show(ai&&ai.length?ai:fallback())}
 catch(e){show([...fallback(),"\nHinweis: "+e.message])}
}
function localAnswers(auto=false){
 const mine=sentence($("mine").value);
 const base=mine|| (auto?"Danke für deine Nachricht. Ich habe sie gelesen und melde mich dazu.":"Danke für deine Nachricht.");
 if($("occ").value==="Beruflich")return[
  `Guten Tag,\n\nvielen Dank für Ihre Nachricht. ${base}\n\nMit freundlichen Grüßen`,
  `Guten Tag,\n\n${base} Bitte geben Sie mir kurz Bescheid, ob das so passt.\n\nMit freundlichen Grüßen`,
  `Hallo,\n\nkurz dazu: ${base}\n\nViele Grüße`];
 if($("occ").value==="Soziale Medien")return[base,`Danke für deinen Beitrag! ${base}`,`${base} Wie siehst du das?`];
 return[base,`Hallo, danke für deine Nachricht. ${base}`,`${base} Sag mir bitte kurz, ob das für dich passt.`];
}
$("answersBtn").onclick=()=>run("Schreibe 3 passende Antworten und verwende meine Meinung/Stichworte.",()=>localAnswers(false));
$("autoans").onclick=()=>run("Denke dir selbst 3 passende Antworten auf die Nachricht/den Beitrag aus.",()=>localAnswers(true));
$("correctBtn").onclick=()=>run("Korrigiere Rechtschreibung und Grammatik, behalte die Bedeutung. 3 Varianten.",()=>[sentence($("text").value||$("com").value)]);
$("rewriteBtn").onclick=()=>run("Schreibe den Text in 3 besseren Varianten um, gleiche Bedeutung.",()=>{
 const s=sentence($("text").value||$("com").value);return[s,"Kurz gesagt: "+s,"Ich möchte dir Folgendes sagen: "+s]});
$("translateBtn").onclick=async()=>{
 const task=`Übersetze den Text vollständig nach ${$("lang").value}. 3 Varianten: normal, höflich, kurz.`;
 const key=localStorage.getItem("schreibassistent-gemini-key");
 if(key)return run(task,()=>[]);
 await navigator.clipboard.writeText(prompt(task));
 show([`Für die Übersetzung nach ${$("lang").value} wurde der fertige KI-Prompt kopiert. Füge ihn in ChatGPT oder Claude ein. Mit eigenem KI-Schlüssel übersetzt Schreibassistent direkt hier.`]);
};
$("copyAllBtn").onclick=()=>navigator.clipboard.writeText($("results").innerText);
$("promptBtn").onclick=async()=>{await navigator.clipboard.writeText(prompt("Schreibe 3 passende Antworten."));alert("KI-Prompt kopiert.")};
let installPrompt=null;
addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("installBtn").hidden=false});
$("installBtn").onclick=async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("installBtn").hidden=true};
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(console.error));

// Icons: Diktieren, Datei, Screenshot, Idee, Übersetzen
$("micBtn").onclick=()=>{
 const Rec=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!Rec){alert("Diktieren wird von diesem Browser nicht unterstützt.");return}
 const rec=new Rec();rec.lang=$("ui").value==="hr"?"hr-HR":$("ui").value==="en"?"en-US":"de-AT";
 rec.onresult=e=>{remember();$("com").value+=(($("com").value?" ":"")+e.results[0][0].transcript)};
 rec.start();
};
$("docBtn").onclick=()=>$("docFile").click();
$("docFile").addEventListener("change",async e=>{const f=e.target.files[0];if(f){remember();$("com").value=await f.text()}});
$("shotBtn").onclick=()=>$("shot").click();
$("ideaBtn").onclick=()=>$("autoans").click();
$("translateIconBtn").onclick=()=>$("translateBtn").click();
$("shot").addEventListener("change",async e=>{
 const f=e.target.files[0];if(!f)return;
 if(!localStorage.getItem("schreibassistent-gemini-key")){alert("Bitte zuerst unten deinen Gemini-API-Schlüssel speichern, damit Gemini den Screenshot lesen kann.");return}
 $("results").innerHTML="<p class='hint'>Gemini liest den Screenshot …</p>";
 try{
  const data=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(",")[1]);r.onerror=rej;r.readAsDataURL(f)});
  const out=await gemini([{text:"Lies den gesamten Text aus diesem Screenshot (z. B. Facebook-Beitrag oder Nachricht) genau aus. Gib nur den Text aus, keine Erklärung."},
   {inline_data:{mime_type:f.type||"image/jpeg",data}}]);
  remember();$("com").value=out.trim();
  $("results").innerHTML="<p class='hint'>Text aus Screenshot übernommen. Jetzt „Antworten“ oder „KI antwortet selbst“ drücken.</p>";
 }catch(err){$("results").innerHTML="<p class='hint'>Screenshot konnte nicht gelesen werden: "+err.message+"</p>"}
});
// Admin-Bereich: standardmäßig ausgeblendet, nur nach Passwort sichtbar
async function hashPw(pw){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(pw));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}
function refreshAdmin(){
 const hasPw=!!localStorage.getItem("schreibassistent-pw");
 $("pwSetup").hidden=hasPw;
 $("pwLogin").hidden=!hasPw||!$("adminContent").hidden;
}
$("adminBtn").onclick=()=>{
 const box=$("adminBox");
 if(!box.hidden){box.hidden=true;$("adminContent").hidden=true;return} // erneuter Klick auf 🔑 blendet aus
 box.hidden=false;refreshAdmin();box.scrollIntoView({behavior:"smooth"});
};
$("savePwBtn").onclick=async()=>{
 const p1=$("pw1").value,p2=$("pw2").value;
 if(!p1){alert("Bitte Passwort eingeben.");return}
 if(p1!==p2){alert("Passwörter stimmen nicht überein.");return}
 localStorage.setItem("schreibassistent-pw",await hashPw(p1));
 $("pw1").value="";$("pw2").value="";
 $("adminContent").hidden=false;refreshAdmin();loadKey();
 alert("Passwort gespeichert. Admin-Bereich ist offen.");
};
$("openAdminBtn").onclick=async()=>{
 if(await hashPw($("pw").value)===localStorage.getItem("schreibassistent-pw")){
  $("pw").value="";$("adminContent").hidden=false;refreshAdmin();loadKey();
 }else alert("Falsches Passwort.");
};
function loadKey(){
 const k=localStorage.getItem("schreibassistent-gemini-key")||"";
 $("apiKey").value=k;
 $("keyStatus").textContent=k?"✅ Gemini-API-Schlüssel ist gespeichert (versteckt angezeigt).":"Noch kein Gemini-API-Schlüssel gespeichert.";
}
$("saveKeyBtn").onclick=()=>{
 const k=$("apiKey").value.trim();
 if(!k){alert("Bitte Gemini-API-Schlüssel eingeben (AIza…).");return}
 localStorage.setItem("schreibassistent-gemini-key",k);
 // sicher prüfen, dass er wirklich gespeichert ist; Feld NICHT leeren
 if(localStorage.getItem("schreibassistent-gemini-key")===k){
  $("apiKey").value=k;
  $("keyStatus").textContent="✅ Gemini-API-Schlüssel sicher gespeichert.";
  alert("Gemini-API-Schlüssel gespeichert.");
 }else alert("Speichern fehlgeschlagen. Bitte noch einmal versuchen.");
};
