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
function remember(){history.push($("received").value);if(history.length>30)history.shift()}
function setKinds(){$("kind").innerHTML=KINDS[$("occ").value].map(x=>`<option>${x}</option>`).join("")}
$("occ").addEventListener("change",setKinds);setKinds();
$("ui").addEventListener("change",()=>{
 const t=I18N[$("ui").value];$("subtitle").textContent=t.subtitle;$("occLabel").textContent=t.occ;
 $("kindLabel").textContent=t.kind;$("receivedTitle").textContent=t.received;$("mineTitle").textContent=t.mine;
 $("toneLabel").textContent=t.tone;$("editTitle").textContent=t.edit;$("langLabel").textContent=t.lang;$("resultTitle").textContent=t.result;
 document.documentElement.lang=$("ui").value;localStorage.setItem("satzhilfe-ui",$("ui").value);
});
const savedUi=localStorage.getItem("satzhilfe-ui");if(savedUi){$("ui").value=savedUi;$("ui").dispatchEvent(new Event("change"))}
$("clearBtn").onclick=()=>{remember();$("received").value="";$("mine").value="";$("edit").value="";$("shotPreview").hidden=true};
$("undoBtn").onclick=()=>{const v=history.pop();if(v!==undefined)$("received").value=v};
$("pasteBtn").onclick=async()=>{try{remember();$("received").value=await navigator.clipboard.readText()}catch{alert("Einfügen bitte lange ins Feld drücken und „Einfügen“ wählen.")}};
$("shot").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;$("shotPreview").src=URL.createObjectURL(f);$("shotPreview").hidden=false});
function clean(s){return s.trim().replace(/\s+/g," ").replace(/\s+([,.!?;:])/g,"$1")}
function sentence(s){s=clean(s);if(!s)return"";s=s[0].toUpperCase()+s.slice(1);if(!/[.!?]$/.test(s))s+=".";return s}
function show(list){
 $("results").innerHTML=list.map((x,i)=>`<div class="variant"><strong>Variante ${i+1}</strong><p></p><button data-copy="${i}">📋 Diese Variante kopieren</button></div>`).join("");
 [...$("results").querySelectorAll("p")].forEach((p,i)=>p.textContent=list[i]);
 [...$("results").querySelectorAll("[data-copy]")].forEach(b=>b.onclick=()=>navigator.clipboard.writeText(list[+b.dataset.copy]));
}
function prompt(task){
 return `Du bist Satzhilfe. Bereich: ${$("occ").value}. Art: ${$("kind").value}. Regel: ${OCC[$("occ").value]}\nTon: ${$("tone").value}.\nNachricht/Beitrag:\n${$("received").value||"-"}\nMeine Meinung/Stichworte:\n${$("mine").value||"-"}\nText:\n${$("edit").value||"-"}\nAufgabe: ${task}\nGib genau 3 Varianten aus, getrennt durch ---. Keine Erklärung.`;
}
async function askAI(task){
 const key=localStorage.getItem("satzhilfe-key");
 if(!key)return null;
 const r=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+key},
 body:JSON.stringify({model:"gpt-4o-mini",messages:[{role:"user",content:prompt(task)}],temperature:.7})});
 if(!r.ok)throw new Error("KI-Anfrage fehlgeschlagen ("+r.status+")");
 const d=await r.json();return d.choices[0].message.content.split(/\n---\n/).map(x=>x.trim()).filter(Boolean).slice(0,3);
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
$("correctBtn").onclick=()=>run("Korrigiere Rechtschreibung und Grammatik, behalte die Bedeutung. 3 Varianten.",()=>[sentence($("edit").value||$("received").value)]);
$("rewriteBtn").onclick=()=>run("Schreibe den Text in 3 besseren Varianten um, gleiche Bedeutung.",()=>{
 const s=sentence($("edit").value||$("received").value);return[s,"Kurz gesagt: "+s,"Ich möchte dir Folgendes sagen: "+s]});
$("translateBtn").onclick=async()=>{
 const task=`Übersetze den Text vollständig nach ${$("lang").value}. 3 Varianten: normal, höflich, kurz.`;
 const key=localStorage.getItem("satzhilfe-key");
 if(key)return run(task,()=>[]);
 await navigator.clipboard.writeText(prompt(task));
 show([`Für die Übersetzung nach ${$("lang").value} wurde der fertige KI-Prompt kopiert. Füge ihn in ChatGPT oder Claude ein. Mit eigenem KI-Schlüssel übersetzt Satzhilfe direkt hier.`]);
};
$("copyAllBtn").onclick=()=>navigator.clipboard.writeText($("results").innerText);
$("saveKeyBtn").onclick=()=>{const k=$("apiKey").value.trim();if(k)localStorage.setItem("satzhilfe-key",k);$("apiKey").value="";alert(k?"KI-Schlüssel auf diesem Gerät gespeichert.":"Kein Schlüssel eingegeben.")};
$("promptBtn").onclick=async()=>{await navigator.clipboard.writeText(prompt("Schreibe 3 passende Antworten."));alert("KI-Prompt kopiert.")};
let installPrompt=null;
addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("installBtn").hidden=false});
$("installBtn").onclick=async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("installBtn").hidden=true};
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(console.error));
