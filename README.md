# SiOneScreen · Lernwerkstatt

[Schulung öffnen](https://dasisteinname-de.github.io/SiOneScreen-Schulung/) · [Kurzpräsentation als PDF](https://dasisteinname-de.github.io/SiOneScreen-Schulung/docs/SiOneScreen-Schulung.pdf) · [18 Elemente ausprobieren](https://dasisteinname-de.github.io/SiOneScreen-Schulung/#/elemente/bmk) · [Diskussion](https://dasisteinname-de.github.io/SiOneScreen-Schulung/#/diskussion)

Deutschsprachige Übungen für den Service an SINUMERIK Easy Screen. Die Anleitungen beziehen sich auf die Testversion **SiOneScreen 0.1.5**. Alle Browsermodelle verwenden lokale Übungsdaten. Es besteht keine Verbindung zu einer Steuerung.

## Kapitel 12 · Vom COM-Skript zum 3D-Modell

[19 Sekunden im Twin](https://dasisteinname-de.github.io/SiOneScreen-Schulung/#/hgm) · [Werkzeugfahrt](https://dasisteinname-de.github.io/SiOneScreen-Schulung/#/hgm/fahrt) · [Fehler 143 ausprobieren](https://dasisteinname-de.github.io/SiOneScreen-Schulung/#/hgm/diagnose)

Die Chronik zeigt an vier Stationen, wie an einem Tag das Modell des Hintergrundmagazins entstand. Die Videos und Standbilder stammen aus der lokalen Vorschau 0.1.9. Im Browser wechselt die Auswahl zwischen anonymisierten Aufnahmen aus dem Twin. Alle Medien liegen lokal unter `assets/hgm/`. Die Zuordnung auf der Maschine ist separat zu prüfen.

## Ein Rundgang in fünf Minuten

1. Auf der Startseite den Durchfluss von 42 auf 75 und dann auf 95 l/min ändern. Den Messwert als unbekannt markieren. Was unterscheidet den fehlenden Wert von null?
2. Im [Twin Player](https://dasisteinname-de.github.io/SiOneScreen-Schulung/#/twin) die Werkstatt starten, den Regler und die Position ändern und die Simulation mit „Stopp“ beenden.
3. Unter [Signale und Text-IDs](https://dasisteinname-de.github.io/SiOneScreen-Schulung/#/signale) TEMP anlegen, beiden Feldern zuordnen und das erste auf „WR 2 · Eingabe“ stellen. Im Reiter „Datenbausteine“ die Beispiel-CSV für den Interface Editor herunterladen.
4. Unter [Anforderung und Rückmeldung](https://dasisteinname-de.github.io/SiOneScreen-Schulung/#/rueckmeldung) die Arbeitsraumspülung anfordern und von Hand bestätigen.
5. Im [Softkey-Modell](https://dasisteinname-de.github.io/SiOneScreen-Schulung/#/softkeys) die acht Tasten unten und rechts erkunden. Mit VS8 die Kühlmittelunterdrückung umschalten und mit HS3 und HS8 die Seite wechseln.
6. [FLOW und Sinus aufzeichnen](https://dasisteinname-de.github.io/SiOneScreen-Schulung/#/trend), einen Ausfall simulieren und die Messwerte als CSV speichern.
7. Im [Projektbaum](https://dasisteinname-de.github.io/SiOneScreen-Schulung/#/export) die Arbeitskopie der Werkstatt öffnen und den Zielordner wechseln. Den Vergleichspfad prüfen. Dann das HMI-Paket der Kühlmittel-Demo zusammenstellen. Die zusätzliche Ansicht DMU75 zeigt eine mögliche künftige Projektstruktur.
8. Im Modell [Zugriff im Twin](https://dasisteinname-de.github.io/SiOneScreen-Schulung/diskussion/zugriff.html) auf Profil 5 wechseln und die Spindeldetails öffnen. Mit @HIDE und @ENABLE prüfen, wann das Bild verschwindet und wann es gesperrt bleibt.

Mit **Präsentation** startet der Rundgang. Die Pfeiltasten wechseln das Kapitel, **Esc** beendet den Modus. Die Pfeiltasten eines aktiven Eingabefelds bedienen weiterhin das Feld. Mit **Drucken** lässt sich ein einzelnes Kapitel als PDF sichern.

## Stand und Entwürfe

Die Kapitel 01–10 beschreiben den Editor, die lokale Vorschau und die Grenzen der Übertragung nach Operate. Die Beispiele ersetzen keine Prüfung am Zielsystem. Kapitel 11 bewahrt interaktive Modelle aus der Entwurfsphase. Doppelte BMK-Anzeigen, Leitungswege und Projektstile sind im Editor und im Twin vorhanden. Die Anmeldung mit persönlichen Farbprofilen ist ein Zukunftsentwurf.

| Bereich | Inhalt |
| --- | --- |
| [Chronik 01 · Vom Twin zur Maschinenmaske (PDF)](docs/Chronik-Twin-0.1.6.de.pdf) | Aufnahme aus dem Twin 0.1.5, Abgleich mit der COM-Datei und Prüfplan für den Schieberegler. Der Vergleich mit Operate steht aus. |
| [Linien](diskussion/linien.html) | Schräge und verschiebbare Verbindungen |
| [Doppelanzeige](diskussion/doppelanzeige.html) | Werte an der Karte und am Messpunkt |
| [Stile](diskussion/stile.html) | Farbsätze, Rahmen, Radien und simulierte Profilwahl |
| [Zugriff](diskussion/zugriff.html) | Sichtbarkeit und Bedienung über zwei Signale und zwei Mindeststufen im lokalen Twin prüfen |
| [11.5 · Touch-Labor](diskussion/touch-labor.html) | Acht Versuche im Browser. Die Messung bleibt auf dem Gerät. Der Kurzbericht fasst die letzte Kontaktgruppe zusammen. Die ZIP-Datei enthält die Sitzung als JSON, Ereignisse und Kontakte als CSV sowie eine Lesehilfe. |
| [Archiv](https://dasisteinname-de.github.io/SiOneScreen-Schulung/#/diskussion) | Die Modelle starten auf Deutsch. „Original (RU)“ öffnet die historische Fassung. |

## Nutzung und Pflege

- Die statische Website läuft über GitHub Pages aus dem Stammverzeichnis von `main`. Alle internen Links sind relativ. Die [ConsoleLite-Schulung](https://dasisteinname-de.github.io/Konsole-Lite-Schulung/) bleibt ein eigenes Projekt.
- Für die lokale Nutzung das ZIP vollständig entpacken und `index.html` in einem Browser mit JavaScript öffnen. Falls lokale Dateien gesperrt sind, die veröffentlichte Website oder einen lokalen Webserver verwenden.
- Kapitel, Schritte und Wissensfragen stehen in `content/kurs.js`. Die Kennungen bestehender Kapitel und Elemente für geteilte Links beibehalten. Das Kursmenü und die Verweise auf die Entwürfe stehen in `app.js`.
- Die Modelle stehen in `content/werkstatt.js`, `content/elemente.js`, `content/spieler.js`, `content/signale.js`, `content/praxis.js`, `content/trend.js` und `content/ordner.js`. Bei einem Versionswechsel die Beispiele im Editor testen, Abbildungen mit Übungsdaten erneuern und den Versionsstand in der Oberfläche aktualisieren.
- Neue Entwürfe erhalten eigene Dateien unter `diskussion/`. Die Originale unter `archiv/originale/` unverändert lassen. Alte Links unter `archiv/` öffnen die deutsche Fassung. Nur die ausdrückliche Auswahl „Original (RU)“ lädt den unveränderten Entwurf. Beide Ansichten führen über „Zurück zur Diskussion“ direkt zum Kapitel 11. Vor einer Veröffentlichung alle Beispiele auf Kundendaten, Pfade und echte Signaladressen prüfen.

### Tests für die Redaktion

Mit Node.js, Playwright und Chromium lässt sich die Schulung ohne Internetzugriff im Browser testen. Bei einer systemweiten Chromium-Installation kann die Umgebungsvariable `CHROMIUM` den Pfad zur ausführbaren Datei enthalten.

```sh
node tools/check.cjs
node tools/check.cjs https://dasisteinname-de.github.io/SiOneScreen-Schulung/
```

Mit `node tools/slides.cjs` lässt sich die PDF-Präsentation aus neuen Aufnahmen der Browsermodelle und den Bildern unter `assets/` erzeugen. Vor der Veröffentlichung alle elf Folien und Links prüfen.

Der Test prüft die Prüfsummen im lokalen Archiv, die Startübung, die Präsentation, die Suche, den Trend-Export, lokale Variablen, die DB-Auswahl, Speichern und Vergleichen im Projektbaum, die Kapitel, alle 18 Elemente in vier Fensterbreiten und die drei archivierten Modelle in zwei Sprachen und den Zugriff auf das Spindelbild.
