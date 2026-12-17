/* Lernmodelle der Bibliothek. Nur Beispieldaten, keine Verbindung zum Editor oder zur Anlage. */
(() => {
  'use strict';
  const lessons = [
    // Kennung, Bibliotheksname, Suchwörter, Aufgabe, Bedienweg, Prüfschritt
    ['label','Text','ST Kurztext Text-ID Übersetzung AL FS Schrift Ausrichtung Beschriftung',
      'Wechseln Sie die Maskensprache. Die gleiche Text-ID liefert zwei Beschriftungen.',
      'Text auf die Seite ziehen. Unter „Kurztext oder Text-ID · ST“ die Suche „$ID …“ öffnen. In der Werkstatt $88007 wählen und die Vorschau für DE und EN prüfen.',
      'Die Auswahl neben der Auflösung wechselt die Maskensprache. Die Flaggen oben rechts ändern die Sprache des Editors. Ein fester Text bleibt in beiden Sprachen gleich. Für einen alleinstehenden Kurztext wählen Sie unter „Sichtbarkeit“ zwischen sichtbar und unsichtbar.'],
    ['field','Eingabefeld','EditField VAR VAL WR MIN MAX Adresse ST UT Einheit lesen schreiben Rahmen Rahmenfarbe Eckenradius Auto',
      'Geben Sie einen Wert ein und schalten Sie dann auf Lesen. Vergleichen Sie einen eckigen Rahmen mit der Vorgabe aus dem Maskenstil.',
      'In der Werkstatt bei „Signalquelle“ über „…“ das Signal DEMO_ONLY.Flow wählen. Den Pfad prüfen und die Bindung ohne VAL übernehmen. Einheiten wie l/min unter UT eintragen. Im Menü „… → Maskenstil …“ den Rahmen und den Radius vorgeben.',
      'Bei einer neuen externen Bindung wechselt das Feld auf Lesen und VAL entfällt. Beim Öffnen könnte ein vorhandener Startwert auf die Adresse geschrieben werden. „Auto“ übernimmt die Rahmenvorgaben. Der Eckenradius 0 ergibt rechte Winkel. Den Rahmen in Operate gesondert prüfen.'],
    ['toggle','Auswahlfeld','TGL Wert Zuordnung Schlüssel Auswahl Umschalten Eingabe Text-ID Bild WR',
      'Wechseln Sie die Position und die Art des Eintrags. Beobachten Sie den Schlüssel und die Beschriftung „Position“.',
      'Unter „Auswahlliste · TGL“ auf „Einträge bearbeiten“ klicken. In der Zeile für Wert 1 den Text „Oben“ eingeben oder über „Text-ID …“ die ID $88009 wählen. Bei Wert 2 passt $88010. Für ein Bild die Zeile auswählen und „Bild …“ anklicken. Mit „Übernehmen“ bestätigen.',
      'Pro Zeile wählen Sie Text, eine Text-ID oder ein Bild. „Mit Kurztext“ ergänzt eine feste Beschriftung für das ganze Feld. Für lokale Eingabe genügt WR 2. WR 1 und WR 3 sind nur zum Lesen. Bei WR 3 markiert der Twin den Fokus gestrichelt.'],
    ['button','Taste','Button Aktion clicked Seitennavigation Zielseite Eigene Logik LM',
      'Öffnen Sie die Detailseite mit der Taste und testen Sie den Rückweg.',
      'Eine zweite Seite anlegen. Die Taste auswählen und in ihren Eigenschaften unter „Aktion“ die Option „Seite öffnen“ mit dieser Zielseite wählen. Auf der Zielseite eine Taste für den Rückweg einrichten.',
      'Die Taste in der Maske reagiert auf clicked. Die Randtasten HS und VS verwenden PRESS. „Dialog verlassen“ kehrt bei einem Unterdialog zum Aufrufer zurück. Ohne Aufrufer endet der Twin.'],
    ['checkbox','Kontrollkästchen','Checkbox Haken lokal Einrasten Mehrfachauswahl',
      'Markieren Sie beide Punkte. Heben Sie danach nur die erste Markierung auf.',
      'Zwei Kontrollkästchen einfügen. Text oder Text-ID und die Farben für den aktiven Zustand festlegen. Für eine Kopplung im Twin eine boolesche Variable wählen. Mit F5 jedes Kästchen einzeln anklicken.',
      'Beide Zustände sind unabhängig. Der Haken steht für eine lokale Auswahl. Eine Rückmeldung aus der Maschine müsste gesondert ausgewertet werden.'],
    ['radio','Optionsfeld','Radio Gruppe Auswahl exklusiv',
      'Wechseln Sie zwischen den beiden Ansichten. Beobachten Sie die vorherige Auswahl.',
      'Auf derselben Seite zwei Optionsfelder anlegen. Beiden dieselbe Gruppe und dasselbe lokale Ganzzahlsignal geben. Für jedes Feld einen eigenen Wert wählen. Im Twin die Optionen abwechselnd anklicken.',
      'Die neue Wahl hebt die vorherige in der gleichen Gruppe auf. Eine weitere Gruppe bleibt unabhängig. Für unabhängige Ja/Nein-Angaben eignen sich Kontrollkästchen.'],
    ['slider','Schieberegler · Twin','Slider Regler MIN MAX VAR Twin Durchfluss',
      'Ziehen Sie den Regler auf 70. Vergleichen Sie den Wert am Regler mit dem Messfeld.',
      'Über „…“ die Werkstatt öffnen und F5 drücken. Den Regler oben links ziehen. Regler, Messfeld und Balken verwenden dort dieselbe simulierte Adresse DEMO_ONLY.Flow.',
      'Der Schieberegler gehört zum Editor und zum Twin. In Operate bleibt ein Zahlenfeld mit den eingestellten Grenzen MIN und MAX.'],
    ['bmk','BMK LED','Betriebsmittelkennzeichen Anzeige LED Vergleich Messwert Signal Zielpunkt Verbindungslinie Sensor Faktor Offset Doppelanzeige Diagonal Knick X Senkrechte verschieben Messpunkt',
      'Schalten Sie die Position um. Vergleichen Sie die LED auf der Karte mit dem Messpunkt. Blenden Sie die Anzeige am Messpunkt aus.',
      'Die beiden Karten in der Werkstatt verwenden „LED · Vergleich“ mit der Quelle DEMO_ONLY.Stage. Oben gilt 1 als aktiv, unten 2. Bei einer neuen Zuordnung wählen boolesche Quellen die LED und numerische Quellen den Messwert. Unter „Anzeige“ können Sie die Auswahl ändern.',
      'Bei „Radius · Karte“ und „Radius · Wert“ bedeuten 0 px eckige Rahmen. Für die LED zeigt der Messpunkt die Zustandsfarbe. Ein Fragezeichen kennzeichnet einen unbekannten Zustand. Am Messpunkt zwischen „Zustand / Wert“ und „Nur Punkt“ wechseln. Bei „Messwert“ Faktor, Offset und Dezimalstellen prüfen. Die Punktfarben sind unabhängig von der Linie. Unter „Verlauf“ entweder „Diagonal“ wählen oder bei „Senkrechte verschieben“ den Knick seitlich ziehen. „Knick X → Auto“ zentriert die Senkrechte wieder.'],
    ['progress','Fortschritt','Balken DT DO SC1 SC2 SVAL1 SVAL2 Schwellen MIN MAX Grenzwert RGB Farbverlauf Zonen',
      'Testen Sie die Übergänge von 69 auf 70 und von 89 auf 90. Vergleichen Sie die festen Schwellen mit dem Farbverlauf und simulieren Sie einen fehlenden Messwert.',
      'Die Anzeige „Fortschritt“ auswählen. DT auf „Mit Schwellen“ stellen. Für einen Bereich von 0 bis 100 die Schwellen SVAL1 und SVAL2 auf 70 und 90 setzen. Die Signalfarben SC1 und SC2 prüfen. Unter „Farbmodus und Zonen …“ für den Twin weitere Grenzen per Zahl oder Signal ergänzen. Für „Farbverlauf · RGB“ Anfangs- und Endfarbe festlegen.',
      'DT 1 verwendet höchstens zwei feste ganzzahlige Schwellen zwischen MIN und MAX, SVAL1 vor SVAL2. Zusätzliche Zonen und der Farbverlauf gelten im Editor und im Twin. Der lokale Twin wechselt die Farbe genau beim Erreichen der jeweiligen Schwelle. Ein fehlender Wert erscheint als Fragezeichen.'],
    ['trend','Trend · Pilot','Diagramm Graph vier Kanäle Zielwert Zeitreihe Messpunkte Lücke CSV SlEsGraphCustomWidget',
      'Lassen Sie einen Motorwert aus und ergänzen Sie zwei weitere Punkte. Was sehen Sie bei den übrigen drei Temperaturen?',
      'Vier numerische Felder anlegen. „Trend · Pilot“ einfügen und unter „Kanäle und Achsen …“ jeder Temperatur eine Quelle und eine Farbe zuordnen. Zielwert und Legende im Twin prüfen.',
      'Das Werkzeug „Trend“ im Editor zeichnet lokal auf und bietet CSV. Die zusätzlichen Kanäle und der Zielwert gelten im Twin. Der Maskenpilot benötigt ein geeignetes Siemens-Widget. SlEsGraphCustomWidget, Zeitsteuerung und Freigabe für Run MyHMI /3GL in der Ziel-VM prüfen.'],
    ['list','Listenfeld','Liste DT 4 TGL Auswahl Mehrere Zeilen Wert',
      'Wählen Sie Zeile C. Vergleichen Sie die sichtbare Zeile mit dem gespeicherten Schlüssel.',
      'Ein Listenfeld einfügen. Im Abschnitt „Auswahlliste · TGL“ die Einträge prüfen. DT 4 zeigt mehrere Zeilen. Klicken Sie im Twin mit WR 2 oder WR 5 direkt auf eine Zeile. WR 1 und WR 3 erlauben nur Lesen. Die Höhe so einstellen, dass alle drei Zeilen lesbar sind.',
      'Bei der Vorlage beginnen die Schlüssel mit 0. Der Eintrag C in der dritten Zeile liefert 2. Positionslisten in älteren Projekten über den Skriptlink prüfen.'],
    ['textlist','Textliste','TGL Text-ID Status Anzeige WR lesen Zuordnung',
      'Ändern Sie den simulierten Eingang. Das Anzeigefeld übersetzt den Zahlenwert in einen Status.',
      'Unter „Einträge bearbeiten“ jedem Schlüssel einen Text oder eine Text-ID zuordnen. WR auf Lesen lassen. Über VAR ein passendes Signal wählen und in der Simulation die Startwerte prüfen.',
      'Die Textliste stellt den empfangenen Wert dar. Prüfen Sie die Zuordnung für alle erwarteten Werte. Ein fehlender Schlüssel darf nicht wie ein bestätigter Zustand wirken.'],
    ['imagelist','Bildliste','Bilder TGL Symbol Icon PNG SVG Status',
      'Wechseln Sie den Wert und prüfen Sie, welches Symbol die Bildliste anzeigt.',
      'In der Werkstatt „Einträge bearbeiten“ öffnen. Eine Zeile auswählen und „Bild …“ anklicken. Für 0 das Bild icon_indicator_off.png und für 1 icon_indicator_on.png wählen. Beide Vorschaubilder prüfen.',
      'Fehlen die Dateien? Über „Bild … → Importieren …“ eigene PNG- oder SVG-Dateien in das Projekt laden. Vorher die Auflösung und den Zielordner prüfen. Im Export beide Dateien prüfen. Die Formen im Browser sind Beispielsymbole.'],
    ['table','Tabelle · Grid','Spalten Zeilen WR Lesen Tabellenkopf //G Code Index',
      'Verändern Sie die Anzahl der Zeilen und die Breite der ersten Spalte. Zählt die Kopfzeile mit?',
      '„Tabelle · Grid“ einfügen und in den Eigenschaften „Spalten und Zellen …“ öffnen. Die Breite und Ausrichtung der Spalten Index und Code einstellen. „Zebra“ färbt benachbarte Zeilen abwechselnd ein. Der Link //G führt zur Beschreibung der Tabelle.',
      'Die Zeilenzahl schließt die Kopfzeile ein. Die Vorlage ist zum Lesen bestimmt. Hier stehen Beispielzahlen. Fehlt im Twin ein Messwert zu einer Adresse, erscheint ein Fragezeichen.'],
    ['image','Bild','Grafik ST Größe PNG SVG Ebene Z Bilddatei',
      'Ändern Sie die Breite des Bildbereichs. Wie unterscheiden sich Einpassen und Ausfüllen?',
      'Ein Bild einfügen und unter „Bild · ST“ eine Projektgrafik wählen. Über „Skalierung · Twin“ die Darstellung im Editor und im Twin prüfen. Für ein neues statisches PNG ohne Skriptverweise lässt sich über „Als Bildtaste …“ eine Taste erstellen.',
      '„Einpassen“ erhält das Seitenverhältnis. Bei „Ausfüllen“ kann ein Teil am Rand fehlen. „Strecken“ kann das Motiv verzerren. Größe und SVG-Unterstützung auf der Steuerung prüfen. Für Softkeys PNG verwenden.'],
    ['line','Linie','LINE Richtung Linienart Horizontal Vertikal Steigend Fallend',
      'Drehen Sie die Linie und wählen Sie eine andere Linienart.',
      'Eine Linie ziehen. In den Eigenschaften Richtung, Linienart und Farbe einstellen. Die Position und Größe bestimmen, wo die Linie beginnt und endet.',
      'Eine freie Linie gehört zur Maske. Die Verbindungslinie einer BMK-Karte hat einen eigenen Zielpunkt in den Eigenschaften der Karte.'],
    ['rect','Rechteck','RECT Rahmen Hintergrund Fläche Farbe Breite',
      'Gestalten Sie eine Fläche. Vergleichen Sie Rahmen und Füllung bei zwei Linienarten.',
      'Ein Rechteck einfügen und die Maße einstellen. Unter „Farben“ Rahmen und Hintergrund separat wählen. Für die Kontur unter „Linienart“ eine geschlossene oder gestrichelte Linie auswählen.',
      'Das Rechteck ist eine eigenständige Grafik. Wird ein Feld darübergelegt, sind die Positionen und die Überdeckung in beiden Auflösungen zu prüfen.'],
    ['ellipse','Ellipse','ELLIPSE Kreis Form Höhe Breite Rahmen Hintergrund',
      'Stellen Sie die Breite passend zur Höhe ein. Wann entsteht ein Kreis?',
      'Eine Ellipse einfügen. Für einen Kreis gleiche Werte für Breite und Höhe wählen. Rahmen und Hintergrund separat einstellen.',
      'Die Maße beschreiben das umgebende Rechteck. Prüfen Sie die Proportionen nach einem Wechsel des Auflösungsprofils.']
  ];
  const items = lessons.map(([id,title,keywords])=>({id,title,keywords}));
  const groups = [['Felder',0,7],['Anzeige',7,14],['Grafik',14,18]];
  const nav = items.map(i=>'<a href="#/elemente/'+i.id+'">'+i.title+'</a>');
  const picker = groups.map(([name,from,to])=>'<div class="el-row"><strong>'+name+'</strong><div>'+nav.slice(from,to).join('')+'</div></div>').join('');
  const options = groups.map(([name,from,to])=>'<optgroup label="'+name+'">'+items.slice(from,to).map(i=>'<option value="'+i.id+'">'+i.title+'</option>').join('')+'</optgroup>').join('');
  const select = (name,label,opts)=>'<label>'+label+'<select name="'+name+'">'+opts.map((t,i)=>'<option value="'+i+'">'+t+'</option>').join('')+'</select></label>';
  const range = (name,label,min,max,value,step=1)=>'<label>'+label+'<input type="range" name="'+name+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"></label>';
  const check = (name,label)=>'<label class="el-check"><input type="checkbox" name="'+name+'">'+label+'</label>';
  const choice = (name,labels,type='radio')=>'<div class="el-choices">'+labels.map((t,i)=>'<label><input type="'+type+'" name="'+name+'" value="'+i+'"'+(!i&&type==='radio'?' checked':'')+'>'+t+'</label>').join('')+'</div>';
  const button = (cmd,label)=>'<button type="button" value="'+cmd+'">'+label+'</button>';
  const fmt = n=>Number(n).toFixed(2).replace('.',',');
  const box = (caption,text)=>'<div class="el-panel"><div class="el-tag">'+caption+'</div><div class="el-val">'+text+'</div></div>';
  const figure = (label,svg,h=156)=>'<svg class="el-drawing" viewBox="0 0 360 '+h+'" role="img" aria-label="'+label+'">'+svg+'</svg>';
  const styles=['Durchgezogen','Gestrichelt','Gepunktet','Strichpunkt'];
  const dash=['','9 5','2 5','10 5 2 5'];
  const colors=['#55dac5','#e7f2ff','#ffbf6a'];
  const colorNames=['Türkis','Weiß','Orange'];

  function setup(id) {
    // Änderungen bleiben in diesem Modell. Ein Kapitelwechsel beginnt wieder mit den Startwerten.
    switch(id) {
      case 'label': return {
        controls:choice('language',['DE','EN'])+select('align','Ausrichtung · AL',['Links','Rechts','Mitte'])+check('fixed','Fest eingetragener Text'),
        paint:({language,align,fixed})=>[
          '<div class="el-label" style="text-align:'+['left','right','center'][align]+'">'+(language==='1'&&!fixed?'Flow':'Durchfluss')+'</div>',
          (fixed?'ST = „Durchfluss“':'ST = $88007')+'　·　AL = '+align]
      };
      case 'field': return {
        controls:'<label>Lokaler Wert · l/min<input type="text" name="value" value="12,34" maxlength="8" inputmode="decimal"></label>'+
          check('bound','DEMO_ONLY.Flow lesen')+select('border','Rahmenfarbe',['Auto',...colorNames])+
          select('radius','Eckenradius',['Auto','0 px','5 px','10 px']),
        paint:({value,bound,border,radius},form)=>{
          form.elements.value.disabled=!!bound;
          const n=Number(value.trim().replace(',','.'));
          const valid=/^\d+(?:[,.]\d{1,2})?$/.test(value.trim())&&n<=100;
          const fill=colors[border-1]||'#7994A8', r=[4,0,5,10][radius];
          const text=bound?'37,20 l/min':valid?fmt(n)+' l/min':'Eingabe prüfen';
          return ['<div class="el-tag">'+(bound?'Messwert · WR 1':'Eingabe · WR 2')+'</div>'+
            '<div class="el-input" style="border-color:'+fill+';border-radius:'+r+'px">'+text+'</div>',
            (bound?'VAR = DEMO_ONLY.Flow　·　VAL entfällt':valid?'Lokaler Wert　·　0 bis 100':'0 bis 100 mit maximal zwei Nachkommastellen eingeben.')+
            '　·　Rahmen '+fill+'　·　'+r+' px'];
        }
      };
      case 'toggle': return {
        controls:select('pos','Position',['Oben','Unten'])+select('entry','Eintrag',['Text','Text-ID','Bild'])+check('caption','Mit Kurztext'),
        paint:({pos,entry,caption})=>{
          const up=+pos===0;
          const text=up?'Oben':'Unten';
          const symbol='<svg width="26" height="26" viewBox="0 0 24 24" role="img" aria-label="'+text+'">'+
            '<path d="M4 13L12 5L20 13M12 6V21" transform="rotate('+(up?0:180)+' 12 12)" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>';
          const source=[text,up?'$88009':'$88010',up?'oben.png · Beispiel':'unten.png · Beispiel'][entry];
          return [box(caption?'Position':'',entry==='2'?symbol:text),'TGL　·　Schlüssel '+(+pos+1)+'　·　'+source];
        }
      };
      case 'button': {
        let detail=false;
        return {controls:button('page','Details öffnen'),paint:(_,form,cmd)=>{
          if(cmd==='page')detail=!detail;
          form.querySelector('button').textContent=detail?'Zur Übersicht':'Details öffnen';
          return [box(detail?'Seite 02 · Durchfluss':'Seite 01 · Werkstatt',detail?'12,34 l/min':'Übersicht'),detail?'clicked　→　LM　→　Detailseite':'Die Taste öffnet die Detailseite.'];
        }};
      }
      case 'checkbox': return {
        controls:choice('checks',['Bild geprüft','Text geprüft'],'checkbox'),
        paint:(_,form)=>{
          const list=Array.from(form.querySelectorAll('input'));
          return [box('Lokale Prüfliste',list.filter(e=>e.checked).length+' von 2'),list.map((e,i)=>(i?'Text':'Bild')+' '+(e.checked?'✓':'offen')).join('　·　')];
        }
      };
      case 'radio':return {
        controls:choice('mode',['Kompakt','Details']),
        paint:({mode})=>[box(+mode?'Durchfluss · Messstelle 01':'Durchfluss','12,34 l/min')+(+mode?'<small>Bereich 0 – 100 l/min</small>':''),+mode?'Aktiv　·　Details':'Aktiv　·　Kompakt']
      };
      case 'slider':return {
        controls:range('level','Regler · 0 bis 100',0,100,32),
        paint:({level})=>[box('Messfeld',fmt(level)+' l/min'),'DEMO_ONLY.Flow　·　Regler '+level+' l/min']
      };
      case 'bmk':return {
        controls:choice('stage',['Oben · 1','Unten · 2','Unbekannt'])+select('tip','Messpunkt',['Zustand / Wert','Nur Punkt']),
        paint:({stage,tip})=>{
          const lost=stage==='2';
          const rows=[0,1].map(i=>{
            const active=+stage===i, y=42+72*i, color=lost?'#ffca73':active?'#52e2b9':'#90adbb';
            return '<g transform="translate(0 '+y+')">'+
            '<path d="M92 0H178" stroke="#9ab5c1" stroke-width="2"/>'+
            (tip==='1'?'<circle cx="92" r="4" fill="#acc6d2"/>':
              '<circle cx="92" r="13" fill="'+color+'" stroke="#132b39" stroke-width="2"/>'+
              (lost?'<text x="92" y="6" fill="#081e2b" font-size="17" font-weight="bold" text-anchor="middle">?</text>':
                '<circle cx="92" r="9" stroke="#132b39" stroke-width="2" fill="'+color+'"/>'))+
            '<rect x="178" y="-28" width="172" height="56" rx="4" fill="#193949" stroke="'+color+'"/>'+
            '<text x="192" y="-5" fill="#bdcfd7" font-size="12">F8-130BG'+(i+1)+'</text>'+
            '<text x="192" y="16" fill="white" font-size="16">'+(i?'Unten':'Oben')+'</text>'+
            (lost?'<text x="311" y="8" fill="#ffc36d" font-size="24">?</text>':'<circle cx="317" r="11" stroke="'+color+'" stroke-width="2" fill="'+(active?color:'none')+'"/>')+'</g>';
          }).join('');
          const status=lost?'Position unbekannt':(+stage?'Unten aktiv':'Oben aktiv');
          return [figure(status,'<rect x="51" y="15" width="70" height="126" rx="3" fill="#496276" stroke="#89a2b3"/>'+
          '<path d="M30 14H143V24H30ZM30 132H143V142H30Z" fill="#a5becb"/><rect x="75" y="24" width="20" height="108" fill="#94abb7"/>'+
          '<path d="M84 24V132" stroke="#baced9" stroke-width="4"/>'+
          (lost?'':'<rect x="38" y="'+(+stage?101:29)+'" width="96" height="26" fill="#d0e7eb" stroke="#102838"/><rect x="38" y="'+(+stage?101:29)+'" width="11" height="26" fill="#4dd8b3"/>')+rows),
          'DEMO_ONLY.Stage = '+(lost?'?':+stage+1)+'　·　'+status];
        }
      };
      case 'progress':return {
        controls:range('level','Wert · 0 bis 100',0,100,69)+select('mode','Farbmodus',['Mit Schwellen','Farbverlauf · RGB'])+check('missing','Wert unbekannt'),
        paint:({level,mode,missing},form)=>{
          form.elements.level.disabled=!!missing;
          const idx=level>=90?2:level>=70?1:0;
          const gradient=mode==='1';
          const rgb=[70,155,255].map((start,i)=>Math.round(start+([255,78,78][i]-start)*Number(level)/100));
          const color=gradient?'rgb('+rgb.join(', ')+')':['#5bdaa9','#ffc457','#ff7979'][idx];
          const marks=gradient?[0,50,100]:[0,70,90,100];
          return [missing?box('Messwert','?'):'<div class="el-meter"><b>'+level+' %</b><div><i style="width:'+Number(level)+'%;background:'+color+'"></i></div><div class="el-ticks">'+marks.map(n=>'<span>'+n+'</span>').join('')+'</div></div>',
              missing?'Keine Messung　·　Balken ausgeblendet':gradient?'Farbverlauf · '+color:['Grundfarbe　·　unter 70','SC1　·　ab 70','SC2　·　ab 90'][idx]];
        }
      };
      case 'trend': {
        const points=[22,38,33,45,63,51,44];
        const channels=['Motor','Lager','Gehäuse','Spitze'];
        const ink=['#59e0c2','#ffbc6c','#c099ff','#6fc6ff'];
        let offset=0;
        return {controls:range('level','Motor · nächster Wert in °C',0,100,76)+range('target','Zielwert in °C',0,100,55)+
          button('add','Punkt ergänzen')+button('miss','Motorwert fehlt'),
          paint:({level,target},form,cmd)=>{
            if(cmd==='add'||cmd==='miss')points.push(cmd==='miss'?null:+level);
            if(points.length>14){points.shift();offset++}
            const x=i=>36+i*24,y=n=>132-n*1.14;
            let plot='';
            for(const n of [0,50,100])plot+='<text x="29" y="'+(y(n)+5)+'" text-anchor="end" fill="#dbe4ec" font-size="13">'+n+'</text><path d="M35 '+y(n)+'H350" stroke="#406071"/>';
            plot+='<path d="M35 '+y(target)+'H350" stroke="white" stroke-dasharray="6 4"/>';
            channels.forEach((name,k)=>{
              plot+='<text x="'+(14+k*87)+'" y="155" fill="'+ink[k]+'" font-size="14">'+name+'</text>';
              const series=k===0?points:points.map((_,i)=>10*k+6+4*Math.sin((i+offset)*.74+k));
              series.forEach((v,i)=>{
                if(v===null){plot+='<text x="'+x(i)+'" y="36" text-anchor="middle" fill="#ffd38a" font-size="18">?</text>';return}
                if(i&&series[i-1]!==null)plot+='<line x1="'+x(i-1)+'" y1="'+y(series[i-1])+'" x2="'+x(i)+'" y2="'+y(v)+'" stroke="'+ink[k]+'" stroke-width="2.5"/>';
                plot+='<circle cx="'+x(i)+'" cy="'+y(v)+'" r="'+(k?2:4)+'" fill="'+ink[k]+'"/>';
              });
            });
            return [figure('Temperaturen in °C · Motor '+points.map(x=>x??'Lücke').join(', ')+'. Lager, Gehäuse und Spitze laufen durch.',plot,166),
            'Motor '+(points.at(-1)??'?')+' °C　·　Ziel '+target+' °C (gestrichelt)　·　14 Punkte je Kanal'];
          }};
      }
      case 'list':return {
        controls:'<label>Eintrag<select size="3" name="row"><option selected>A</option><option>B</option><option>C</option></select></label>',
        paint:({row})=>[box('Eintrag '+row,'Schlüssel '+['A','B','C'].indexOf(row)),'DT 4　·　0 = A　·　1 = B　·　2 = C']
      };
      case 'textlist':return {
        controls:choice('v',['Wert 0','Wert 1']),
        paint:({v})=>[box('Rückmeldung · WR 1',+v?'Läuft':'Steht'),'Schlüssel '+v+'　·　0 = Steht　·　1 = Läuft']
      };
      case 'imagelist':return {
        controls:choice('v',['Wert 0','Wert 1']),
        paint:({v})=>[figure(+v?'Haken für 1':'Strich für 0','<circle cx="180" cy="78" r="41" fill="'+(+v?'#54e1b5':'#90abbd')+'"/><path d="'+(+v?'M158 77L174 93L203 64':'M160 78H200')+'" fill="none" stroke="#0f2d3e" stroke-width="8" stroke-linecap="round"/>'),
        'Schlüssel '+v+'　·　'+(+v?'icon_indicator_on.png':'icon_indicator_off.png')+'　·　Symbolbeispiel']
      };
      case 'table':return {
        controls:range('rows','Zeilen mit Kopf',2,6,5)+range('width','Breite Index',60,140,70,5)+check('zebra','Zebra'),
        paint:({rows,width,zebra})=>['<table class="'+(zebra?'el-zebra':'')+'"><thead><tr><th style="width:'+Number(width)+'px">Index</th><th>Code</th></tr></thead><tbody>'+Array.from({length:rows-1},(_,i)=>'<tr><td>'+(i+1)+'</td><td>'+(100+i)+'</td></tr>').join('')+'</tbody></table>',
        (rows-1)+' Datenzeile'+(+rows===2?'':'n')+' + Kopfzeile　·　Indexbreite '+width]
      };
      case 'image':return {
        controls:select('fit','Skalierung · Twin',['Original','Einpassen','Ausfüllen','Strecken'])+range('w','Breite · TXT_W',60,310,160,10),
        paint:({w,fit})=>{
          const mode=['Original','Einpassen','Ausfüllen','Strecken'][fit];
          const size=fit==='1'?Math.min(w,128):Math.max(w,128);
          const sx=fit==='0'?72:fit==='3'?Number(w):size;
          const sy=fit==='0'?72:fit==='3'?128:size;
          const x=fit==='0'?61:25+w/2,y=fit==='0'?50:78;
          return [figure('Tropfensymbol · '+mode,'<defs><clipPath id="el-crop"><rect x="25" y="14" width="'+Number(w)+'" height="128"/></clipPath></defs>'+
          '<rect x="25" y="14" width="'+Number(w)+'" height="128" stroke="#67d9c2" fill="#2c4859" stroke-width="2" stroke-dasharray="6 4"/>'+
          '<g clip-path="url(#el-crop)"><g transform="translate('+x+' '+y+') scale('+(sx/72)+' '+(sy/72)+') translate(-180 -78)"><path d="M180 48C177 60 158 76 158 88A22 22 0 0 0 202 88C202 76 183 60 180 48Z" fill="#6dd3ff"/><path d="M166 90Q168 100 177 102" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g></g>'),
          'TXT_W = '+w+'　·　'+mode];
        }
      };
      case 'line':return {
        controls:select('dir','Richtung',['Horizontal','Vertikal','Steigend','Fallend'])+select('pattern','Linienart',styles)+select('color','Linie',colorNames),
        paint:({dir,pattern,color})=>[figure('Linie '+styles[pattern],'<path d="'+['M42 78H318','M180 12V144','M42 133L318 23','M42 23L318 133'][dir]+'" fill="none" stroke="'+colors[color]+'" stroke-width="3" stroke-dasharray="'+dash[pattern]+'"/>'),
          'LINE　·　'+styles[pattern]+'　·　'+colorNames[color]]
      };
      case 'rect':
      case 'ellipse': {
        const circle=id==='ellipse';
        return {controls:(circle?range('width','Breite · W',60,240,190,10):select('pattern','Linienart',styles))+
            select('border','Rahmen',colorNames)+select('fill','Hintergrund',['Petrol','Stahlblau','Violett']),
          paint:({width,pattern,border,fill})=>{
            const attr=' fill="'+['#19585c','#355371','#654682'][fill]+'" stroke="'+colors[border]+'" stroke-width="3" stroke-dasharray="'+dash[pattern||0]+'"/>';
            return [figure(circle?'Ellipse':'Rechteck',(circle?'<ellipse cx="180" cy="78" rx="'+(width/2)+'" ry="55"':'<rect x="63" y="23" width="234" height="110"')+attr),
            circle?'W = '+width+'　·　H = 110　·　'+(+width===110?'Kreis':'Ellipse'):'RECT　·　'+styles[pattern]+'　·　Rahmen '+colorNames[border]];
          }};
      }
    }
  }

  function render(root, id) {
    const [key,title,,task,how,verify]=lessons.find(e=>e[0]===id)||lessons.find(e=>e[0]==='bmk');
    root.innerHTML='<div class="elab"><div class="el-menu">'+picker+'</div>'+
      '<label class="el-mobile">Element der Bibliothek<select>'+options+'</select></label>'+
      '<section class="el-demo"><div class="el-top"><h2>'+title+'</h2><button type="button" class="el-reset">Zurücksetzen</button></div>'+
      '<p class="el-task">'+task+'</p><div class="el-live"><div class="el-canvas"></div><form><div class="el-tag">Lernmodell · Offline</div><div class="el-controls"></div></form></div>'+
      '<div class="el-status" role="status"></div></section>'+
      '<div class="el-notes"><div><h3>Im Editor</h3><p>'+how+'</p></div><div><h3>Darauf achten</h3><p>'+verify+'</p></div></div></div>';
    const ref=s=>root.querySelector('.elab '+s);
    const links={
      bmk:[['diskussion/linien.html','Linienführung üben'],['diskussion/doppelanzeige.html','Messwerte an der Spindel']],
      field:[['#/signale','Zwei Felder verbinden'],['diskussion/stile.html','Maskenstile im Entwurf vergleichen']],
      image:[['diskussion/zugriff.html','Zugriff auf ein Spindelbild prüfen']],
      toggle:[['#/elemente/imagelist','Bildliste ausprobieren']]
    };
    for(const [href,label] of links[key]||[]){
      const link=document.createElement('a');
      link.className='go';
      link.href=href;
      link.textContent=label+' →';
      root.appendChild(link);
    }
    ref('[href="#/elemente/'+key+'"]').setAttribute('aria-current','page');
    const selectElement=ref('.el-mobile select');
    selectElement.value=key;
    selectElement.onchange=()=>{location.hash='/elemente/'+selectElement.value};
    const form=ref('form'),scene=ref('.el-canvas'),status=ref('.el-status');
    form.onsubmit=e=>e.preventDefault();
    let demo;
    function draw(cmd) {
      const [graphic,text]=demo.paint(Object.fromEntries(new FormData(form)),form,cmd);
      scene.innerHTML=graphic;
      status.textContent=text;
    }
    function reset(){
      demo=setup(key);
      ref('.el-controls').innerHTML=demo.controls;
      draw();
    }
    form.oninput=()=>draw();
    form.onclick=e=>{if(e.target.tagName==='BUTTON')draw(e.target.value)};
    ref('.el-reset').onclick=reset;
    reset();
  }
  window.SioElements={items,render};
})();
