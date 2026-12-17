/* Die Dateiliste entspricht dem unveränderten Export der Kühlmittel-Demo 0.1.5.
   Der dritte Baum ist ein Strukturvorschlag. Die Übung greift auf keine Dateien zu. */
(() => {
  'use strict';
  const file = (name, title, text, tip) => ({name, title, text, tip, count:1});
  const folder = (name, title, text, tip, children, open = true) =>
    ({name, title, text, tip, children, open, count:children.reduce((n, node) => n + node.count, 0)});
  const graphics = [
    ['Softkeys', 'Die Bilder kennzeichnen die Tasten der Übersicht.',
      'SK_coolant SK_spraygun SK_suppress_coolant_off SK_suppress_coolant_on SK_table'],
    ['Maschinenbild', 'Diese Grafik gehört zur Darstellung des Arbeitsraums.',
      'background_half_fade bed_flush machine_bed_workpiece machine_head machine_head_with_flush work_area_flush'],
    ['Auswahl', 'Diese Grafik stellt einen Zustand eines Auswahlfelds dar.',
      'icon_box_checked icon_box_radio icon_box_unchecked'],
    ['Schaltzustand', '„on“ und „off“ kennzeichnen den Zustand. Zusätzliche Varianten zeigen eine gedrückte oder gesperrte Taste.',
      'icon_indicator_off icon_indicator_off_disable icon_indicator_off_pressed icon_indicator_on icon_indicator_on_disable icon_indicator_on_pressed']
  ].flatMap(([title, text, names]) => names.split(' ').map(name => file(name + '.png', title, text,
    'Fehlt das Bild? Vergleichen Sie den Dateinamen im Skript und im Grafikordner.'))).sort((a,b) => a.name < b.name ? -1 : 1);
  function languages() {
    return folder('lng', 'Maskentexte', 'Die Textlisten enthalten Übersetzungen für die Text-IDs der Maske.',
      'Suchen Sie dieselbe ID in beiden Dateien.', ['deu','eng'].map((lang,i) => file('easysh_'+lang+'.txt',
        i ? 'Englische Texte' : 'Deutsche Texte', 'Diese Datei enthält die Texte für die Maskensprache '+(i?'EN.':'DE.'),
        'Wählen Sie die Maskensprache neben der Auflösung. Die Flaggen oben rechts ändern die Sprache des Editors.')));
  }
  const workshop=folder('Werkstatt','Arbeitskopie der Werkstatt',
    'Dieses Beispiel zeigt die Kopie in einem eigenen Ordner mit der Hauptdatei unter proj.',
    'Wählen Sie werkstatt.com. Wechseln Sie dann unten den Zielordner und testen Sie beide Aktionen.', [
      folder('proj','Maske','Hier liegt die geöffnete Arbeitsdatei.',
        'Auch ein flacher Ordner mit der COM-Datei direkt neben lng und ico ist möglich.', [
        file('werkstatt.com','Geöffnete Arbeitsdatei',
          'Die Arbeitskopie liegt im bereits vorhandenen Ordner proj. Ein neuer Zielordner bestimmt, wohin Strg + S die nächste Kopie schreibt.',
          'Öffnen Sie die COM-Datei über „Öffnen“ im Editor. Windows kann sie bei einem Doppelklick als Programm behandeln.')
      ]),
      languages(),
      folder('ico','Bilder der Übung','Die Bildauswahl zeigt verfügbare Projektbilder.',
        'Im Export erscheinen die von der Maske verwendeten Bilder.', [
        folder('ico1280','Symbole','Zwei Übungssymbole für die Auswahlliste.',
          'Ordnen Sie den Werten 0 und 1 je ein Bild zu.', ['off','on'].map((state,i)=>
            file('icon_indicator_'+state+'.png',i?'Eingeschaltet':'Ausgeschaltet','Dieses Bild können Sie dem Wert '+i+' zuordnen.',
              'Unter „Einträge bearbeiten“ die Zeile auswählen und „Bild …“ anklicken.')))
      ])
    ]);
  // Der Benutzer probiert nur Pfade aus. Keine Dateizugriffe im Browser.
  function pathExercise(node) {
    node.innerHTML = `
      <div class="sf-file"><b>Geöffnete Arbeitskopie</b><code>Werkstatt/proj/werkstatt.com</code></div>
      <label>Zielordner<select>
        <option value="Werkstatt/proj/werkstatt.com">Werkstatt/ · Arbeitskopie</option>
        <option value="Neu/hmi/proj/werkstatt.com">Neu/ · neues Projekt</option>
        <option value="Anlage/HMI/proj/werkstatt.com">Anlage/ · HMI mit proj</option>
        <option value="Kopie/proj/werkstatt.com">Kopie/ · mit proj</option>
      </select></label>
      <div class="sf-commands"><button type="button" data-action="save">Speichern</button>
        <button type="button" data-action="compare">Vergleichen</button></div>
      <div class="sf-result" role="status"></div>`;
    const select=node.querySelector('select');
    const status=node.querySelector('[role=status]');
    const active=node.querySelector('code');
    const saved=new Set([active.textContent]);
    select.onchange=() => {
      const exists=saved.has(select.value) && select.value!==active.textContent;
      node.querySelector('[data-action=save]').disabled=exists;
      status.textContent=exists ? 'Datei vorhanden. Öffnen Sie die vorhandene Datei oder wählen Sie einen freien Zielordner.'
        : 'Speicherziel → '+select.value+' · Diese Übung verwendet nur Beispielpfade.';
    };
    node.querySelector('[data-action=save]').onclick=() => {
      const created=!saved.has(select.value);
      saved.add(select.value);
      active.textContent=select.value;
      status.textContent='Gespeichert → '+select.value+(created?' · Die neue Arbeitskopie ist geöffnet.':' · Der Pfad bleibt gleich.');
    };
    node.querySelector('[data-action=compare]').onclick=() => {
      status.textContent=saved.has(select.value) ? 'Vergleichen → '+select.value+' · Der Vergleich liest die Datei und meldet Abweichungen.'
        : 'Fehlt im Ziel · '+select.value+' · Speichern Sie die Arbeitskopie zuerst.';
    };
    select.onchange();
  }
  const mainName = 'dmg_kuehlmittel.com';
  const demo = folder('dmg_kuehlmittel_hmi', 'Das exportierte Paket',
    'Die vier Seiten der Kühlmittel-Demo verwenden fünf COM-Dateien, zwei Sprachdateien und 20 Bilder.',
    'Wählen Sie diesen Ordner zum Vergleichen. Zum Öffnen im Editor wählen Sie die Hauptdatei unter proj.', [
      folder('proj', 'Masken und Skripte', 'Hier liegen die Übersicht, drei Unterseiten und die Konfiguration.',
        'Öffnen Sie dmg_kuehlmittel.com im Editor. Behalten Sie die Dateinamen für die Seitenverweise bei.', [
          file(mainName, 'Einstieg in die Demo', 'Diese Datei beschreibt die Übersicht und die Tasten für die drei Unterseiten.',
            'Öffnen Sie diese Datei in SiOneScreen. Starten Sie den Twin Player und drücken Sie HS3.'),
          ...[['parameters','Parameter','HS2'],['spuelpistole','Spülpistole','HS3'],['history','Historie','HS4']].map(([id,title,key]) =>
            file('dmg_kuehlmittel_'+id+'.com', title, key+' öffnet diese Übungsseite aus der Übersicht. Die Demo zeigt hier einen Platzhalter.',
              id==='spuelpistole' ? 'HS3 ist nur verfügbar, wenn die Spülpistole im Szenario vorhanden ist. HS8 führt zurück.' :
                'Mit HS8 kehren Sie zur Übersicht zurück. Der Twin läuft weiter.')),
          file('KONFIG.COM', 'Konfiguration der Demo', 'Die fünf Blöcke dieser Datei sind in der Demo leer.',
            'Das Paket ist nur für die lokale Übung bestimmt. Es enthält keine vollständige Maschinenkonfiguration.')
        ]),
      languages(),
      folder('ico', 'Grafiken', 'Die Bilder liegen im Unterordner für die jeweilige Auflösung.',
        'In diesem Paket gibt es nur ico1280. Ein Wechsel der Vorschau auf 1920 erzeugt keine weiteren Bilder.', [
          folder('ico1280', '20 PNG-Bilder', 'Hier liegen Maschinenbilder, Symbole für Softkeys und Grafiken für verschiedene Schaltzustände.',
            'Vergleichen Sie die Bildnamen für „on“ und „off“ sowie die Varianten „pressed“ und „disable“.', graphics, false)
        ])
    ]);
  const concept = folder('DMU75', 'Vorschlag für eine Projektablage',
    'Project enthält im Konzept die Arbeitsdaten des Editors. HMI bündelt die Dateien für die Bedienoberfläche.',
    'Dieser Entwurf ist keine Vorgabe für Speichern oder Vergleichen.', [
      folder('Project', 'Arbeitsdaten des Editors', 'Hier könnten Projektangaben, Stile und Bausteine zentral gepflegt werden.',
        'Diese JSON-Dateien gehören im Vorschlag zur Bearbeitung am PC.', [
          file('project.json','Projektbeschreibung','Könnte Angaben zum Projekt und zu den zugehörigen Masken bündeln.'),
          file('styles.json','Stile','Der Vorschlag sieht hier Stilvorgaben vor. Aktuell speichert der Editor den Maskenstil als Kommentar in der Hauptdatei.'),
          file('components.json','Bausteine','Könnte wiederverwendbare Elemente und ihre Eigenschaften beschreiben.')
        ]),
      folder('HMI', 'Bedienoberfläche', 'HMI steht für Human Machine Interface. Hier wären die Dateien für SINUMERIK Operate zusammengefasst.',
        'In Version 0.1.5 liegen proj, lng und ico direkt im Paketordner.', [
          folder('proj', 'Skripte der Bedienoberfläche', 'Der Vorschlag gruppiert Masken nach Maschinenbereichen.',
            'Die Dateien illustrieren eine mögliche Aufteilung.', [
              file(mainName,'Kühlmittel','Vorgesehene Maske für die Kühlmittelversorgung.'),
              file('dmg_spindel.com','Spindel','Vorgesehene Maske für die Spindel.'),
              file('dmg_hydraulik.com','Hydraulik','Vorgesehene Maske für die Hydraulik.'),
              file('sio_styles.com','Stilvorgaben','Hier könnten aus den Stilen abgeleitete Vorgaben für die Masken stehen.'),
              file('KONFIG.COM','Konfiguration','Hier könnte die projektspezifische Konfiguration liegen.')
            ]),
          languages(),
          folder('ico','Bilder nach Auflösung','Der Vorschlag sieht zwei Größen vor.',
            'Die Abbildung gibt keine einzelnen Bilddateien vor.', [1280,1920].map(size =>
              folder('ico'+size,'Grafiken für '+size,'Vorgesehener Ordner für Bilder dieser Auflösung.', '', [])))
        ])
    ]);
  const icon = path => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>';
  const branch = icon('M3 19V5h7l2 3h9v11z M3 11h18');
  const leaf = icon('M6 3h8l5 5v13H6z M14 3v6h5 M9 13h7 M9 17h5');

  window.sioOrdner = root => {
    const box = document.createElement('section');
    box.className = 'sio-folders';
    box.setAttribute('aria-label','Ordner und Dateien erkunden');
    box.innerHTML = `
      <div class="sf-switch" role="group" aria-label="Ordnerstruktur auswählen">
        <button type="button" data-tree="workshop">Werkstatt · Arbeitskopie</button>
        <button type="button" data-tree="demo">Kühlmittel · Export</button>
        <button type="button" data-tree="concept">DMU75 · Konzept</button>
      </div>
      <div class="sf-heading"><strong></strong><span></span></div>
      <div class="sf-columns">
        <div class="sf-tree"></div>
        <div class="sf-info" role="status" aria-atomic="true"></div>
      </div>
      <div class="sf-paths"></div>`;
    root.appendChild(box);
    const paths = box.querySelector('.sf-paths');
    pathExercise(paths);
    const tree = box.querySelector('.sf-tree');
    const info = box.querySelector('.sf-info');
    function show(item, path, button, idea) {
      tree.querySelector('[aria-current]')?.removeAttribute('aria-current');
      button.setAttribute('aria-current','true');
      info.innerHTML = '<div class="sf-kind">'+(idea?'Konzept · kein Export von 0.1.5':item.children?'Ordner':'Datei')+'</div>'+
        '<h3>'+item.title+'</h3><code>'+path+'</code><p>'+item.text+'</p>'+
        (item.tip ? '<p class="sf-tip">'+item.tip+'</p>' : '');
    }
    function load(mode) {
      const idea = mode === 'concept';
      const rootNode = {concept, demo, workshop}[mode];
      paths.hidden = mode !== 'workshop';
      box.dataset.mode = mode;
      box.querySelectorAll('[data-tree]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tree===mode)));
      box.querySelector('.sf-heading strong').textContent = idea ? 'Konzept · kein Export von 0.1.5' : (mode==='demo'?'Kühlmittel':'Werkstatt')+' · '+rootNode.count+' Dateien';
      box.querySelector('.sf-heading span').textContent = 'Ordner oder Datei auswählen';
      tree.replaceChildren();
      function add(item, parent, base) {
        const path = base + item.name + (item.children ? '/' : '');
        const li = document.createElement('li');
        const b = document.createElement('button');
        b.type = 'button';
        b.dataset.path = path;
        b.innerHTML = (item.children ? branch : leaf) + '<span>'+item.name+'</span>';
        li.appendChild(b);
        parent.appendChild(li);
        const expandable = item.children?.length;
        if (expandable) {
          const list = document.createElement('ul');
          li.appendChild(list);
          if (!idea) b.insertAdjacentHTML('beforeend','<small>'+item.count+'</small>');
          const toggle = open => {
            list.hidden = !open;
            b.setAttribute('aria-expanded',String(open));
          };
          toggle(item.open);
          item.children.forEach(child => add(child,list,path));
          b.addEventListener('click',()=>toggle(list.hidden));
        }
        b.addEventListener('click',()=>show(item,path,b,idea));
        if (!base) show(item,path,b,idea);
      }
      const top = document.createElement('ul');
      tree.appendChild(top);
      add(rootNode, top, '');
      tree.scrollTop = 0;
    }
    box.querySelectorAll('[data-tree]').forEach(b=>b.onclick=()=>load(b.dataset.tree));
    load('workshop');
  };
})();
