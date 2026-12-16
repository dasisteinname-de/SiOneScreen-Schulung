/* Reihenfolge im Kurs. Stabile Kennungen für Links aus der Bedienhilfe beibehalten. */
'use strict';
window.sioKurs = [
  {id:'start', title:'Übersicht', group:'Start', short:'Übungsmaske bedienen', keys:'Start Werkstatt Spindel Durchfluss'},
  {id:'einstieg',title:'Erste Schritte',group:'Grundlagen', short:'Arbeitsplatz und Werkstatt',keys:'Windows Installation Manager Projekt Öffnen COM F5',
   lead:'Öffnen Sie die mitgelieferte Übungsmaske und prüfen Sie, wie ein einziger Wert gleich vier Anzeigen verändert.',
   image:['werkstatt','Die Werkstatt in SiOneScreen 0.1.3. Links die Bibliothek, rechts die Eigenschaften von BMK_1.'],
   steps:[
    ['Editor starten','Das Windows-Paket vollständig entpacken und <code>SiOneScreen.cmd</code> im eigenen Ordner starten. Easy-Screen-Dateien mit der Endung <code>.com</code> immer über <b>Öffnen</b> im Editor laden. Windows kann sie bei einem Doppelklick als Programme behandeln.'],
    ['Beispiel wählen','In der Kopfzeile neben <b>Speichern</b> das Menü <b>…</b> öffnen. <b>Werkstatt · BMK, Regler, Trend</b> wählen. Sie sehen vier Bereiche mit Testdaten.'],
    ['Eine Änderung verfolgen','Im Editor <kbd>F5</kbd> drücken und den Regler auf 75 ziehen. Durchfluss, Balken und FLOW_01 folgen. Beobachten Sie die Kurve. Ab 90 wechselt der Balken erneut die Farbe.'],
    ['Zum Entwurf zurückkehren','Mit <kbd>F5</kbd> stoppen. Oben rechts wählen die Flaggen die Sprache des Editors. Das Sprachfeld neben der Auflösung schaltet die Maskentexte um. Mit <kbd>F1</kbd> öffnen Sie die Hilfe.']
   ],
   tip:'Die Übungen verwenden erfundene Signale. F5 gehört zum PC-Editor. Auf dieser Website bedienen Sie die Beispiele mit den sichtbaren Tasten.',
   quiz:['Welche Auswahl öffnet sofort eine Seite mit Regler, BMK und Trend?',['Kühlmittel · Original öffnen','Werkstatt · BMK, Regler, Trend','Zielordner'],1,'Die Werkstatt ist als eigene Übungsmaske im Menü „…“ enthalten.']},
  {id:'editor',title:'Easy Screen Editor',group:'Grundlagen',short:'Eine Maske mit der Maus ändern',keys:'Projekt Seiten Auswahl Gruppe Ausrichten Text Z Eigenschaften DEF Strg',
   lead:'Verfolgen Sie einen Wert vom gezeichneten Feld bis zur Definition im Skript. Verwenden Sie für Ihre erste Änderung eine Kopie.',
   image:['text-id','MEASURE ist ausgewählt. Die Oberfläche steht auf Englisch, die Maske auf Deutsch. Der Kurztext kommt aus $88007.'],
   steps:[
    ['Auswählen','In der Werkstatt auf „Durchfluss“ klicken. Unter Eigenschaften die Bereiche für Kurztext und Feld vergleichen. Über den Link <b>DEF</b> gelangen Sie zur Definition.'],
    ['Verschieben','MEASURE ziehen. Der verankerte Kurztext folgt mit seinem Abstand. Bei der Position <b>Frei</b> lässt sich die Beschriftung unabhängig platzieren. Die Pfeiltasten bewegen die Auswahl um eine Einheit, mit Umschalt um zehn.'],
    ['Überdeckungen auflösen','Rechtsklick auf überlappende Elemente öffnet die Auswahl unter dem Zeiger. Die Ebene Z beeinflusst Entwurf und Twin. Auch eine negative Ebene kann durch eine deckende Grafik verdeckt werden. Das Ergebnis in Operate gesondert prüfen.'],
    ['Mehrere Felder ausrichten','Mit Strg + Klick weitere Felder markieren. Im Kontextmenü ausrichten oder verteilen. Mit Strg + Z die gemeinsame Änderung zurücknehmen.'],
    ['Skript und Zeichnung abgleichen','Unter <b>Änderungen</b> die bearbeiteten Stellen lesen. Strg + Klick auf DEF wählt das Element, Strg + Enter übernimmt einen Skriptentwurf in die Arbeitskopie. Speichern bleibt ein eigener Schritt.']
   ],
   tip:'Für eine neue Maske Strg + N drücken und ein Element aus der Bibliothek auf die Fläche ziehen. Mit + neben „Seiten“ fügen Sie einen weiteren Dialog hinzu.',
   quiz:['Was passiert beim Wechsel der Flagge DE auf EN oben rechts?',['Der Editor wechselt die Sprache.','Die Textdateien werden übersetzt.','Alle Maskentexte wechseln auf Englisch.'],0,'Die Maskensprache hat einen eigenen Schalter neben der Auflösung.']},
  {id:'twin',title:'Twin Player',group:'Grundlagen',short:'Simulation starten und stoppen',keys:'F5 Entwurf Simulation Stopp Ende HS8 Werkstatt Schieberegler Durchfluss Ablauf Signale',
   lead:'Starten Sie die Werkstatt oben rechts mit „Twin Player“. Ziehen Sie den Regler auf 75, wechseln Sie von „Oben“ auf „Unten“ und kehren Sie mit „■ Stopp“ zum Entwurf zurück.',
   widget:'player',
   steps:[
    ['Vom Entwurf zur Simulation','Im PC-Editor über <b>… → Werkstatt · BMK, Regler, Trend</b> die Übungsmaske öffnen. Oben rechts <b>Twin Player</b> anklicken oder <kbd>F5</kbd> drücken. Jetzt steht dort <b>■ Stopp</b>. Links sehen Sie die Signale, unten den Ablauf.'],
    ['Eine Änderung verfolgen','Im Modell oben startet der Durchfluss bei 42,50 l/min. Der Regler verändert gleichzeitig Messwert, Balken und FLOW_01. Die Kurve übernimmt jede Sekunde einen Wert. Wechseln Sie die Position und beobachten Sie die beiden BMK-Anzeigen.'],
    ['Zum Entwurf zurückkehren','Mit <b>■ Stopp</b> oder in dieser Maske mit <b>HS8 · Ende</b> beenden Sie den Test. Beim nächsten Start gelten wieder die Startwerte. Im PC-Editor funktioniert dafür auch <kbd>F5</kbd>.']
   ],
   tip:'Das Browsermodell verwendet lokale Testdaten. Hier bedienen Sie die Schaltflächen mit der Maus oder per Touch. F5 lädt im Browser die Seite neu. Die Originalansicht unter dem Modell zeigt den jeweiligen Modus im PC-Editor.',
   link:['#/softkeys','Die acht horizontalen und acht vertikalen Softkeys ausprobieren'],
   quiz:['Woran erkennen Sie im Editor, dass der Twin Player läuft?',['Oben rechts steht „Twin Player“.','Oben rechts steht „Stopp“ und die Ansicht heißt „Simulation“.','Der Entwurf ist gespeichert.'],1,'Die Schaltfläche zeigt die nächste mögliche Aktion. Mit „Stopp“ beenden Sie die laufende Simulation.']},
  {id:'elemente',title:'Elemente ausprobieren',group:'Grundlagen',short:'18 interaktive Beispiele',keys:'Elementbibliothek Grundelemente Typen',lead:'Wählen Sie ein Element. Jede Übung zeigt die Wirkung im Browser, den Bedienweg im Editor und die Grenzen der Vorschau.'},
  {id:'signale',title:'Signale und Text-IDs',group:'Praxis',short:'VAR, WR und $ID unterscheiden',keys:'Interface Editor PLC Anbindung Signale VAR WR VAL Adresse Einheit ST UT DE EN',
   lead:'Ein Feld hat einen Namen, eine mögliche Signalquelle und eine Beschriftung. Welcher Eintrag bestimmt, was sich beim Sprachwechsel ändert?',
   widget:'binding',
   steps:[
    ['Signal auswählen','In einer Übungskopie ein Eingabefeld einfügen. Bei <b>VAR</b> auf <b>…</b> klicken oder ein vorhandenes Signal auf das Feld ziehen. Den vollständigen Pfad und weitere Nutzer dieser Adresse prüfen.'],
    ['Wertquelle prüfen','FLOW und MEASURE lesen in der Werkstatt beide <code>DEMO_ONLY.Flow</code>. MEASURE ist der Name des Felds. Der Anzeigename im Signalbaum reicht als Adresse nicht aus. Ein Doppelklick im Baum ändert den simulierten Startwert.'],
    ['Schreibverhalten prüfen','Eine neue Bindung setzt das Feld zunächst auf Lesen und entfernt den lokalen Startwert VAL. Achten Sie bei alten Projekten auf Kombinationen von VAR und VAL. Beim Öffnen kann ein Startwert in eine gebundene Variable geschrieben werden.'],
    ['Text zuordnen','Bei <b>Kurztext · ST</b> über <b>$ID …</b> den Eintrag <code>$88007</code> wählen. Vorschau DE/EN prüfen. <b>UT</b> bestimmt die Einheit, <b>UT_DX</b> den Abstand, <b>UT_W</b> die Breite.']
   ],
   tip:'WR regelt das Ein-/Ausgabefeld. Eine alleinstehende Beschriftung ST wird durch WR2 nicht zu einem Eingabefeld.',
   quiz:['Wodurch zeigen zwei verschiedene Felder denselben Messwert?',['Beide haben dieselbe Farbe.','Beide verwenden dieselbe Text-ID.','Ihre VAR verweist auf dieselbe Quelle.'],2,'Die Quelle liefert den Wert. Die Text-ID liefert die übersetzte Beschriftung.']},
  {id:'rueckmeldung',title:'Anforderung und Rückmeldung',group:'Praxis',short:'Spülung anfordern und bestätigen',keys:'Simulation Rückmeldung Signal Ausfall Twin Player Bestätigen Diagnose Arbeitsraumspülung Bedienwunsch Istwert',
   lead:'Läuft die Arbeitsraumspülung schon, sobald Sie auf die Taste drücken? Schalten Sie die automatische Rückmeldung aus. Fordern Sie die Spülung an und beobachten Sie den Istwert vor und nach dem Bestätigen.',
   widget:'feedback',
   steps:[
    ['Rückmeldung untersuchen','In der Kühlmittel-Demo mit F5 starten. <b>Rückmeldung nach 1 s</b> abwählen und den Schalter an der Arbeitsraumspülung betätigen. Der Bedienwunsch erscheint im Ablauf. Der Istwert bleibt zunächst gleich.'],
    ['Ausfall simulieren','<b>Bestätigen</b> ändert die simulierte Rückmeldung. <b>Ausfall</b> kennzeichnet die letzten Werte als veraltet. Ein unbekannter Wert wird als Fragezeichen dargestellt.'],
    ['Neu beginnen','Mit <b>Neustart</b> die Startwerte laden. Ein Wechsel der Maskensprache oder des Auflösungsprofils setzt den Laufzeitzustand ebenfalls zurück.']
   ],
   tip:'Der Twin Player bildet ausgewählte Abläufe lokal nach. Eine reale Rückmeldung vom Antrieb oder eine Freigabe am Zielsystem kann er nicht bestätigen.',
   quiz:['Die Taste wurde betätigt. Was belegt den simulierten Schaltzustand?',['Der Mausklick','Die Rückmeldung','Das eingestellte Profil'],1,'Ein Bedienwunsch kann noch ausstehen. Prüfen Sie die Rückmeldung und ihre Gültigkeit.']},
  {id:'softkeys',title:'Softkeys und Seiten',group:'Praxis',short:'8 Tasten unten, 8 Tasten rechts',keys:'Zurück Dialog verlassen EXIT LM PRESS HS1 HS2 HS3 HS4 HS5 HS6 HS7 HS8 VS1 VS2 VS3 VS4 VS5 VS6 VS7 VS8 Aktion Seite Navigation',
   lead:'Unten liegen HS1 bis HS8 von links nach rechts. Rechts liegen VS1 bis VS8 von oben nach unten. Die Plätze bleiben fest. Welche Aktion eine Taste auslöst, bestimmt die aktuelle Maske.',
   widget:'softkeys',
   steps:[
    ['Die beiden Leisten ausprobieren','Auf der Übersicht mit <b>VS8</b> die Kühlmittelunterdrückung umschalten. Mit <b>HS3</b> die Seite „Spülpistole“ öffnen und zweimal <b>HS8</b> drücken. Beim ersten Mal erscheint die Übersicht. Beim zweiten Mal endet die Simulation.'],
    ['Ziel zuweisen','In <b>… → Kühlmittel · Demo mit 4 Seiten</b> eine freie Taste unten (HS) oder rechts (VS) anklicken. Unter <b>Aktion → Seite öffnen</b> die Zielseite wählen und übernehmen.'],
    ['Beschriftung kontrollieren','Die Option <b>Seitentitel übernehmen</b> führt bei einem Zielwechsel die Beschriftung mit. Ein eigenes Caption-Feld oder eine Text-ID können Sie mit einem PNG-Bild kombinieren.'],
    ['Rückweg anlegen','Auf der Zielseite eine eigene Taste mit <b>Seite öffnen</b> zur Übersicht einrichten. Für eine freie Taste mit eigenem Ablauf <b>Eigene Logik</b> wählen. Der Link <b>PRESS</b> führt zum Skript.'],
    ['Fehlende Taste erklären','Oben im Lernmodell „Spülpistole verfügbar“ abwählen. Die Taste ist an eine Bedingung gebunden. Im Editor helfen die wirksame Eigenschaft und der Link zur Skriptstelle.']
   ],
   tip:'Die Demo arbeitet mit Platzhalterseiten. „Dialog verlassen“ erzeugt EXIT und beendet hier den lokalen Twin. Der Rückweg in Operate hängt vom aufrufenden Dialog ab.',
   quiz:['Was führt in diesem Beispiel von der Historie zur Übersicht?',['Eine explizite Verbindung zur Übersicht','EXIT auf der Übersicht','Ein Wechsel der Sprache'],0,'Die Aktion der gewählten Taste bestimmt das Ziel, unabhängig von ihrer Beschriftung.']},
  {id:'trend',title:'Trend und CSV',group:'Praxis',short:'FLOW und Sinus aufzeichnen',keys:'XY Y1 Y2 Kanal Messwerte Pause Bild halten Speichern Aufnahme Kurve Pilot Schieberegler FLOW Ausfall Sinus Amplitude Diagramm',
   lead:'Verändern Sie mit den beiden Reglern den Durchfluss und die Amplitude des Sinussignals. Jede Sekunde kommt ein Messpunkt hinzu. In der Startansicht läuft bei „FLOW-Ausfall“ die orange Sinuskurve weiter.',
   widget:'trend',
   steps:[
    ['Messpunkte untersuchen','Der Startverlauf enthält 30 Sekunden Übungsdaten. Zwischen Sekunde 9 und 13 fehlen FLOW-Werte. Fahren Sie mit dem Zeiger über die Kurve oder tippen Sie darauf. Mit <b>Neustart</b> laden Sie das Beispiel erneut und verwerfen die aktuelle Aufnahme.'],
    ['Lokalen Trend öffnen','In der Werkstatt <b>Trend</b> in der Werkzeugleiste wählen. FLOW auf Y1 und ein Testsignal auf Y2 legen. Mit X = Zeit vergleichen Sie den Verlauf. Für die XY-Ansicht wählen Sie FLOW als X und das Sinussignal als Y1. Schalten Sie Y2 auf „Aus“. Die Regler unter der Kurve gehören zu dieser Browserübung.'],
    ['Bewegung prüfen','Den Regler verändern. <b>Bild halten</b> friert die Ansicht ein. <b>Pause</b> unterbricht die Aufnahme. Der lokale Puffer fasst bis zu 600 Messpunkte bei nominell einer Sekunde Abstand.'],
    ['Messreihe sichern','Mit <b>CSV speichern…</b> den gesamten Puffer als Datei herunterladen. Eine Lücke bei FLOW erscheint in der Ausgangsbelegung als leeres Feld in Y1 und als <code>unknown</code> in Y1_quality. Ein gültiger Nullwert trägt dagegen <code>ok</code>.']
   ],
   tip:'Das Bibliothekselement „Trend · Pilot“ erzeugt einen experimentellen Graphen. SlEsGraphCustomWidget, Zeitsteuerung und die Freigabe für Run MyHMI /3GL müssen auf der Zielumgebung geprüft werden.',
   link:['#/elemente/trend','Zum Bibliothekselement „Trend · Pilot“'],
   quiz:['Wie beobachten Sie ein Standbild, während neue Werte weiter eintreffen?',['Pause','Bild halten','CSV speichern'],1,'Bild halten wirkt auf die Ansicht. Die Aufnahme kann weiterlaufen.']},
  {id:'export',title:'Speichern und Export',group:'Praxis',short:'Projektbaum und HMI-Paket',keys:'Kopie Backup Projekt Transfer Zielordner Pfad proj lng ico COM Konfiguration Paket HMI DMU75 JSON Project styles Textdateien ico1280 ico1920 PNG',
   lead:'Erkunden Sie im Projektbaum die Ordner proj, lng und ico. Klicken Sie auf eine Datei, um ihre Aufgabe zu sehen. Die zweite Ansicht zeigt den Vorschlag für die Projektablage einer DMU75.',
   widget:'files',
   steps:[
    ['Arbeitsdaten und HMI-Paket unterscheiden','Die Kühlmittel-Demo enthält die Skripte in <code>proj</code>, die Maskentexte in <code>lng</code> und Grafiken in <code>ico</code>. Im DMU75-Konzept liegen diese drei Ordner unter <code>HMI</code>. Der Ordner <code>Project</code> wäre für die Daten des Editors am PC vorgesehen.'],
    ['Arbeitskopie anlegen','Die unveränderte Vorlage aufbewahren. Im Menü <b>… → Kopie speichern …</b> die Ausgangsdatei unter ihrem bisherigen Namen in einem eigenen Ordner <code>proj</code> ablegen. Die erkannten Ressourcen liegen in <code>lng</code> und <code>ico</code> daneben.'],
    ['Änderungen speichern','Eingaben übernehmen und die geänderten Skriptstellen prüfen. <b>Speichern</b> schreibt die bearbeiteten COM-Dateien der Arbeitskopie. Der Editor prüft auf externe Änderungen und sichert vorhandene Dateien im Benutzerprofil.'],
    ['Paket erstellen','Über <b>Exportieren</b> einen neuen Ordner wählen. Dateien und Hinweise vor der Bestätigung prüfen. Die unveränderte Kühlmittel-Demo enthält 27 Dateien. Andere Projekte haben andere Umfänge.'],
    ['Vergleichen','Mit <b>Zielordner → Vergleichen</b> den Inhalt des Zielordners prüfen. Ein erfolgreicher Dateivergleich belegt nur den Dateistand im Ordner. Der geladene HMI-Stand bleibt offen.']
   ],
   tip:'Die Demo enthält Testseiten und leere Konfigurationsblöcke. Sie ist für den lokalen Twin bestimmt. Für ein reales Projekt müssen unter anderem die Konfiguration, externen Dateien und Schreibzugriffe gesondert geprüft werden.',
   quiz:['Was bedeutet „Paket geschrieben und geprüft“?',['Die Steuerung hat es aktiviert.','Alle externen Abhängigkeiten sind freigegeben.','Die geschriebenen Dateien wurden zurückgelesen und verglichen.'],2,'Export, Übertragung und Aktivierung sind verschiedene Vorgänge.']},
  {id:'referenz',title:'Begriffe und Grenzen',group:'Nachschlagen',short:'Was gilt wo?',keys:'Referenz Nachschlagen WR AC Z FS DE EN ST VAL VAR UT VLD unbekannt Pilot Twin Operate Glossar HMI CSV',
   lead:'Praxisbegriffe für die Arbeit im Editor, bei der lokalen Simulation und beim Vergleich mit SINUMERIK Operate.'},
  {id:'diskussion',title:'Diskussion',group:'Diskussion',short:'BMK, Stile und Archiv',keys:'Manager AppPool Konfiguration ID RFID BMK Linien Stile',
   lead:'Hier können Sie Bedienideen mit dem Team vergleichen. Die Modelle sind Entwürfe. Der jeweilige Stand im Editor ist in den Kurskapiteln beschrieben.'}
];
