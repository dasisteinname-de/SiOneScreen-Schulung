/* Die Dateiliste entspricht dem unveränderten Export der Kühlmittel-Demo 0.1.3.
   Der zweite Baum ist ein Strukturvorschlag. Die Übung greift auf keine Dateien zu. */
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
    'SiOneScreen 0.1.3 erzeugt diese zusätzliche Projektstruktur noch nicht.', [
      folder('Project', 'Arbeitsdaten des Editors', 'Hier könnten Projektangaben, Stile und Bausteine zentral gepflegt werden.',
        'Diese JSON-Dateien gehören im Vorschlag zur Bearbeitung am PC.', [
          file('project.json','Projektbeschreibung','Könnte Angaben zum Projekt und zu den zugehörigen Masken bündeln.'),
          file('styles.json','Stile','Könnte gemeinsame Farbpaletten und Darstellungsvorgaben enthalten.'),
          file('components.json','Bausteine','Könnte wiederverwendbare Elemente und ihre Eigenschaften beschreiben.')
        ]),
      folder('HMI', 'Bedienoberfläche', 'HMI steht für Human Machine Interface. Hier wären die Dateien für SINUMERIK Operate zusammengefasst.',
        'In Version 0.1.3 liegen proj, lng und ico direkt im Paketordner.', [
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
        <button type="button" data-tree="demo">Kühlmittel · 0.1.3</button>
        <button type="button" data-tree="concept">DMU75 · Konzept</button>
      </div>
      <div class="sf-heading"><strong></strong><span></span></div>
      <div class="sf-columns">
        <div class="sf-tree"></div>
        <div class="sf-info" role="status" aria-atomic="true"></div>
      </div>`;
    root.appendChild(box);
    const tree = box.querySelector('.sf-tree');
    const info = box.querySelector('.sf-info');
    function show(item, path, button, idea) {
      tree.querySelector('[aria-current]')?.removeAttribute('aria-current');
      button.setAttribute('aria-current','true');
      info.innerHTML = '<div class="sf-kind">'+(idea?'Konzept · kein Export von 0.1.3':item.children?'Ordner':'Datei')+'</div>'+
        '<h3>'+item.title+'</h3><code>'+path+'</code><p>'+item.text+'</p>'+
        (item.tip ? '<p class="sf-tip">'+item.tip+'</p>' : '');
    }
    function load(mode) {
      const idea = mode === 'concept';
      box.dataset.mode = mode;
      box.querySelectorAll('[data-tree]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tree===mode)));
      box.querySelector('.sf-heading strong').textContent = idea ? 'Konzept · kein Export von 0.1.3' : 'Kühlmittel · '+demo.count+' Dateien';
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
      add(idea ? concept : demo, top, '');
      tree.scrollTop = 0;
    }
    box.querySelectorAll('[data-tree]').forEach(b=>b.onclick=()=>load(b.dataset.tree));
    load('demo');
  };
})();
