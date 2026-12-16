/* Reihenfolge im Kurs. Stabile Kennungen für Links aus der Bedienhilfe beibehalten. */
'use strict';
window.sioKurs = [
  {id:'start', title:'Übersicht', group:'Start', short:'Übungsmaske bedienen', keys:'Start Werkstatt Spindel Durchfluss'},
  {id:'einstieg',title:'Erste Schritte',group:'Grundlagen', short:'Arbeitsplatz und Werkstatt',keys:'Windows Installation Manager Projekt Öffnen COM F5',
   lead:'Öffnen Sie die mitgelieferte Übungsmaske und prüfen Sie, wie ein einziger Wert fünf Anzeigen verändert.',
   image:['werkstatt','Die Werkstatt in SiOneScreen 0.1.4. Links die Bibliothek, rechts die Eigenschaften von BMK_1.'],
   steps:[
    ['Editor starten','Das Windows-Paket vollständig entpacken und <code>SiOneScreen.cmd</code> im eigenen Ordner starten. Easy-Screen-Dateien mit der Endung <code>.com</code> immer über <b>Öffnen</b> im Editor laden. Windows kann sie bei einem Doppelklick als Programme behandeln.'],
    ['Beispiel wählen','In der Kopfzeile neben <b>Speichern</b> das Menü <b>…</b> öffnen. <b>Werkstatt · BMK, Regler, Trend</b> wählen. Sie sehen vier Bereiche mit Testdaten.'],
    ['Eine Änderung verfolgen','Im Editor <kbd>F5</kbd> drücken und den Regler auf 75 ziehen. Messfeld, Balken, BMK-Karte und Messpunkt folgen. Beobachten Sie die Kurve. Ab 90 wechselt der Balken erneut die Farbe.'],
    ['Zum Entwurf zurückkehren','Mit <kbd>F5</kbd> stoppen. Oben rechts wählen die Flaggen die Sprache des Editors. Das Sprachfeld neben der Auflösung schaltet die Maskentexte um. Mit <kbd>F1</kbd> öffnen Sie die Hilfe.']
   ],
   tip:'Die Übungen verwenden erfundene Signale. F5 gehört zum PC-Editor. Auf dieser Website bedienen Sie die Beispiele mit den sichtbaren Tasten.',
   quiz:['Welche Auswahl öffnet sofort eine Seite mit Regler, BMK und Trend?',['Kühlmittel · Original öffnen','Werkstatt · BMK, Regler, Trend','Zielordner'],1,'Die Werkstatt ist als eigene Übungsmaske im Menü „…“ enthalten.']},
  {id:'editor',title:'Easy Screen Editor',group:'Grundlagen',short:'Eine Maske mit der Maus ändern',keys:'Projekt Seiten Auswahl Gruppe Ausrichten Text Z Eigenschaften DEF Strg Liste Baum Maskenstil Farben Palette Rahmenfarbe Eckenradius Auto RGB',
   lead:'Verfolgen Sie einen Wert vom gezeichneten Feld bis zur Definition im Skript. Verwenden Sie für Ihre erste Änderung eine Kopie.',
   image:['text-id','MEASURE ist ausgewählt. Die Oberfläche steht auf Englisch, die Maske auf Deutsch. Der Kurztext kommt aus $88007.'],
   steps:[
    ['Elemente finden','Im Reiter <b>Projekt</b> über <b>Nach Typ gruppieren</b> zwischen Baum und Liste wechseln. Über + und − die Gruppen auf- oder zuklappen. Im Baum „Ein-/Ausgabe“ öffnen oder nach MEASURE suchen. Die Auswahl führt zum Element auf der Seite.'],
    ['Auswählen','In der Werkstatt auf „Durchfluss“ klicken. Unter Eigenschaften die Bereiche für Kurztext und Feld vergleichen. Über den Link <b>DEF</b> gelangen Sie zur Definition.'],
    ['Verschieben','MEASURE ziehen. Der verankerte Kurztext folgt mit seinem Abstand. Bei der Position <b>Frei</b> lässt sich die Beschriftung unabhängig platzieren. Die Pfeiltasten bewegen die Auswahl um eine Einheit, mit Umschalt um zehn.'],
    ['Überdeckungen auflösen','Rechtsklick auf überlappende Elemente öffnet die Auswahl unter dem Zeiger. In Entwurf und Twin liegt Z = −1 hinter Z = 0 und vor Z = −2. Die Maskenfläche bleibt darunter. Ein undurchsichtiges Element weiter vorne kann das Bild weiterhin verdecken. Die Reihenfolge in Operate gesondert prüfen.'],
    ['Mehrere Felder ausrichten','Mit Strg + Klick weitere Felder markieren. Im Kontextmenü ausrichten oder verteilen. Mit Strg + Z die gemeinsame Änderung zurücknehmen.'],
    ['Maskenstil anpassen','Unter <b>… → Maskenstil …</b> eine Palette wählen. Den Rahmen und den Eckenradius für die Eingabefelder festlegen. Am einzelnen Feld überschreibt ein eigener Wert den Stil. <b>Auto</b> übernimmt die Vorgabe wieder, ein Radius von 0 ergibt eckige Rahmen. Bei einer Palettenfarbe zeigt die Vorschau neben dem Index den RGB-Farbton. Zum Zurücksetzen im Farbmenü „Auto“ wählen. Der Editor speichert den Stil als Kommentar in der Hauptdatei. Prüfen Sie die Darstellung im Editor und im Twin.'],
    ['Skript und Zeichnung abgleichen','Unter <b>Änderungen</b> die bearbeiteten Stellen lesen. Strg + Klick auf DEF wählt das Element, Strg + Enter übernimmt einen Skriptentwurf in die Arbeitskopie. Speichern bleibt ein eigener Schritt.']
   ],
   tip:'Für eine neue Maske Strg + N drücken und ein Element aus der Bibliothek auf die Fläche ziehen. Mit + neben „Seiten“ fügen Sie einen weiteren Dialog hinzu.',
   quiz:['Was passiert beim Wechsel der Flagge DE auf EN oben rechts?',['Der Editor wechselt die Sprache.','Die Textdateien werden übersetzt.','Alle Maskentexte wechseln auf Englisch.'],0,'Die Maskensprache hat einen eigenen Schalter neben der Auflösung.']},
  {id:'twin',title:'Twin Player',group:'Grundlagen',short:'Simulation starten und stoppen',keys:'F5 Entwurf Simulation Stopp Ende HS8 Werkstatt Schieberegler Durchfluss Ablauf Signale',
   lead:'Starten Sie die Werkstatt oben rechts mit „Twin Player“. Ziehen Sie den Regler auf 75, wechseln Sie von „Oben“ auf „Unten“ und kehren Sie mit „■ Stopp“ zum Entwurf zurück.',
   widget:'player',
   steps:[
    ['Vom Entwurf zur Simulation','Im PC-Editor über <b>… → Werkstatt · BMK, Regler, Trend</b> die Übungsmaske öffnen. Oben rechts <b>Twin Player</b> anklicken oder <kbd>F5</kbd> drücken. Jetzt steht dort <b>■ Stopp</b>. Links sehen Sie die Signale, unten den Ablauf.'],
    ['Eine Änderung verfolgen','Im Modell oben startet der Durchfluss bei 42,50 l/min. Der Regler verändert gleichzeitig Messwert, Balken und die beiden Anzeigen von FLOW_01. Die Kurve übernimmt jede Sekunde einen Wert. Wechseln Sie die Position und beobachten Sie die beiden BMK-Anzeigen.'],
    ['Zum Entwurf zurückkehren','Mit <b>■ Stopp</b> oder in dieser Maske mit <b>HS8 · Ende</b> beenden Sie den Test. Der Editor stellt Ihre Auswahl und die zuvor geöffneten Reiter links und unten wieder her. Beim nächsten Start gelten wieder die Startwerte. Im PC-Editor funktioniert dafür auch <kbd>F5</kbd>.']
   ],
   tip:'Das Browsermodell verwendet lokale Testdaten. Hier bedienen Sie die Schaltflächen mit der Maus oder per Touch. F5 lädt im Browser die Seite neu. Die Originalansicht unter dem Modell zeigt den jeweiligen Modus im PC-Editor.',
   link:['#/softkeys','Die acht horizontalen und acht vertikalen Softkeys ausprobieren'],
   quiz:['Woran erkennen Sie im Editor, dass der Twin Player läuft?',['Oben rechts steht „Twin Player“.','Oben rechts steht „Stopp“ und die Ansicht heißt „Simulation“.','Der Entwurf ist gespeichert.'],1,'Die Schaltfläche zeigt die nächste mögliche Aktion. Mit „Stopp“ beenden Sie die laufende Simulation.']},
  {id:'elemente',title:'Elemente ausprobieren',group:'Grundlagen',short:'18 interaktive Beispiele',keys:'Elementbibliothek Grundelemente Typen',lead:'Wählen Sie ein Element. Jede Übung zeigt die Wirkung im Browser, den Bedienweg im Editor und die Grenzen der Vorschau.'},
  {id:'signale',title:'Signale und Text-IDs',group:'Praxis',short:'Lokale Variablen und VAR',keys:'Interface Editor PLC Anbindung Signale VAR WR VAL Adresse Einheit ST UT DE EN lokale Variable TEMP Datenbausteine DB TIA Portal GlobalDB CSV SCL XML',
   lead:'Legen Sie TEMP an. Wählen Sie in beiden Feldern @TEMP und schalten Sie das erste Feld auf „WR 2 · Eingabe“. Bewegen Sie den Regler. Was passiert, wenn Sie die zweite Quelle wechseln?',
   widget:'binding',
   steps:[
    ['Mit dem fertigen Beispiel starten','Unter <b>… → Lokale Signale · Temperatur und Sensor</b> die Maske öffnen. Mit F5 starten und die Temperatur von 21,50 auf 37,20 °C ändern. Prüfen Sie die zweite Anzeige, die BMK-Karte T01 und den Messpunkt am Motor. „Position oben“ schaltet beide Anzeigen von B01 um. Die zwei lokalen Quellen heißen TEMP und TOP.'],
    ['Eine Variable anlegen','Für die eigene Übung mit Strg + N eine neue Maske anlegen. Im Editor unter <b>Signale → Interface Editor … → Neue lokale Variable</b> den Namen <code>TEMP</code> mit Typ <b>R2</b> und Startwert <b>21,5</b> eintragen und <b>Anlegen</b> wählen. R2 zeigt zwei Nachkommastellen. Der Editor fügt die Definition hinter den vorhandenen Feldern ein.'],
    ['Zwei Felder verbinden','Zwei Eingabefelder einsetzen. Jeweils unter <b>Signalquelle · VAR → … → Lokale Variablen</b> TEMP markieren. <b>Auswählen</b> und <b>Übernehmen</b> anklicken. Alternativ ziehen Sie TEMP aus dem Signalbaum auf das Feld. Die Zuordnung gilt innerhalb dieser Maske im Editor und im Twin.'],
    ['Eingabe testen','Das erste Feld auf <b>WR 2 · Eingabe</b>, das zweite auf <b>WR 1 · Lesen</b> stellen. F5 drücken und im ersten Feld den Wert ändern. <b>WR 3 · Lesen mit Fokus</b> erlaubt ebenfalls nur Lesen. Für die Eingabe in ein einzelnes lokales Feld genügt WR 2 ohne VAR.'],
    ['Eine Adresse prüfen','Unter „VAR und Text-ID“ lesen Sie das Beispiel aus der Werkstatt. Die Felder FLOW und MEASURE teilen sich <code>VAR="DEMO_ONLY.Flow"</code>. Das ist eine erfundene Adresse. Ein Doppelklick im Signalbaum ändert nur den simulierten Startwert. Um den gespeicherten Startwert von TEMP zu ändern, im Interface Editor <b>Zur Definition</b> wählen.'],
    ['Datenbausteine übernehmen','Unter „Datenbausteine“ die Beispiel-CSV herunterladen. Im <b>Interface Editor</b> auf <b>DB importieren …</b> klicken. Die CSV auswählen. Auch einfache Bausteinexporte als GlobalDB-XML oder DB-Quelle (.db, .scl) werden unterstützt. Im Baum „Datenbausteine“ die benötigten Signale markieren und <b>Übernehmen</b> wählen. Der Import übernimmt unterstützte Einzelwerte. Er öffnet kein vollständiges TIA-Projekt. Für den Durchfluss unter „Signalquelle“ die Adresse DB_Kuehlung.Flow wählen. Echte Adressen, Zugriffsrechte und Datentypen vor Ort prüfen.'],
    ['Den Maskentext wechseln','In der <b>Werkstatt</b> MEASURE auswählen. Unter <b>Kurztext · ST</b> über <b>$ID …</b> den Eintrag <code>$88007</code> wählen. Die Vorschau DE/EN prüfen. <b>UT</b> bestimmt die Einheit, <b>UT_DX</b> den Abstand, <b>UT_W</b> die Breite.']
   ],
   tip:'Ein lokaler Name wie @TEMP ist keine PLC-Adresse. Eine neue externe Bindung stellt zunächst auf Lesen und entfernt den lokalen Startwert VAL. Bei alten Projekten VAR und VAL zusammen prüfen. Beim Öffnen kann ein Startwert in eine gebundene Variable geschrieben werden.',
   link:['#/elemente/field','Eingabe und lesende Bindung vergleichen'],
   quiz:['Was lässt beide Felder nach einer Eingabe denselben Messwert zeigen?',['Beide haben dieselbe Farbe.','Beide verwenden dieselbe Text-ID.','Sie verwenden dieselbe Wertquelle.'],2,'Die Quelle liefert den Wert. Die Text-ID liefert die übersetzte Beschriftung.']},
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
    ['Rückweg anlegen','Bei einer neuen Seite über <b>+</b> führt <b>HS8 · Zurück</b> zu der Seite, auf der Sie die neue Maske angelegt haben. Mit <b>Seite öffnen</b> können Sie ein anderes festes Ziel einstellen. Für eine freie Taste mit eigenem Ablauf <b>Eigene Logik</b> wählen. Der Link <b>PRESS</b> führt zum Skript.'],
    ['Unterdialog testen','Im Modell „HS5 als Unterdialog üben“ aktivieren. Dann HS5 und HS8 drücken. Der Twin läuft weiter. Im Editor für einen freien Softkey <b>Unterdialog öffnen</b> einstellen. LM im Modus 1 lässt die aufrufende Seite offen. Im Unterdialog <b>Dialog verlassen</b> wählen. EXIT führt dann zum Aufrufer zurück.'],
    ['Fehlende Taste erklären','Oben im Lernmodell „Spülpistole verfügbar“ abwählen. Die Taste ist an eine Bedingung gebunden. Im Editor helfen die wirksame Eigenschaft und der Link zur Skriptstelle.']
   ],
   tip:'In der Demo führen die Platzhalterseiten mit LM direkt zurück. Für die zusätzliche Übungsvariante mit HS5 ist im Testdialog HS8 mit EXIT belegt. Ein EXIT ohne aufrufenden Dialog beendet den Twin.',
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
  {id:'export',title:'Speichern und Export',group:'Praxis',short:'Arbeitskopie und Zielordner',keys:'Kopie Backup Projekt Transfer Zielordner Pfad proj lng ico COM Konfiguration Paket HMI DMU75 JSON Project styles Textdateien ico1280 ico1920 PNG Speichern unter Vergleichen fehlt im Ziel Werkstatt',
   lead:'Wählen Sie im Baum die Datei werkstatt.com. Wo liegt Ihre Arbeitskopie? Wohin schreibt „Speichern“ nach dem Wechsel des Zielordners? Vergleichen Sie die Werkstatt mit dem Kühlmittel-Paket.',
   widget:'files',
   steps:[
    ['Arbeitskopie anlegen','Die mitgelieferte Werkstatt öffnen. Mit <b>… → Kopie speichern …</b> oder <kbd>Strg + Umschalt + S</kbd> eine Kopie anlegen, zum Beispiel <code>Werkstatt/proj/werkstatt.com</code>. Texte liegen in <code>lng</code>, Bilder in <code>ico</code> neben <code>proj</code>. Auch eine COM-Datei direkt im Arbeitsordner ist möglich.'],
    ['Am gleichen Ort speichern','Nach <b>Übernehmen</b> die Änderungen prüfen. <b>Speichern</b> oder <kbd>Strg + S</kbd> sichert die Arbeitskopie am bekannten Ort. Eine geänderte Vorlage braucht beim ersten Speichern einen eigenen Pfad. Bei unveränderter Werkstatt bleibt der Dialog geschlossen. Der Editor prüft auf externe Änderungen und sichert vorhandene Dateien im Benutzerprofil.'],
    ['Den Zielordner vergleichen','Unten <b>Zielordner</b> wählen. Prüfen Sie den Ordner neben <b>Vergleich</b> und klicken Sie auf <b>Vergleichen</b>. Das ändert den Speicherort oben nicht. Bei „Fehlt im Ziel“ den angezeigten Pfad prüfen. Der Vergleich erkennt eine direkte COM-Ablage, <code>proj</code> und die Struktur <code>HMI/proj</code>. Sie müssen die Datei dafür nicht erneut speichern.'],
    ['Ein Paket erstellen','Mit <b>Exportieren</b> ein neues Verzeichnis wählen und die Dateiliste vor der Bestätigung prüfen. Das Paket enthält <code>proj</code> sowie die benötigten Texte und Bilder. Die unbenutzten Übungsbilder der Werkstatt bleiben in der Arbeitskopie. Die unveränderte Kühlmittel-Demo enthält 27 Dateien. Ein erfolgreicher Dateivergleich bestätigt den Inhalt des Ordners. Welche Version das HMI geladen hat, muss vor Ort geprüft werden.']
   ],
   tip:'„DMU75 · Konzept“ zeigt eine mögliche Ablage. Zusätzliche JSON-Dateien unter Project müssen Sie für Ihre Werkstatt nicht anlegen. Die Beispiele enthalten Testdaten und sind ausschließlich für die lokale Übung bestimmt.',
   quiz:['Sie haben unten einen anderen Zielordner eingestellt. Was passiert bei Strg + S nach einer Änderung?',['Die bestehende Arbeitskopie wird gespeichert.','Der Editor schreibt in den Zielordner.','Die Steuerung lädt die Maske.'],0,'Der Zielordner dient zum Vergleichen. Die Arbeitskopie behält ihren Speicherort.']},
  {id:'referenz',title:'Begriffe und Grenzen',group:'Nachschlagen',short:'Was gilt wo?',keys:'Referenz Nachschlagen WR AC Z FS DE EN ST VAL VAR UT VLD unbekannt Pilot Twin Operate Glossar HMI CSV TGL Datenbaustein DB Arbeitskopie Lokale Variable Maskenstil',
   lead:'Praxisbegriffe für die Arbeit im Editor, bei der lokalen Simulation und beim Vergleich mit SINUMERIK Operate.'},
  {id:'diskussion',title:'Diskussion',group:'Diskussion',short:'BMK, Stile und Archiv',keys:'Manager AppPool Konfiguration ID RFID BMK Linien Stile',
   lead:'Vergleichen Sie die ersten Entwürfe mit dem Editor. Linienführung, doppelte Anzeige und Maskenstile können Sie bereits ausprobieren. Persönliche Profile mit RFID bleiben eine Idee für später.'}
];
