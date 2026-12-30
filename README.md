# Meine neue App

Startversion einer installierbaren Web-App (PWA) mit allen Dateien:

1. `index.html`
2. `style.css`
3. `app.js`
4. `sw.js`
5. `manifest.json`
6. `logo.svg`
7. `worker.js`
8. `README.md`
9. `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` (App-Icons)

## Auf GitHub hochladen

Alle Dateien in das Hauptverzeichnis (Root) eines GitHub-Repositorys hochladen, nicht in einen Unterordner. Danach GitHub Pages aktivieren und die Seite über die HTTPS-Adresse öffnen.

## Eingebaute Handy-Verbesserungen

- `100dvh` und Safe Area gegen Tastatur, Kamera und Notch
- Buttons und Eingaben mindestens 48 px hoch
- Kein Doppeltipp-Zoom und kein Gummiband-Effekt
- Eigener Select-Pfeil
- Layout für 360 px Breite
- Service Worker: Netzwerk zuerst, Cache als Offline-Fallback, nur eigene Origin
- Installations-Button, wenn der Browser die Installation anbietet

## Wichtig für die Installation

Chrome auf Android zeigt den Installieren-Button nur mit PNG-Icons in 192×192 und 512×512 – ein SVG allein reicht dafür nicht, die App würde sonst nur als Verknüpfung statt als echte App installiert. Deshalb sind die PNG-Icons dabei und im Manifest eingetragen. Alle Dateien zusammen hochladen.
