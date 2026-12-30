# Schreibassistent

Neue App zum Schreiben, Korrigieren, Umschreiben und Übersetzen von Sätzen.

## Funktionen
- Große Combobox: Privat / Beruflich / Soziale Medien
- Privat ohne Tabu, beruflich E-Mail/Regiebericht/Tätigkeit, sozial Facebook/TikTok/E-Mail
- Screenshot-Beispiel einfügen
- „KI antwortet selbst“ mit 3 Varianten
- Meine Meinung als Stichworte → 3 Varianten
- Korrigieren und Umschreiben
- Übersetzen in viele Sprachen
- App-Sprache Deutsch/Kroatisch/Englisch
- Leeren, Kopieren, Einfügen, Rückgängig
- Samsung-Handy optimiert: 48-px-Buttons, 100dvh, Safe Area, kein Zoom

Ohne KI-Schlüssel arbeitet Schreibassistent lokal und kopiert auf Wunsch einen fertigen KI-Prompt. Mit eigenem Gemini-API-Schlüssel (AIza…) in den Einstellungen antwortet die KI direkt in der App. Der Schlüssel wird nur im Browser dieses Geräts gespeichert und nie in GitHub hochgeladen.

## GitHub
Alle Dateien direkt ins Hauptverzeichnis des Repositorys hochladen, nicht in einen Unterordner. Danach GitHub Pages aktivieren.

## Version 2
- Gemini-API-Schlüssel (AIza…)
- Bereich und Art nebeneinander, Combobox funktioniert und wird an Gemini übergeben
- Textboxen volle Breite, Tool-Buttons nur Icons 48×48
- 📷 Screenshot: Gemini liest Facebook-Text aus
- API-Bereich mit Passwort ein-/ausblenden
- 📲 Installieren mit 1 Klick im Header

## Version 3
- Name überall: Schreibassistent
- Admin-Box standardmäßig ausgeblendet, nur nach Passwort sichtbar (🔑 oben)
- Erstes Mal: Passwort + Wiederholung; danach nur ein Passwortfeld
- Eigener 💾 Speichern-Button schreibt den Gemini-Key sicher in localStorage, Feld wird nicht geleert
