/* Das Browsermodell zeigt den Zusammenhang zwischen Anzeige und Testsignal. */
'use strict';
window.sioWerkstatt = function(root) {
  root.innerHTML = `
  <div class="labtop row"><div><span class="pulse"></span>SP1　/　Spindelkühlung</div><small>Browsermodell · offline</small></div>
  <div class="labgrid">
    <div class="machine">
      <svg viewBox="0 0 432 405" role="img" aria-label="Spindel im Halbschnitt mit zwei Positionsmeldungen und Durchfluss">
        <image x="0" y="12" width="207" height="381" href="assets/spindel.svg"/>
        <g fill="none" stroke="#90abba" stroke-width="1.7" stroke-linejoin="round">
          <path d="M142 77H233M135 213L201 180H233M131 300L202 321H233"/>
        </g>
        <g stroke="#10222c" stroke-width="2">
          <circle id="tip1" cx="142" cy="77" r="14"/><circle id="tip2" cx="135" cy="213" r="14"/>
          <circle cx="131" cy="300" r="5" fill="#c6dae3"/>
          <rect x="64" y="285" width="62" height="30" fill="#10222c" rx="3" stroke="#4cd7c2"/>
        </g>
        <g font-size="17" font-weight="bold" fill="#081d28" text-anchor="middle">
          <circle id="state1" cx="142" cy="77" r="10" stroke="#10222c" stroke-width="2"/><circle id="state2" cx="135" cy="213" r="10" stroke="#10222c" stroke-width="2"/>
          <text id="reading" x="95" y="306" fill="#eafcfc" font-size="15"></text>
        </g>
        <g fill="#203946" stroke="#516e80" stroke-width="1.3">
          <rect x="233" y="46" width="186" height="62" rx="4"/><rect x="233" y="149" width="186" height="62" rx="4"/><rect x="233" y="280" width="186" height="82" rx="4"/>
        </g>
        <g class="tagname"><text x="248" y="71">B01</text><text x="248" y="174">B02</text><text x="248" y="305">FLOW_01</text></g>
        <g font-size="16" fill="#f3f9ff"><text x="248" y="93">Position oben</text><text x="248" y="196">Position unten</text><text x="360" y="337">l/min</text></g>
        <g fill="#0c1e28" stroke-width="5"><circle id="led1" cx="392" cy="77" r="10"/><circle id="led2" cx="392" cy="180" r="10"/></g>
        <text id="flow" fill="#5befd1" font-size="25" font-weight="600" x="248" y="339"></text>
      </svg>
    </div>
    <div class="signals">
      <div class="row"><label for="slider">Durchfluss</label><span class="chip">DEMO_ONLY.Flow</span></div>
      <div class="meter"><output id="measure" for="slider"></output> <span>l/min</span></div>
      <input id="slider" type="range" min="0" max="100" step="1" value="42">
      <div class="axis"><span>0</span><span>50</span><span>100</span></div>
      <div class="row value-title"><span>Grenzwerte</span><small id="range"></small></div>
      <div class="band"><div id="bar"></div></div>
      <div class="row graph-title"><span>Signalverlauf</span><small>Letzte Änderungen</small></div>
      <svg class="graph" viewBox="0 0 324 96" preserveAspectRatio="none" role="img" aria-label="Durchfluss von 0 bis 100 l/min, Schritt für Schritt">
        <path stroke="#375463" stroke-width=".8" fill="none" d="M0 10H324M0 48H324M0 85H324M54 0V96M108 0V96M162 0V96M216 0V96M270 0V96"/>
        <path id="curve" stroke="#56decd" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <circle id="dot" r="4" fill="#b9fff0" cx="319"/>
      </svg>
      <label class="fail"><input id="unknown" type="checkbox"> Messwert unbekannt</label>
    </div>
  </div>
  <div class="labbottom row"><div class="moves"><span>Position</span><button id="up">Oben</button><button id="down">Unten</button></div><button id="restore">Zurücksetzen</button></div>`;
  const q = id=>root.querySelector('#'+id);
  let samples;
  const y = v => 86 - .76*v;
  function paint(add=true){
    const value=q('unknown').checked?null:Number(q('slider').value);
    q('slider').disabled=value===null;
    const label=value===null?'?':value.toFixed(2).replace('.',',');
    q('measure').value=label;
    q('flow').textContent=label;
    q('reading').textContent=label;
    q('bar').style.width=(value||0)+'%';
    q('bar').style.background=value>=90?'#ff8b89':value>=70?'#ffc775':'#63e6d3';
    q('range').textContent=value===null?'Kein Wert':value>=90?'Ab 90 · rot':value>=70?'Ab 70 · orange':'Unter 70';
    if(add)samples.push(value);
    samples=samples.slice(-31);
    q('curve').setAttribute('d',samples.map((v,i)=>v===null?'':((!i||samples[i-1]===null)?'M':'L')+(4+i*10.5)+' '+y(v)).join(' '));
    q('dot').setAttribute('cy',value===null?-8:y(value));
  }
  function position(n){
    for(let i=1;i<=2;i++){
      q('state'+i).setAttribute('fill',n===i?'#62efce':'#a2b9c9');
      q('tip'+i).setAttribute('fill',n===i?'#62efce':'#a2b9c9');
      q('led'+i).setAttribute('stroke',n===i?'#62efce':'#7994a6');
      q('led'+i).setAttribute('stroke-width',n===i?6:1.6);
      q(i===1?'up':'down').setAttribute('aria-pressed',String(n===i));
    }
  }
  function reset(){
    samples=[13,16,24,33,45,46,57,56,48,34,32,28,30,44,55,64,71,79,80,74,60,55,57,63,69,67,60,53,48,44,42];
    q('slider').value=42;q('unknown').checked=false;position(1);paint(false);
  }
  q('up').onclick=()=>position(1);q('down').onclick=()=>position(2);
  q('slider').oninput=()=>paint();q('unknown').onchange=()=>paint();q('restore').onclick=reset;
  reset();
};
