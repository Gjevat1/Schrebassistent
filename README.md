# Schreibassistent (v006 – Gemini)

App zum Schreiben, Korrigieren, Umschreiben und Übersetzen von Sätzen.

## Änderungen in v006
- **Gemini-API statt OpenAI:** Nutzt jetzt direkt `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent` inkl. Screenshot-Vision (`inline_data`).
- **Speicher-Schlüssel:** Speichert den Key unter `schreibassistent-gemini-key` (und liest zur Sicherheit noch einen alten `schreibassistent-key` aus).
- **Service Worker:** Aktualisiert auf `schreibassistent-v006`.
