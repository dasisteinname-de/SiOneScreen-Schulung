# SiOneScreen · Lernwerkstatt

[Schulung öffnen](https://dasisteinname-de.github.io/SiOneScreen-Schulung/) · [Kurzpräsentation als PDF](https://dasisteinname-de.github.io/SiOneScreen-Schulung/docs/SiOneScreen-Schulung.pdf) · [18 Elemente ausprobieren](https://dasisteinname-de.github.io/SiOneScreen-Schulung/#/elemente/bmk) · [Diskussion](https://dasisteinname-de.github.io/SiOneScreen-Schulung/#/diskussion)

Deutschsprachige Übungen für den Service an SINUMERIK Easy Screen. Die Anleitungen beziehen sich auf die Testversion **SiOneScreen 0.1.3**. Alle Browsermodelle verwenden lokale Übungsdaten. Es besteht keine Verbindung zu einer Steuerung.

## Ein Rundgang in fünf Minuten

1. Auf der Startseite den Durchfluss von 42 auf 75 und dann auf 95 l/min ändern. Den Messwert als unbekannt markieren. Was unterscheidet den fehlenden Wert von null?
2. Unter **Elemente ausprobieren** die beiden BMK-Meldungen umschalten. Über das Kursmenü nach „Text-ID“ suchen.
3. Im [Twin Player](https://dasisteinname-de.github.io/SiOneScreen-Schulung/#/twin) eine Anforderung auslösen und die Rückmeldung beobachten. Im [Softkey-Modell](https://dasisteinname-de.github.io/SiOneScreen-Schulung/#/softkeys) den Unterschied zwischen Rückkehr und Dialogende erproben.
4. Zum Abschluss [sechs Navigationsvarianten vergleichen](https://dasisteinname-de.github.io/SiOneScreen-Schulung/diskussion/navigation.html). Jede Variante führt zur gleichen Aufgabe.

Mit **Präsentation** startet der Rundgang. Die Pfeiltasten wechseln das Kapitel, **Esc** beendet den Modus. Die Pfeiltasten eines aktiven Eingabefelds bedienen weiterhin das Feld. Mit **Drucken** lässt sich ein einzelnes Kapitel als PDF sichern.

## Stand und Entwürfe

Die Kapitel 01–09 beschreiben den Editor, die lokale Vorschau und die Grenzen der Übertragung nach Operate. Die Beispiele ersetzen keine Prüfung am Zielsystem. Kapitel 10 enthält interaktive Entwürfe zur Diskussion. Zusätzliche BMK-Anzeigen, Leitungswege und persönliche Farbprofile sind dort als Ideen gekennzeichnet.

| Bereich | Inhalt |
| --- | --- |
| [Linien](diskussion/linien.html) | Schräge und verschiebbare Verbindungen |
| [Doppelanzeige](diskussion/doppelanzeige.html) | Werte an der Karte und am Messpunkt |
| [Stile](diskussion/stile.html) | Farbsätze, Rahmen, Radien und simulierte Profilwahl |
| [Navigation](diskussion/navigation.html) | Sechs Bedienwege für den Vergleich im Team |
| [Archiv](archiv/) | Russische HTML-Originale mit SHA-256-Prüfsummen |

## Nutzung und Pflege

- Die statische Website läuft über GitHub Pages aus dem Stammverzeichnis von `main`. Alle internen Links sind relativ. Die [ConsoleLite-Schulung](https://dasisteinname-de.github.io/Konsole-Lite-Schulung/) bleibt ein eigenes Projekt.
- Für die lokale Nutzung das ZIP vollständig entpacken und `index.html` in einem Browser mit JavaScript öffnen. Falls lokale Dateien gesperrt sind, die veröffentlichte Website oder einen lokalen Webserver verwenden.
- Kapitel, Schritte und Wissensfragen stehen in `content/kurs.js`. Die Kennungen bestehender Kapitel und Elemente für geteilte Links beibehalten. Das Kursmenü und die Verweise auf die Entwürfe stehen in `app.js`.
- Die Modelle stehen in `content/werkstatt.js`, `content/elemente.js` und `content/praxis.js`. Bei einem Versionswechsel die Beispiele im Editor testen, Abbildungen mit Übungsdaten erneuern und den Versionsstand in der Oberfläche aktualisieren.
- Neue Entwürfe erhalten eigene Dateien unter `diskussion/`. Die Originale unter `archiv/` unverändert lassen. Vor einer Veröffentlichung alle Beispiele auf Kundendaten, Pfade und echte Signaladressen prüfen.

### Tests für die Redaktion

Mit Node.js, Playwright und Chromium lässt sich die Schulung ohne Internetzugriff im Browser testen. Bei einer systemweiten Chromium-Installation kann die Umgebungsvariable `CHROMIUM` den Pfad zur ausführbaren Datei enthalten.

```sh
node tools/check.cjs
node tools/check.cjs https://dasisteinname-de.github.io/SiOneScreen-Schulung/
```

Mit `node tools/slides.cjs` lässt sich die PDF-Präsentation aus neuen Aufnahmen der Browsermodelle und den Bildern unter `assets/` erzeugen. Vor der Veröffentlichung alle acht Folien und Links prüfen.

Der Test prüft die Prüfsummen im lokalen Archiv, die Startübung, die Präsentation, die Suche, die Kapitel, alle 18 Elemente in vier Fensterbreiten und die sieben HTML-Seiten für Diskussion und Archiv.
