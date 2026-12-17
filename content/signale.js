/* Beispiel mit zwei unabhängigen Feldern. Eine Zuordnung ändert nur die Quelle
   des betreffenden Felds. Der Startwert bleibt beim Verstellen erhalten. */
'use strict';
window.sioSignale = (root, showImage) => {
  const sources = ['Eingabefeld','Anzeige'].map((title,i) =>
    '<label>'+title+' · Quelle<select data-sg="source'+i+'"><option>Eigener Wert</option><option disabled>@TEMP</option></select></label>');
  // Aus diesen festen Beispieldaten entstehen sowohl die Übungsdatei als auch die Auswahl.
  const signals = [
    ['DB_Kuehlung','Flow','Real','R2'],
    ['DB_Kuehlung','Ready','Bool','B'],
    ['DB_Spindel','Temperature','Real','R2']
  ];
  root.innerHTML = `
    <section class="sg" aria-label="Signalquelle ausprobieren">
      <div class="sg-top" role="group" aria-label="Übung auswählen">
        <button type="button" data-sg="local" aria-pressed="true">Lokale Variable</button>
        <button type="button" data-sg="address" aria-pressed="false">VAR und Text-ID</button>
        <button type="button" data-sg="db" aria-pressed="false">Datenbausteine</button>
      </div>
      <div class="sg-local">
        <div class="sg-layout">
          <div class="sg-settings">
            <h2>Interface Editor</h2>
            <form>
              <div><b>TEMP</b><span>R2 · Temperatur in °C</span></div>
              <label>Startwert<input data-sg="initial" inputmode="decimal" value="21,5" maxlength="6" required></label>
              <button data-sg="create">Anlegen</button>
            </form>
            <div class="sg-sources">${sources[0]}${sources[1]}</div>
          </div>
          <div class="sg-view">
            <div class="sg-title"><h2>Twin Player</h2><span>Übung · Offline</span></div>
            <div class="sg-readings">
              <div>Eingabefeld<output data-sg="value0"></output></div>
              <div>Anzeige · WR 1<output data-sg="value1"></output></div>
            </div>
            <label>Eingabemodus des ersten Felds
              <select data-sg="wr"><option value="1" selected>WR 1 · Lesen</option>
                <option value="2">WR 2 · Eingabe</option>
                <option value="3">WR 3 · Lesen mit Fokus</option>
              </select>
            </label>
            <label>Temperatur · 0 bis 100 °C<input data-sg="temperature" type="range" min="0" max="100" step="0.01"></label>
          </div>
        </div>
        <div class="sg-foot"><span data-sg="hint" role="status"></span><button type="button" data-sg="example">Maske im Editor ansehen</button><button type="button" data-sg="reset">Zurücksetzen</button></div>
        <details class="sg-script">
          <summary>Wo steht die lokale Variable im Skript?</summary>
          <code data-sg="script"></code>
          <p>WR 4 blendet die Definition auf der Maske aus. SCOPE=PROJECT kennzeichnet die projektweite Variable. Der Kommentar am Feld verknüpft es mit TEMP im Editor und im Twin. Der Regler verändert den simulierten Wert. VAL bleibt der Startwert.</p>
        </details>
      </div>
      <div class="sg-address" hidden>
        <div class="sg-title"><h2>MEASURE · WR 1</h2><label>Maskensprache <select data-sg="language"><option>DE</option><option>EN</option></select></label></div>
        <div class="binding"><span data-sg="caption"></span><output data-sg="flowValue"></output> l/min</div>
        <label>DEMO_ONLY.Flow<input data-sg="flow" type="range" min="0" max="100" step="0.5" value="42"></label>
        <code>ST=$88007　 VAR="DEMO_ONLY.Flow"　 UT="l/min"</code>
        <p>FLOW und MEASURE lesen denselben Übungswert. Wechseln Sie die Sprache. Die Kennung $88007 bleibt gleich.</p>
      </div>
      <div class="sg-db" hidden>
        <div class="sg-layout">
          <div class="sg-settings">
            <h2>Datenbausteine</h2>
            <div class="sg-blocks"></div>
            <button type="button" data-sg="commit">Übernehmen</button>
          </div>
          <div class="sg-view">
            <div class="sg-title"><h2>Maskenskript</h2><span>Übung · Offline</span></div>
            <code role="status" data-sg="preview"></code>
            <p>Der Import legt Quellen ohne Startwert an. Prüfen Sie vor einer Verwendung an der Anlage jede Adresse und den Typ in der freigegebenen Dokumentation.</p>
          </div>
        </div>
        <div class="sg-foot"><span>Fiktive Signale für den Import im Editor. Kein Zugriff auf die PLC.</span><a download="SiOneScreen-Beispiel.csv" data-sg="csv">Beispiel-CSV herunterladen</a></div>
      </div>
    </section>`;
  const sg = id => root.querySelector('[data-sg="'+id+'"]');
  sg('example').onclick = () => showImage('lokal','Lokale Signale im Twin Player · Der Temperaturwert steht im Eingabefeld, auf der BMK-Karte T01 und direkt an der Spindel.');
  const controls = [sg('source0'),sg('source1')];
  let values;
  const source = i => controls[i].selectedIndex ? 'TEMP' : i;

  function draw() {
    const created = 'TEMP' in values;
    const writable = sg('wr').value === '2';
    sg('temperature').disabled = !writable;
    sg('temperature').value = values[source(0)];
    controls.forEach((select, i) => {
      select.options[1].disabled = !created;
      sg('value'+i).value = values[source(i)].toFixed(2).replace('.',',') + ' °C';
    });
    const variable = created ? ['DEF TEMP = {TYP="R2", WR=4, VAL='+sg('initial').value.trim().replace(',','.')+'} ; @sio(LOCALDEF=1,SCOPE=PROJECT)'] : ['Legen Sie zuerst TEMP an.'];
    for (const [i,label] of ['Eingabefeld','Anzeige'].entries()) {
      if (source(i)==='TEMP') variable.push(label+'  →  ; @sio(LOCAL=TEMP)');
    }
    sg('script').textContent=variable.join('\n');
    sg('initial').disabled = sg('create').disabled = created;
    sg('create').textContent = created ? 'Angelegt' : 'Anlegen';
    sg('hint').textContent = !created ? 'Legen Sie TEMP mit einem Startwert von 0 bis 100 °C an. Noch hat jedes Feld einen eigenen Wert.'
      : source(0)!=='TEMP' ? 'Wählen Sie für das Eingabefeld die Quelle @TEMP.'
      : source(1)!=='TEMP' ? 'Ordnen Sie auch der Anzeige @TEMP zu, damit beide denselben Wert zeigen.'
      : writable ? 'Bewegen Sie den Regler und beobachten Sie beide Felder. Stellen Sie danach auf „Lesen“.'
      : 'Beide lesen TEMP. Nur WR 2 erlaubt eine Eingabe. WR 3 erlaubt Fokus und Lesen.';
  }
  function reset() {
    values = {0:10,1:0};
    controls.forEach(item => item.selectedIndex=0);
    sg('initial').value='21,5';
    sg('wr').value='1';
    draw();
  }
  sg('reset').onclick = reset;
  root.querySelector('.sg form').onsubmit = event => {
    event.preventDefault();
    const text = sg('initial').value.trim().replace(',','.');
    if (!/^\d{1,3}(?:\.\d{1,2})?$/.test(text) || Number(text)>100) {
      sg('hint').textContent = 'Geben Sie einen Wert zwischen 0 und 100 mit höchstens zwei Nachkommastellen ein.';
      sg('initial').focus();
      return;
    }
    values.TEMP = Number(text);
    draw();
    controls[0].focus({preventScroll:true});
  };
  controls.forEach(control => control.onchange = draw);
  sg('wr').onchange = draw;
  sg('temperature').oninput = () => {
    values[source(0)] = Number(sg('temperature').value);
    draw();
  };
  const tabs = ['local','address','db'];
  for (const id of tabs) sg(id).onclick = () => {
    for (const name of tabs) {
      sg(name).setAttribute('aria-pressed',String(name===id));
      root.querySelector('.sg-'+name).hidden = name!==id;
    }
  };
  function flow() {
    const de = sg('language').value==='DE';
    sg('caption').textContent=de?'Durchfluss':'Flow';
    sg('flowValue').value=Number(sg('flow').value).toFixed(2).replace('.',de?',':'.');
  }
  sg('language').onchange=sg('flow').oninput=flow;
  const csv = ['Name;Type;Address'];
  const blocks = root.querySelector('.sg-blocks');
  for (const db of new Set(signals.map(row=>row[0]))) {
    const group = document.createElement('fieldset');
    group.innerHTML = '<legend>'+db+'</legend>';
    signals.forEach(([block,field,type],index)=>{
      if(block!==db)return;
      const name=(db+'_'+field).toUpperCase();
      csv.push([name,type,db+'.'+field].join(';'));
      group.insertAdjacentHTML('beforeend','<label><input type="checkbox" value="'+index+'">'+field+' · '+type+'</label>');
    });
    blocks.appendChild(group);
  }
  sg('csv').href='data:text/csv;charset=utf-8,'+encodeURIComponent(csv.join('\r\n')+'\r\n');
  const selected = () => [...blocks.querySelectorAll('input:checked')];
  blocks.onchange = () => {
    sg('commit').disabled = selected().length===0;
    sg('preview').textContent=sg('commit').disabled ? 'Markieren Sie Flow und wählen Sie „Übernehmen“.' : 'Ausgewählt · '+selected().length+' von '+signals.length;
  };
  sg('commit').onclick=() => {
    sg('preview').textContent=selected().map(input=>{
      const [db,field,,kind]=signals[input.value];
      return 'DEF '+(db+'_'+field).toUpperCase()+' = {TYP="'+kind+'", WR=4, VAR="'+db+'.'+field+'"}';
    }).join('\n\n');
  };
  blocks.onchange();
  reset();
  flow();
};
