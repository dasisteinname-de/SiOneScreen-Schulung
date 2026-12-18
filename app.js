'use strict';
(() => {
  const $ = id=>document.getElementById(id);
  const chapters=window.sioKurs, elements=window.SioElements.items;
  const narrow=matchMedia('(max-width: 965px)');
  const main=$('main'), search=$('search');
  let current=0, slide=false, drawer=false;
  let stopModel;
  const icons={
    start:'M3 4h18v14H3z M9 21h6 M12 18v3 M7 12l3-3 3 3 4-5',
    einstieg:'M3 5h7l2 2h9v12H3z M7 11h10M7 15h6',
    editor:'M3 4h18v16H3z M8 4v16 M8 9h13 M12 12h5v4h-5z',
    elemente:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    signale:'M3 5h5v5H3z M16 14h5v5h-5z M8 7h3l3 9h2 M4 17h4M16 6h4',
    softkeys:'M3 4h18v16H3z M3 15h18 M16 4v11 M8 15v5 M13 15v5',
    twin:'M8 5l11 7-11 7z M3 5v14',
    trend:'M3 3v17h18 M6 13l4-5 4 7 6-10',
    export:'M4 13v7h16v-7 M12 3v12 M7 10l5 5 5-5',
    referenz:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
    hgm:'M12 2 3 7v10l9 5 9-5V7z M3 7l9 5 9-5 M12 12v10 M7.5 4.5l9 5',
    diskussion:'M3 4h18v13H10l-6 4v-4H3z M7 9h10M7 13h6',
    zugriff:'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3',
    rueckmeldung:'M2 12h4l3-8 5 16 3-8h5'
  };
  const icon=i=>'<span class="symbol"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[i]+'"/></svg></span>';
  const idNum=i=>('0'+i).slice(-2);
  const fold=s=>s.toLocaleLowerCase('de').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss');
  const modelLinks=[
    ['linien','BMK · Verbindungslinien','Sensoren tauschen, Knicke ziehen und Leitungen um eine Karte führen. Wo bleibt die Zuordnung klar?','Geometrie','trend'],
    ['doppelanzeige','BMK · Doppelte Anzeige','Vier Temperaturen und ein Schaltzustand. Welche Werte helfen direkt am Messpunkt?','Anzeige','signale'],
    ['stile','Stile und persönliche Profile','Fünf Paletten, Rahmen und Eckenradien vergleichen. Der simulierte RFID-Wechsel ist eine spätere Idee.','Gestaltung','elemente'],
    ['zugriff','Sichtbar und bedienbar','Das Spindelbild bleibt gesperrt. Prüfen Sie Ausblenden, Freigabe und die beiden Mindeststufen im Twin.','Zugriff','zugriff'],
    ['touch-labor','Touch-Labor','Wie genau folgt der Schieberegler dem Finger? Acht Versuche zu Berührung, Bewegung und Multitouch im Browser. Die Messdaten bleiben auf Ihrem Gerät.','Versuch','rueckmeldung']
  ];
  function menuResults(){
    const term=fold(search.value.trim());
    const html=[];
    let group='';
    for(const [i,p] of chapters.entries()){
      const match=term===String(i)||term===idNum(i)||fold([p.title,p.short,p.keys,p.lead,...(p.steps||[]).flat()].join(' ')).includes(term);
      const extras=p.id==='elemente'?elements.map((e,j)=>['#/elemente/'+e.id,e.title,e.keywords,i+'.'+(j+1)]):p.id==='diskussion'?modelLinks.map(([id,t,text],j)=>['diskussion/'+id+'.html',t,text,i+'.'+(j+1)]):[];
      const results=term?extras.filter(a=>a[3]===term||fold(a[1]+' '+a[2]).includes(term)):p.id==='diskussion'?extras:[];
      if(!match&&!results.length)continue;
      if(p.group!==group){group=p.group;html.push('<h2>'+group+'</h2>')}
      if(match)html.push('<a href="#/'+p.id+'" '+(current===i?'aria-current="page"':'')+'><span>'+idNum(i)+'</span>'+p.title+'</a>');
      for(const [url,t,,num]of results)html.push('<a href="'+url+'"><span>'+num+'</span>'+t+'</a>');
    }
    $('chapters').innerHTML=html.join('')||'<p>Kein Treffer. Anderen Begriff eingeben.</p>';
  }
  function showMenu(open){
    drawer=open;
    const always=current!==0&&!narrow.matches&&!slide;
    $('sidebar').hidden=!always&&!drawer;
    $('shade').hidden=!drawer;
    $('menu').hidden=always;
    $('close').hidden=always;
    $('menu').setAttribute('aria-expanded',String(drawer));
    document.body.classList.toggle('docked',always);
    document.body.classList.toggle('overlay',drawer);
    $('workspace').inert=drawer;
    if(drawer)search.focus();
  }
  function pager(){
    const link=(i,back)=>'<a href="#/'+chapters[i].id+'">'+(back?'← ':'')+chapters[i].title+(back?'':' →')+'</a>';
    $('pager').innerHTML=(current?link(current-1,true):'<span></span>')+'<span>'+idNum(current)+' / '+idNum(chapters.length-1)+'</span>'+link((current+1)%chapters.length,false);
    $('pager').hidden=current===0&&!slide;
  }
  function home(){
    main.innerHTML=`
      <div class="opening"><div class="workshop">
        <div class="row heading"><h1>Die Maske im Betrieb</h1><span>Interaktive Übung</span></div>
        <div id="lab"></div>
        <div class="under"><div><h2>Ein Signal, fünf Anzeigen</h2><p>Schieben Sie den Regler über 70 und 90. Vergleichen Sie Messpunkt, Karte, Messfeld, Balken und Kurve. Was ändert sich bei „Messwert unbekannt“?</p></div><a href="#/elemente/bmk">BMK ausprobieren →</a></div>
      </div>
      <nav class="chooser" aria-label="Lernweg"><div class="row heading"><h2>Entdecken und üben</h2><span>${chapters.length-1} Kapitel</span></div>
        ${chapters.slice(1).map((c,k)=>`<a href="#/${c.id}"><span class="number">${idNum(k+1)}</span>${icon(c.id)}<span><strong>${c.title}</strong><small>${c.short}</small></span><i>›</i></a>`).join('')}
      </nav></div>`;
    window.sioWerkstatt($('lab'));
  }
  function discussion(){
    return `<div class="studies">${modelLinks.map(([id,title,desc,t,i],k)=>`<a class="study" href="diskussion/${id}.html"><div class="study-top">${icon(i)}<b>${current}.${k+1}　${t}</b></div><h2>${title}</h2><p>${desc}</p><strong>Modell ausprobieren <span>→</span></strong></a>`).join('')}</div>
    <section class="after"><h2>Chronik 01 · Vom Twin zur Maschinenmaske</h2>
      <p>Was zeigt der Twin Player, was steht in der COM-Datei und was ist am Panel noch zu prüfen? <a href="docs/Chronik-Twin-0.1.6.de.pdf" target="_blank" rel="noopener">Vergleich und Prüfplan für 0.1.6 öffnen (PDF)</a>.</p>
      <p>Das Touch-Labor untersucht die Ereignisse des Browsers. Es hat keine Verbindung zu SINUMERIK. Der Kurzbericht und die ZIP-Datei werden nur auf Ihren Wunsch lokal erstellt.</p></section>
    <section class="after"><h2>Weitere Ideen für den Service</h2>
      <p>Für die nächste Besprechung sammeln wir drei Fragen. Was spart im täglichen Einsatz am meisten Zeit?</p>
      <dl><dt>Interface Editor</dt><dd>Im <a href="#/signale">Interface Editor</a> lassen sich lokale Variablen anlegen und exportierte DB-Symbole auswählen. Welche Bausteine und Datentypen fehlen für Ihre tägliche Arbeit?</dd>
      <dt>Konfiguration und Manager</dt><dd>Welche Angaben braucht der Service vor dem Öffnen einer Projektkopie? Denkbar sind Version, Sprachpakete und ein Vergleich der vorhandenen Dateien.</dd>
      <dt>AppPool</dt><dd>Reicht ein geprüftes Austauschpaket zwischen Niederlassungen? Eine gemeinsame Bibliothek wäre eine spätere Option.</dd></dl>
    </section>
    <section class="after"><h2>Archiv der ersten Entwürfe</h2>
    <p>Die ersten drei Modelle haben zusätzlich eine Archivfassung. Über „Original (RU)“ können Sie die erste russische Fassung ansehen. Mit „Deutsch“ kommen Sie zur deutschen Fassung zurück.</p></section>`
  }
  function reference(){
    const defs=[
      ['DEF','Definiert ein Feld. Die Namen FLOW und MEASURE können dieselbe Quelle verwenden.'],
      ['ST · UT · $ID','Kurztext, Einheit und Verweis auf einen Sprachtext. Die Text-ID bleibt beim Sprachwechsel gleich.'],
      ['VAR · VAL','VAR gibt die Adresse an. VAL ist ein Startwert. Bei gebundenen Feldern die Wirkung einer Vorbelegung vorab prüfen.'],
      ['Lokale Variable','@TEMP bezeichnet eine lokale Wertquelle. „Projektweit · Twin“ stellt eine eindeutig benannte Variable auch auf weiteren Projektseiten zur Verfügung. Der Editor speichert ihre Definition mit VAL. Die Zuordnung im Kommentar gilt nur für Editor und Twin. Für Operate die Bindung gesondert projektieren.'],
      ['DB · Datenbaustein','Ein DB gruppiert Variablen in der PLC. Der Interface Editor liest unterstützte Exporte offline ein. Jede übernommene Adresse bekommt eine DEF mit VAR ohne Startwert. Ein Import bestätigt weder die tatsächliche Adresse noch eine Verbindung zur Steuerung.'],
      ['TGL','Ein Auswahlwert steht für genau einen Text, eine Text-ID oder ein Bild. Für eine zusätzliche feste Beschriftung „Mit Kurztext“ aktivieren.'],
      ['WR','0 zeigt den Kurztext. 1 erlaubt Lesen, 2 Eingabe, 3 Lesen mit Fokus. 4 blendet das Feld aus, 5 übernimmt Eingaben sofort. Zugriff und Ablauf können die tatsächlich wirksame Einstellung beeinflussen.'],
      ['Zugriff · Twin','„Ausblenden“ mit Wert 1 verbirgt das Element. „Freigabe“ mit Wert 1 erlaubt die Bedienung, sofern auch Sichtbarkeit, Profil und Feldmodus passen. Ohne Bindung gilt die Signalbedingung als erfüllt. Ein unbekanntes Signal erteilt keine Freigabe. <a href="diskussion/zugriff.html">Beispiel mit Spindelbild öffnen</a>.'],
      ['Profilstufe','Die Stufen 0 bis 5 gelten in der lokalen Simulation. „Sichtbar ab“ und „Bedienbar ab“ prüfen getrennte Mindeststufen. 0 erlaubt alle Profile. Die realen Rechte in SINUMERIK Operate sind gesondert einzurichten und zu prüfen.'],
      ['VLD','Gültigkeit eines Werts. Unbekannt, veraltet und der gültige Zahlenwert 0 sind unterschiedliche Zustände.'],
      ['HMI','Human Machine Interface · die Bedienoberfläche einer Maschine. In der Kühlmittel-Demo enthält das exportierte Paket die Ordner proj, lng und ico.'],
      ['CSV','Textdatei für Messreihen. Beim Trend sind die Spalten durch Semikola getrennt. „unknown“ kennzeichnet einen fehlenden Wert.'],
      ['HS · VS','HS1–HS8 liegen unten, VS1–VS8 rechts. PRESS beschreibt die Reaktion. Eine Taste auf der Arbeitsfläche verwendet ein Ereignis wie clicked.'],
      ['LOAD · CHANGE','LOAD initialisiert die Maske. CHANGE reagiert auf eine Änderung. Auch beim Öffnen, Schließen oder Wiederaufnehmen können vorhandene Skripte Aktionen auslösen.'],
      ['BMK LED','Die Karte und der Messpunkt zeigen denselben Zustand oder Messwert. „Nur Punkt“ blendet die Zusatzanzeige aus. Bei Überdeckung hilft ein anderer Linienverlauf.'],
      ['Maskenstil','Projektfarben und Rahmen gelten in Editor und Twin für die verknüpften Seiten. Ein eigener Feldwert hat Vorrang. „Auto“ übernimmt wieder die Vorgabe. Persönliche RFID-Profile sind ein Entwurf.'],
      ['Arbeitskopie und Zielordner','Der Zielordner bestimmt, wo Strg + S die Arbeitskopie ablegt. Ein separater Vergleich mit einem anderen Ordner ändert diesen Pfad nicht. Exportieren erstellt ein eigenes Paket.'],
      ['Editor und Twin','Z-Reihenfolge, grafische BMK-Erweiterungen und Schieberegler in Operate gesondert prüfen. Beim Regler bleibt dort ein Zahlenfeld mit Grenzen.'],
      ['Vor Ort prüfen','Überdeckungen, tatsächliche Schreibrechte, Bildgrößen und optionale Widgets auf der Zielumgebung prüfen. Der lokale Twin simuliert nur einen Teil von Run MyScreens.']
    ];
    return '<dl class="reference">'+defs.map(([k,t])=>'<dt>'+k+'</dt><dd>'+t+'</dd>').join('')+'</dl><div class="note"><b>Zum Nachschlagen</b><p>SINUMERIK ONE · SINUMERIK Integrate Run MyScreens, Programmierhandbuch 07/2025, A5E50479473A AH. Kapitel 6 bis 9 zu Dialogen, Variablen, Ereignissen und Grafik. Maßgeblich ist die Dokumentation der jeweiligen Anlage.</p></div>';
  }
  function files(node){
    node.innerHTML='<div class="experiment"><h2>Welche Ordner gehören zum Kühlmittel-Paket?</h2><p class="file-intro">Stellen Sie die vierseitige Demo für einen Kollegen zusammen. Der Dateizähler gilt für die unveränderte Demo in 0.1.5.</p><div class="file-options">'+[['proj','5 COM-Dateien',5],['lng','2 Sprachdateien',2],['ico','20 Bilder',20]].map(([k,t,n])=>'<label><input type="checkbox" value="'+n+'" '+(k==='proj'?'checked':'')+'> <b>'+k+'/</b> · '+t+'</label>').join('')+'</div><p role="status"></p></div>';
    function update(){
      const n=[...node.querySelectorAll('input:checked')].reduce((v,e)=>v+Number(e.value),0);
      const missing=['Masken und Skripte','Übersetzungen','Bilder'].filter((_,i)=>!node.querySelectorAll('input')[i].checked);
      node.querySelector('[role=status]').textContent=n+' von 27 Dateien · '+(missing.length?'Noch offen · '+missing.join(', '):'Alle drei Ordner sind vollständig.');
    }
    node.onchange=update;update();
  }
  function showImage(file,caption){
    $('caption').textContent=caption;
    $('large').src='assets/'+file+'.png';
    $('large').alt=caption;
    $('zoom').showModal();
  }
  function article(p,sub){
    const isEls=p.id==='elemente';
    main.innerHTML=`<article><div class="kicker">${idNum(current)}　/　${p.group}</div><h1>${p.title}</h1>
      <p class="lead">${p.lead}</p>
      <div id="interactive"></div>
      ${p.id==='referenz'?reference():p.id==='diskussion'?discussion():''}
      ${p.image?`<figure class="screen"><button aria-label="Aufnahme vergrößern"><img src="assets/${p.image[0]}.png" alt="${p.image[1]}"><span>Vergrößern</span></button><figcaption>${p.image[1]}</figcaption></figure>`:''}
      ${p.link?`<a class="go" href="${p.link[0]}">${p.link[1]} →</a>`:''}
      ${p.steps?`<ol class="steps">${p.steps.map(([name,t])=>'<li><h2>'+name+'</h2><p>'+t+'</p></li>').join('')}</ol>`:''}
      ${p.tip?`<div class="note"><b>Praxishinweis</b><p>${p.tip}</p></div>`:''}
      ${p.quiz?`<div class="quiz"><div class="kicker">Wissenscheck</div><h2>${p.quiz[0]}</h2>${p.quiz[1].map((answer,i)=>'<button data-ans="'+i+'">'+answer+'</button>').join('')}<p role="status"></p></div>`:''}
    </article>`;
    const root=$('interactive');
    if(p.id==='hgm'){
      const view=['fahrt','diagnose'].includes(sub)?sub:'film';
      root.append($('hgm').content.cloneNode(true));
      root.querySelector('[data-view="'+view+'"]').setAttribute('aria-current','page');
      root.querySelector('.hg-stage').append($('hg-'+view).content.cloneNode(true));
      stopModel=()=>root.querySelectorAll('video').forEach(player=>player.pause());
    }
    if(isEls)window.SioElements.render(root,sub);
    if(p.widget==='player')stopModel=window.sioSpieler(root,showImage);
    if(p.widget==='feedback'||p.widget==='softkeys')window.sioPraxis(root,p.widget);
    if(p.widget==='trend')stopModel=window.sioTrend(root);
    if(p.widget==='files'){
      window.sioOrdner(root);
      const exercise=document.createElement('div');
      main.querySelector('.steps').after(exercise);
      files(exercise);
    }
    if(p.widget==='binding')window.sioSignale(root,showImage);
    if(p.image)main.querySelector('.screen button').onclick=()=>showImage(...p.image);
    if(p.quiz){
      const quiz=main.querySelector('.quiz');
      quiz.querySelectorAll('button').forEach(b=>b.onclick=()=>{
        quiz.querySelectorAll('button').forEach(x=>x.removeAttribute('data-result'));
        const ok=Number(b.dataset.ans)===p.quiz[2];
        b.dataset.result=ok?'right':'wrong';
        quiz.querySelector('p').textContent=(ok?'Richtig. ':'Versuchen Sie es erneut. ')+p.quiz[3];
      });
    }
  }
  const courseVersion=document.querySelector('.version').textContent;
  function route(){
    stopModel?.();
    stopModel=undefined;
    if($('zoom').open)$('zoom').close();
    const [,id,sub]=location.hash.split('/');
    current=Math.max(0,chapters.findIndex(c=>c.id===id));
    const p=chapters[current];
    document.querySelector('.version').textContent=id==='hgm'?'Preview 0.1.9':courseVersion;
    const elt=id==='elemente'?elements.find(e=>e.id===sub):null;
    search.value='';menuResults();showMenu(false);pager();
    if(!$('sidebar').hidden)$('chapters').querySelector('[aria-current]')?.scrollIntoView({block:'nearest'});
    document.title=(elt?.title||p.title)+' · SiOneScreen Lernwerkstatt';
    $('crumb').textContent=current? idNum(current)+'　/　'+p.title : 'Easy Screen für den Service';
    document.body.classList.toggle('home',!current);
    if(current)article(p,sub);else home();
    main.focus({preventScroll:true});window.scrollTo(0,0);
  }
  $('menu').onclick=()=>showMenu(true);
  $('close').onclick=$('shade').onclick=()=>{showMenu(false);$('menu').focus()};
  $('sidebar').addEventListener('click',e=>{if(e.target.closest('a')){showMenu(false);search.value='';menuResults();}});
  document.querySelector('.skip').onclick=e=>{e.preventDefault();main.focus()};
  search.oninput=menuResults;
  search.onkeydown=e=>{if(e.key==='Enter')$('chapters').querySelector('a')?.click()};
  $('print').onclick=()=>window.print();
  $('present').onclick=()=>{
    slide=!slide;
    document.body.classList.toggle('show',slide);
    $('present').setAttribute('aria-pressed',String(slide));$('present').title=slide?'Präsentation beenden (Esc)':'Präsentation starten · Folien mit den Pfeiltasten wechseln';
    $('present').querySelector('span').textContent=slide?'Beenden':'Präsentation';
    showMenu(false);pager();main.focus({preventScroll:true});window.scrollTo(0,0);
  };
  window.addEventListener('keydown',e=>{
    if($('zoom').open||e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key==='Escape'){
      if(drawer)$('close').click();else if(slide)$('present').click();
    }
    if(!slide||drawer||e.target.closest('input,textarea,select,video,[contenteditable]'))return;
    if(['ArrowRight','ArrowLeft'].includes(e.key)){
      const n=current+(e.key==='ArrowRight'?1:-1);
      if(chapters[n]){e.preventDefault();location.hash='/'+chapters[n].id}
    }
  });
  narrow.onchange=()=>showMenu(false);
  window.addEventListener('hashchange',route);
  route();
})();
