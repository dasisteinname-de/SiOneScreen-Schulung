/* Werkstatt 0.1.4. Die Startwerte gehören nur zum lokalen Browsermodell. */
'use strict';
window.sioSpieler = (root, showImage) => {
  function slots(side) {
    return Array.from({length: 8}, (_, i) => {
      const key = side + (i + 1);
      return key === 'HS8'
        ? '<button data-tp="exit" disabled>HS8 <b>Ende</b></button>'
        : '<span aria-label="' + key + ' frei">' + key + '</span>';
    }).join('');
  }

  root.innerHTML = `
    <div class="tp">
      <div class="tp-frame">
        <div class="tp-tools">
          <img src="assets/logo.svg" width="27" height="27" alt="">
          <b>SiOneScreen</b><span>werkstatt.com</span>
          <button type="button" data-tp="start"></button>
        </div>
        <div class="tp-mode"><strong data-tp="mode"></strong><span>Offline · keine PLC</span></div>
        <div class="tp-mask">
          <div class="tp-work">
            <section>
              <h3>01　Durchfluss · l/min</h3>
              <div class="tp-measure">
                <label for="tp-flow">Durchfluss</label>
                <output for="tp-flow" data-tp="value"></output>
              </div>
              <input type="range" min="0" max="100" step="0.5" id="tp-flow" data-tp="flow" disabled>
              <div class="tp-scale"><span>0</span><span>50</span><span>100</span></div>
            </section>
            <section>
              <h3>02　Trend · 1 s</h3>
              <div class="tp-plot">
                <svg viewBox="0 0 310 94" preserveAspectRatio="none" role="img" aria-label="Durchfluss der letzten 30 Sekunden">
                  <path fill="none" stroke="#304958" d="M5 6H305M5 47H305M5 88H305M5 6V88M65 6V88M125 6V88M185 6V88M245 6V88M305 6V88"/>
                  <polyline data-tp="trend" fill="none" stroke="#60e1ce" stroke-width="2.6" vector-effect="non-scaling-stroke" />
                  <circle data-tp="last" fill="#b9fff0" r="3.5"/>
                </svg>
                <span data-tp="chart"></span>
              </div>
            </section>
            <section>
              <h3>03　Position und Rückmeldung</h3>
              <div class="tp-pos">
                <div>
                  <div class="tp-strip"><div class="tp-sensor" data-tp="upper"><span>Magazin oben</span></div><b data-tp="upper-point"></b></div>
                  <div class="tp-strip"><div class="tp-sensor" data-tp="lower"><span>Magazin unten</span></div><b data-tp="lower-point"></b></div>
                </div>
                <div>Position<button data-tp="position" title="Position wechseln" disabled></button></div>
              </div>
            </section>
            <section>
              <h3>04　Anzeige und Grenzwerte</h3>
              <div class="tp-gauge"><div data-tp="bar"></div></div>
              <div class="tp-scale"><span>0 – 70</span><span>70 – 90</span><span>90 – 100</span></div>
              <div class="tp-strip tp-double"><div class="tp-output">FLOW_01 <span data-tp="numeric"></span></div><b data-tp="reading"></b></div>
            </section>
          </div>
          <div class="tp-vs" aria-label="Vertikale Softkeys, alle frei">${slots('VS')}</div>
          <div class="tp-hs" aria-label="Horizontale Softkeys, HS8 beendet die Simulation">${slots('HS')}</div>
        </div>
        <div class="tp-info"><b data-tp="tab"></b><span data-tp="status" role="status"></span></div>
      </div>
      <button class="tp-original" data-tp="photo"></button>
    </div>`;
  const el = key => root.querySelector('[data-tp="' + key + '"]');
  const panel = root.querySelector('.tp-frame');
  const slider = el('flow');
  let running = false, above, timer;
  const samples = [];
  const number = () => Number(slider.value).toFixed(2).replace('.', ',');
  function readFlow() {
    const n = Number(slider.value);
    el('value').value = number() + ' l/min';
    el('numeric').textContent = number();
    el('reading').textContent = number();
    el('bar').style.width = n + '%';
    el('bar').style.background = n >= 90 ? '#bf392e' : n >= 70 ? '#cd7909' : '#00847d';
    slider.setAttribute('aria-valuetext', number() + ' Liter pro Minute');
  }
  function position(top) {
    above = top;
    el('position').textContent = top ? 'Oben' : 'Unten';
    el('upper').classList.toggle('tp-on', top);
    el('lower').classList.toggle('tp-on', !top);
    el('upper-point').setAttribute('aria-label',top?'Oben aktiv':'Oben inaktiv');
    el('lower-point').setAttribute('aria-label',top?'Unten inaktiv':'Unten aktiv');
  }
  function plot() {
    if (running) samples.push(Number(slider.value));
    if (samples.length > 31) samples.shift();
    const y = n => 88 - n * 0.82;
    el('trend').setAttribute('points', samples.map((n, i) => (5 + i * 10) + ',' + y(n)).join(' '));
    el('last').setAttribute('cx', samples.length * 10 - 5);
    el('last').setAttribute('cy', samples.length ? y(samples.at(-1)) : 47);
    el('chart').hidden = running;
  }
  function mode(active, initial = false) {
    clearInterval(timer);
    running = active;
    panel.classList.toggle('tp-playing', active);
    el('start').innerHTML = active ? '<span aria-hidden="true">■</span> Stopp' : '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path fill="currentColor" d="M1 0L11 6 1 12Z"/></svg> Twin Player';
    el('mode').textContent = active ? 'Simulation' : 'Entwurf';
    el('tab').textContent = active ? 'Ablauf' : 'Skript';
    el('status').textContent = active
      ? 'Simulation läuft. Bewegen Sie den Regler oder wechseln Sie die Position.'
      : initial ? 'Starten Sie oben rechts mit „Twin Player“.' : 'Simulation beendet. Im Editor öffnet sich links wieder der vorherige Reiter.';
    el('photo').textContent = 'Originalansicht in 0.1.4 öffnen · ' + el('mode').textContent;
    el('chart').textContent = initial ? 'Start mit „Twin Player“' : 'Aufnahme gestoppt';
    for (const item of [slider, el('position'), el('exit')]) item.disabled = !active;
    slider.value = 42.5;
    samples.length = 0;
    readFlow();
    position(true);
    plot();
    if (active) timer = setInterval(plot, 1000);
  }
  el('start').onclick = () => mode(!running);
  el('position').onclick = () => {
    position(!above);
    el('status').textContent = 'STAGE = ' + (above ? '1 · Magazin oben' : '2 · Magazin unten');
  };
  slider.oninput = () => {
    readFlow();
    el('status').textContent = 'FLOW = ' + number() + ' l/min · Trend aktualisiert sich jede Sekunde.';
  };
  el('exit').onclick = () => { mode(false); el('start').focus({preventScroll:true}); };
  el('photo').onclick = () => running
    ? showImage('twin', 'Simulation · Stopp oben rechts. Die Aufnahme zeigt einen Beispielwert nach dem Verschieben des Reglers.')
    : showImage('werkstatt', 'Entwurf · Twin Player oben rechts startet die lokale Simulation.');
  mode(false, true);
  return () => clearInterval(timer);
};
