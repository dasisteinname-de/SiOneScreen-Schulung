/* Eigenständige Lernmodelle. Sämtliche Werte bleiben im jeweiligen Browser-Beispiel. */
(() => {
  'use strict';
  const actions = (box, id) => box.querySelector('[data-px="' + id + '"]');

  function softkeys(box) {
    const titles = ['', 'Kühlmittel · Übersicht', 'Parameter', 'Spülpistole', 'Historie'];
    const icons = {
      1: '<path d="M12 2C11 6 5 10 5 15a7 7 0 0 0 14 0C19 10 13 6 12 2Z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
      2: '<path d="M3 6h4m4 0h10M3 12h10m4 0h4M3 18h5m4 0h9"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',
      3: '<path d="M4 3l2 1m2 3h7v4H8zM15 8h4v2h-4M7 11 4 14m9-3-3 9h4l3-9m-6 4H9l-1-2M3 8h2"/>',
      4: '<path d="M3 10a9 9 0 1 1 2 8M3 5v5h5m4-3v6l4 2"/>',
      8: '<path d="M10 5L3 12l7 7m-7-7h18"/>'
    };
    const icon = key => '<svg aria-hidden="true" viewBox="0 0 24 24">' + icons[key] + '</svg>';
    box.innerHTML = `
      <div class="px-options">
        <label><input data-px="available" type="checkbox" checked> Spülpistole verfügbar</label>
        <button type="button" data-px="reset">Neustart</button>
      </div>
      <div class="px-screen">
        <div data-px="mask" class="px-mask" role="status"></div>
        <div data-px="strip" class="px-strip" role="group" aria-label="Horizontale Softkeys"></div>
      </div>
      <div class="px-hint" data-px="hint" role="status"></div>
      <div class="px-task"><b>Übung</b> Öffne die Spülpistole und drücke zweimal nacheinander HS8. Beobachte, wann der Twin stoppt.</div>`;
    const available = actions(box, 'available');
    const strip = actions(box, 'strip');
    const reset = actions(box, 'reset');
    let page = 1;
    let last = 0;
    function draw() {
      const home = page === 1;
      const ended = page === 0;
      const target = home ? 'Dialog verlassen' : 'Übersicht öffnen';
      available.disabled = !home;
      actions(box, 'mask').innerHTML = ended
        ? '<strong>Twin gestoppt</strong><span>Zum Wiederholen „Neustart“ wählen.</span>'
        : icon(page) + '<strong>' + titles[page] + '</strong><span>' +
          (home ? 'Kühlmittel · 4 Seiten' : 'Platzhalter · keine Maschinenwerte') + '</span>';
      const keys = home ? ['', 'Übersicht', 'Parameter', available.checked ? 'Spülpistole' : '', 'Historie'] : [];
      keys[8] = 'Zurück';
      strip.hidden = ended;
      strip.innerHTML = ended ? '' : Array.from({length: 8}, (_, i) => {
        const n = i + 1;
        const key = keys[n];
        if (!key) return '<span class="px-unused" aria-hidden="true"></span>';
        return '<button type="button" data-hs="' + n + '" ' +
          (n === 1 ? 'aria-current="page" ' : '') +
          (n === 8 ? 'aria-label="HS8 Zurück · ' + target + '" ' : '') +
          '><small>HS' + n + '</small>' + icon(n) + '<span>' + key + '</span></button>';
      }).join('');
      actions(box, 'hint').textContent = ended
        ? (last === 3 ? '✓ Geschafft. ' : '') + 'HS8 in der Übersicht löst EXIT aus und beendet die lokale Simulation.'
        : !home ? 'HS8 öffnet hier die Übersicht. Der Twin läuft weiter.'
        : !available.checked ? 'HS3 ist ausgeblendet. Aktiviere „Spülpistole verfügbar“, um die Taste einzublenden.'
        : last ? 'Zurück von „' + titles[last] + '“. HS8 beendet jetzt den Twin.'
        : 'HS2, HS3 und HS4 öffnen Testseiten. HS8 beendet hier den Twin.';
    }
    strip.addEventListener('click', event => {
      const key = event.target.closest('button[data-hs]');
      if (!key) return;
      const hs = Number(key.dataset.hs);
      if (hs === 8 && page !== 1) {
        last = page;
        page = 1;
      } else {
        page = hs === 8 ? 0 : hs;
        if (page) last = 0;
      }
      draw();
      if (event.detail === 0) (strip.querySelector('[data-hs="8"]') || reset).focus();
    });
    available.onchange = draw;
    reset.onclick = () => {
      available.checked = true;
      page = 1;
      last = 0;
      draw();
    };
    draw();
  }

  function twin(box) {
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
      <div class="px-task"><b>Übung</b> Deaktiviere die automatische Rückmeldung, fordere eine Änderung an und bestätige sie von Hand. Prüfe danach „Ausfall“.</div>`;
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
        : waiting ? 'Der Istwert bleibt ' + state(actual) + '. ' + (auto.checked ? 'Die Rückmeldung folgt nach einer Sekunde.' : 'Wähle „Bestätigen“, um die Rückmeldung zu simulieren.')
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
    const title = kind === 'softkeys' ? 'Kühlmittel · Navigation' : 'Arbeitsraumspülung';
    box.innerHTML = '<div class="px-head"><strong>' + title + '</strong><span>Übung · Offline</span></div><div class="px-model"></div>';
    root.replaceChildren(box);
    const model = box.querySelector('.px-model');
    if (kind === 'softkeys') softkeys(model);
    else twin(model);
  };
})();
