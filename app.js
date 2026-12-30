const $ = id => document.getElementById(id);
const items = JSON.parse(localStorage.getItem("neue-app-items") || "[]");

function renderItems() {
  $("itemList").replaceChildren(...items.map(item => {
    const li = document.createElement("li");
    li.textContent = item;
    return li;
  }));
}
renderItems();

$("saveBtn").addEventListener("click", () => {
  const text = $("nameInput").value.trim();
  if (!text) { $("result").textContent = "Bitte zuerst etwas eingeben."; return; }
  const entry = `${text} (${$("categorySelect").value})`;
  items.push(entry);
  localStorage.setItem("neue-app-items", JSON.stringify(items));
  $("nameInput").value = "";
  $("result").textContent = "Gespeichert: " + entry;
  renderItems();
});

let installPrompt = null;
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPrompt = event;
  $("installBtn").hidden = false;
});
$("installBtn").addEventListener("click", async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  $("installBtn").hidden = true;
});

$("workerBtn").addEventListener("click", () => {
  $("workerResult").textContent = "Worker rechnet …";
  const worker = new Worker("worker.js");
  worker.onmessage = event => {
    $("workerResult").textContent = "Ergebnis: " + event.data;
    worker.terminate();
  };
  worker.onerror = () => { $("workerResult").textContent = "Worker konnte nicht starten."; };
  worker.postMessage({ limit: 1000000 });
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(console.error));
}
