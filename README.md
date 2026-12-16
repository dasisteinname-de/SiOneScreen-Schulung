# SiOneScreen · Lernwerkstatt

[Schulung öffnen](https://dasisteinname-de.github.io/SiOneScreen-Schulung/) · [Kurzpräsentation als PDF](https://dasisteinname-de.github.io/SiOneScreen-Schulung/docs/SiOneScreen-Schulung.pdf) · [18 Elemente ausprobieren](https://dasisteinname-de.github.io/SiOneScreen-Schulung/#/elemente/bmk) · [Diskussion](https://dasisteinname-de.github.io/SiOneScreen-Schulung/#/diskussion)

Deutschsprachige Übungen für den Service an SINUMERIK Easy Screen. Die Anleitungen beziehen sich auf die Testversion **SiOneScreen 0.1.3**. Alle Browsermodelle verwenden lokale Übungsdaten. Es besteht keine Verbindung zu einer Steuerung.

## Ein Rundgang in fünf Minuten

1. Auf der Startseite den Durchfluss von 42 auf 75 und dann auf 95 l/min ändern. Den Messwert als unbekannt markieren. Was unterscheidet den fehlenden Wert von null?
2. Im [Twin Player](https://dasisteinname-de.github.io/SiOneScreen-Schulung/#/twin) die Werkstatt starten, den Regler und die Position ändern und die Simulation mit „Stopp“ beenden.
3. Unter [Anforderung und Rückmeldung](https://dasisteinname-de.github.io/SiOneScreen-Schulung/#/rueckmeldung) die Arbeitsraumspülung anfordern und von Hand bestätigen.
4. Im [Softkey-Modell](https://dasisteinname-de.github.io/SiOneScreen-Schulung/#/softkeys) die acht Tasten unten und rechts erkunden. Mit VS8 die Kühlmittelunterdrückung umschalten und mit HS3 und HS8 die Seite wechseln.
5. [FLOW und Sinus aufzeichnen](https://dasisteinname-de.github.io/SiOneScreen-Schulung/#/trend), einen Ausfall simulieren und die Messwerte als CSV speichern.
6. Im [Projektbaum](https://dasisteinname-de.github.io/SiOneScreen-Schulung/#/export) die Demo untersuchen und das HMI-Paket zusammenstellen. Die zusätzliche Ansicht DMU75 zeigt eine mögliche künftige Projektstruktur.

Mit **Präsentation** startet der Rundgang. Die Pfeiltasten wechseln das Kapitel, **Esc** beendet den Modus. Die Pfeiltasten eines aktiven Eingabefelds bedienen weiterhin das Feld. Mit **Drucken** lässt sich ein einzelnes Kapitel als PDF sichern.

## Stand und Entwürfe

Die Kapitel 01–10 beschreiben den Editor, die lokale Vorschau und die Grenzen der Übertragung nach Operate. Die Beispiele ersetzen keine Prüfung am Zielsystem. Kapitel 11 enthält interaktive Entwürfe zur Diskussion. Zusätzliche BMK-Anzeigen, Leitungswege und persönliche Farbprofile sind dort als Ideen gekennzeichnet.

| Bereich | Inhalt |
| --- | --- |
| [Linien](diskussion/linien.html) | Schräge und verschiebbare Verbindungen |
| [Doppelanzeige](diskussion/doppelanzeige.html) | Werte an der Karte und am Messpunkt |
| [Stile](diskussion/stile.html) | Farbsätze, Rahmen, Radien und simulierte Profilwahl |
| [Archiv](https://dasisteinname-de.github.io/SiOneScreen-Schulung/#/diskussion) | Die Modelle starten auf Deutsch. „Original (RU)“ öffnet die historische Fassung. |

## Nutzung und Pflege

- Die statische Website läuft über GitHub Pages aus dem Stammverzeichnis von `main`. Alle internen Links sind relativ. Die [ConsoleLite-Schulung](https://dasisteinname-de.github.io/Konsole-Lite-Schulung/) bleibt ein eigenes Projekt.
- Für die lokale Nutzung das ZIP vollständig entpacken und `index.html` in einem Browser mit JavaScript öffnen. Falls lokale Dateien gesperrt sind, die veröffentlichte Website oder einen lokalen Webserver verwenden.
- Kapitel, Schritte und Wissensfragen stehen in `content/kurs.js`. Die Kennungen bestehender Kapitel und Elemente für geteilte Links beibehalten. Das Kursmenü und die Verweise auf die Entwürfe stehen in `app.js`.
- Die Modelle stehen in `content/werkstatt.js`, `content/elemente.js`, `content/spieler.js`, `content/praxis.js`, `content/trend.js` und `content/ordner.js`. Bei einem Versionswechsel die Beispiele im Editor testen, Abbildungen mit Übungsdaten erneuern und den Versionsstand in der Oberfläche aktualisieren.
- Neue Entwürfe erhalten eigene Dateien unter `diskussion/`. Die Originale unter `archiv/originale/` unverändert lassen. Alte Links unter `archiv/` öffnen die deutsche Fassung. Nur die ausdrückliche Auswahl „Original (RU)“ lädt den unveränderten Entwurf. Beide Ansichten führen über „Zurück zur Diskussion“ direkt zum Kapitel 11. Vor einer Veröffentlichung alle Beispiele auf Kundendaten, Pfade und echte Signaladressen prüfen.

### Tests für die Redaktion

Mit Node.js, Playwright und Chromium lässt sich die Schulung ohne Internetzugriff im Browser testen. Bei einer systemweiten Chromium-Installation kann die Umgebungsvariable `CHROMIUM` den Pfad zur ausführbaren Datei enthalten.

```sh
node tools/check.cjs
node tools/check.cjs https://dasisteinname-de.github.io/SiOneScreen-Schulung/
```

Mit `node tools/slides.cjs` lässt sich die PDF-Präsentation aus neuen Aufnahmen der Browsermodelle und den Bildern unter `assets/` erzeugen. Vor der Veröffentlichung alle neun Folien und Links prüfen.

Der Test prüft die Prüfsummen im lokalen Archiv, die Startübung, die Präsentation, die Suche, den CSV-Export, den Projektbaum, die Kapitel, alle 18 Elemente in vier Fensterbreiten und die sechs HTML-Seiten für Diskussion und Archiv.
