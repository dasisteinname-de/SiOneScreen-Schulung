/* Eigenständige Lernmodelle. Sämtliche Werte bleiben im jeweiligen Browser-Beispiel. */
(() => {
  'use strict';
  const actions = (box, id) => box.querySelector('[data-px="' + id + '"]');

  function softkeys(box) {
    const titles = ['', 'Kühlmittel · Übersicht', 'Parameter', 'Spülpistole', 'Historie', 'Testdialog'];
    const icons = {
      1: '<path d="M12 2C11 6 5 10 5 15a7 7 0 0 0 14 0C19 10 13 6 12 2Z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
      2: '<path d="M3 6h4m4 0h10M3 12h10m4 0h4M3 18h5m4 0h9"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',
      3: '<path d="M4 3l2 1m2 3h7v4H8zM15 8h4v2h-4M7 11 4 14m9-3-3 9h4l3-9m-6 4H9l-1-2M3 8h2"/>',
      4: '<path d="M3 10a9 9 0 1 1 2 8M3 5v5h5m4-3v6l4 2"/>',
      5: '<path d="M3 4H21V20H3ZM3 9H21M6 14H12M6 17H16"/>',
      8: '<path d="M10 5L3 12l7 7m-7-7h18"/>'
    };
    const icon = key => '<svg aria-hidden="true" viewBox="0 0 24 24">' + icons[key] + '</svg>';
    const get = id => actions(box, id);
    // Die beiden Leisten behalten alle 16 Plätze, auch bei einer leeren Beschriftung.
    const keys = axis => Array.from({length:8}, (_, i) =>
      '<button type="button" data-' + axis + '="' + (i+1) + '"><small>' +
      axis.toUpperCase() + (i+1) + '</small></button>').join('');
    box.innerHTML = `
      <div class="px-options">
        <label><input data-px="available" type="checkbox" checked> Spülpistole verfügbar</label>
        <label><input data-px="subdialog" type="checkbox"> HS5 als Unterdialog üben</label>
        <button type="button" data-px="reset">Neustart</button>
      </div>
      <div class="px-screen">
        <div class="px-caption" data-px="caption"></div>
        <div data-px="mask" class="px-mask">
          <div class="px-overview" data-px="overview">
            <svg class="px-spindle" viewBox="0 0 300 290" aria-hidden="true">
              <image href="assets/spindel.svg" x="85" y="0" width="130" height="242"/>
              <g fill="#758e9c" stroke="#516c7d">
                <path d="M37 241h226v9H37z M43 250h214v12H43z M120 241v-7l10-6h40l10 6v7z"/>
                <path d="M81 127v31l16 16-6 6-20-19v-34ZM219 127v31l-16 16 6 6 20-19v-34Z"/>
              </g>
              <path d="M125 187h50" stroke="#293e54" stroke-width="1" stroke-dasharray="4 4"/>
              <g class="px-spray" fill="#33bade" stroke="none">
                <path opacity=".3" d="M93 177 149 219 123 227Z M207 177 151 219 177 227Z"/>
                <path d="M93 177 139 221 132 223Z M207 177 161 221 168 223Z"/>
                <circle cx="116" cy="218" r="2"/><circle cx="176" cy="203" r="2"/>
                <circle cx="119" cy="199" r="2"/><circle cx="183" cy="222" r="2"/>
              </g>
            </svg>
            <div class="px-condition">
              <span>Kühlmittel</span><strong data-px="condition"></strong>
              <div>SUPPRESS_COOLANT <b data-px="flag"></b></div>
            </div>
            <div class="px-action" data-px="action"></div>
          </div>
          <div class="px-placeholder" data-px="placeholder" hidden></div>
        </div>
        <div data-px="strip" class="px-keys px-strip" role="group" aria-label="Horizontale Softkeys">${keys('hs')}</div>
        <div class="px-keys px-vertical" role="group" aria-label="Vertikale Softkeys">${keys('vs')}</div>
      </div>
      <div class="px-hint" data-px="hint" role="status"></div>
      <div class="px-task"><b>Übung</b> Schalten Sie mit VS8 die Kühlmittelsperre um. Öffnen Sie mit HS3 die Spülpistole und drücken Sie zweimal HS8. Wann stoppt der Twin?</div>`;
    const available = get('available');
    const modal = get('subdialog');
    const horizontal = [...box.querySelectorAll('[data-hs]')];
    const vertical = [...box.querySelectorAll('[data-vs]')];
    const vs8 = vertical[7];
    for (const key of vertical.slice(0,7)) nameKey(key, '');
    let page = 1;
    let last = 0;
    let suppressed = false;

    function nameKey(button, label, glyph = '', showLabel = false) {
      const id = button.firstElementChild.textContent;
      const title = id + ' · ' + (label || 'nicht belegt');
      button.disabled = !label;
      button.title = title;
      button.setAttribute('aria-label', title);
      button.innerHTML = '<small>' + id + '</small>' + glyph +
        (showLabel ? '<span>' + label + '</span>' : '');
    }

    function draw() {
      const home = page === 1;
      const ended = page === 0;
      const action = suppressed ? 'Kühlmittel erlauben' : 'Kühlmittel unterdrücken';
      available.disabled = !home;
      modal.disabled = !home;
      const inDialog = page===5;
      get('caption').textContent = ended ? 'Simulation beendet' : titles[page];
      get('overview').hidden = !home;
      get('overview').classList.toggle('px-blocked', suppressed);
      get('condition').textContent = suppressed ? 'Unterdrückt' : 'Freigegeben';
      get('flag').textContent = suppressed ? '1' : '0';
      get('action').textContent = action + ' →';
      get('placeholder').hidden = home;
      get('placeholder').innerHTML = ended
        ? '<strong>Twin gestoppt</strong><span>Zum Wiederholen „Neustart“ wählen.</span>'
        : inDialog ? icon(5) + '<strong>Testdialog</strong><span>HS8 · Dialog verlassen</span>'
        : icon(page) + '<strong>' + titles[page] + '</strong><span>Platzhalter · keine Maschinenwerte</span>';
      const labels = home ? ['', 'Übersicht', 'Parameter', available.checked ? 'Spülpistole' : '', 'Historie'] : [];
      if (home && modal.checked) labels[5]='Testdialog';
      if (!ended) labels[8] = inDialog ? 'EXIT' : 'Zurück';
      horizontal.forEach((key, i) => {
        const label = labels[i+1];
        nameKey(key, label, label ? icon(i+1) : '', !!label);
      });
      if (home) horizontal[0].setAttribute('aria-current','page');
      else horizontal[0].removeAttribute('aria-current');
      if (home) {
        nameKey(vs8, action, icon(1));
        vs8.setAttribute('aria-pressed', String(suppressed));
      } else {
        nameKey(vs8, '');
        vs8.removeAttribute('aria-pressed');
      }
      get('hint').textContent = ended
        ? (last === 3 ? '✓ Geschafft. ' : '') + 'HS8 in der Übersicht löst EXIT aus und beendet die lokale Simulation.'
        : inDialog ? 'Unterdialog · HS8 löst EXIT aus und führt zur aufrufenden Seite. Der Twin läuft weiter.'
        : !home ? 'HS8 führt über LM direkt zur Übersicht. Der Twin läuft weiter.'
        : !available.checked ? 'HS3 ist ausgeblendet. Wählen Sie „Spülpistole verfügbar“, um die Taste einzublenden.'
        : modal.checked && !last ? 'Übungsvariante · HS5 hält die Übersicht offen und öffnet den Testdialog.'
        : last ? 'Zurück von „' + titles[last] + '“. HS8 beendet jetzt den Twin.'
        : 'HS1 bis HS8 liegen unten, VS1 bis VS8 rechts. Graue Nummern markieren freie Plätze.';
    }
    get('strip').addEventListener('click', event => {
      const key = event.target.closest('button[data-hs]');
      if (!key || key.disabled) return;
      const hs = Number(key.dataset.hs);
      if (hs === 8 && page !== 1) {
        last = page;
        page = 1;
      } else {
        page = hs === 8 ? 0 : hs;
        if (page) last = 0;
      }
      draw();
      if (event.detail === 0) (page ? horizontal[7] : get('reset')).focus();
    });
    vs8.onclick = () => {
      suppressed = !suppressed;
      draw();
      get('hint').textContent = 'VS8 · SUPPRESS_COOLANT = ' + Number(suppressed) +
        ' · Kühlmittel ' + (suppressed ? 'unterdrückt' : 'freigegeben') + '. Die Übersicht bleibt geöffnet.';
    };
    available.onchange = modal.onchange = () => { last=0; draw(); };
    get('reset').onclick = () => {
      available.checked = true;
      modal.checked = false;
      page = 1;
      last = 0;
      suppressed = false;
      draw();
    };
    draw();
  }

  function feedback(box) {
    box.innerHTML = `
      <div class="px-options">
        <label><input type="checkbox" data-px="auto" checked> Rückmeldung nach 1 s</label>
        <button type="button" data-px="reset">Neustart</button>
      </div>
      <div class="px-flow">
        <div><span>Bedienwunsch</span><strong data-px="wish"></strong></div>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12h19m-7-7 7 7-7 7"/></svg>
        <div><span data-px="actualLabel">Rückmeldung</span><strong data-px="actual"></strong></div>
      </div>
      <div class="px-controls">
        <button type="button" data-px="request"></button>
        <button type="button" data-px="ack">Bestätigen</button>
        <button type="button" data-px="lost">Ausfall</button>
      </div>
      <div class="px-hint" data-px="hint" role="status"></div>
      <div class="px-record"><span>Ablauf · letzte vier Ereignisse</span><ol data-px="log" reversed></ol></div>
      <div class="px-task"><b>Übung</b> Deaktivieren Sie die automatische Rückmeldung, fordern Sie eine Änderung an und bestätigen Sie sie von Hand. Prüfen Sie danach „Ausfall“.</div>`;
    const get = id => actions(box, id);
    const auto = get('auto');
    const log = get('log');
    let actual, pending, lost, number, timer;
    function state(value) {
      return value ? 'Ein · 1' : 'Aus · 0';
    }
    function note(value) {
      const li = document.createElement('li');
      li.textContent = value;
      li.value = ++number;
      log.prepend(li);
      if (log.children.length > 4) log.lastChild.remove();
    }
    function draw() {
      const waiting = pending !== null;
      get('wish').textContent = waiting ? state(pending) : 'Keiner';
      get('actual').textContent = state(actual);
      get('actualLabel').textContent = lost ? 'Veraltet · letzter Wert' : 'Rückmeldung';
      get('wish').classList.toggle('px-caution', waiting);
      get('actual').classList.toggle('px-caution', lost);
      get('request').textContent = actual ? 'Aus anfordern' : 'Ein anfordern';
      get('request').disabled = lost || waiting;
      get('ack').disabled = lost || !waiting || auto.checked;
      get('lost').disabled = lost;
      auto.disabled = lost || waiting;
      get('hint').textContent = lost
        ? 'Keine aktuellen Daten. Der letzte Wert bleibt sichtbar. „Neustart“ lädt die Startwerte.'
        : waiting ? 'Der Istwert bleibt ' + state(actual) + '. ' + (auto.checked ? 'Die Rückmeldung folgt nach einer Sekunde.' : 'Wählen Sie „Bestätigen“, um die Rückmeldung zu simulieren.')
        : 'Arbeitsraumspülung · Rückmeldung ' + state(actual) + '. Kein Bedienwunsch offen.';
    }
    function confirm() {
      if (lost || pending === null || !box.isConnected) return;
      actual = pending;
      pending = null;
      note((auto.checked ? 'Automatische' : 'Manuelle') + ' Rückmeldung · ' + state(actual));
      draw();
    }
    get('request').onclick = event => {
      pending = !actual;
      note('Bedienwunsch · ' + state(pending));
      draw();
      if (auto.checked) timer = setTimeout(confirm, 1000);
      else if (event.detail === 0) get('ack').focus();
    };
    get('ack').onclick = event => {
      confirm();
      if (event.detail === 0) get('request').focus();
    };
    get('lost').onclick = event => {
      clearTimeout(timer);
      lost = true;
      note(pending === null ? 'Ausfall · Daten veraltet' : 'Ausfall · Wunsch ohne Rückmeldung');
      pending = null;
      draw();
      if (event.detail === 0) get('reset').focus();
    };
    function reset() {
      clearTimeout(timer);
      actual = false;
      pending = null;
      lost = false;
      number = 0;
      log.replaceChildren();
      auto.checked = true;
      note('Startwert · Aus · 0');
      draw();
    }
    get('reset').onclick = reset;
    reset();
  }

  window.sioPraxis = (root, kind) => {
    const box = document.createElement('div');
    box.className = 'praxis';
    const title = kind === 'softkeys' ? 'Kühlmittel · Softkeys' : 'Anforderung und Rückmeldung';
    box.innerHTML = '<div class="px-head"><strong>' + title + '</strong><span>Übung · Offline</span></div><div class="px-model"></div>';
    root.replaceChildren(box);
    const model = box.querySelector('.px-model');
    if (kind === 'softkeys') softkeys(model);
    else feedback(model);
  };
})();
