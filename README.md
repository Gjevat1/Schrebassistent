# Schreibassistent (v004)

App zum Schreiben, Korrigieren, Umschreiben und Übersetzen von Sätzen.

## Änderungen in v004
- **API-Key-Prüfung:** Erkennt ungültige Keys (die nicht mit `sk-` beginnen) sofort und zeigt eine klare Meldung.
- **Handy-Breite fixiert:** Kein seitliches Überlaufen / Zoom-Ausreißer mehr (`overflow-x: clip`, `minmax(0, 1fr)`).
- **Admin-Passwort:** Der Bereich **KI-Schlüssel (Admin)** ist per SHA-256-Passwort geschützt und kann über **Sperren** wieder verriegelt werden.
