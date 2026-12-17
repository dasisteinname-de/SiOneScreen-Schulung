/* Offline-Übung mit den Spalten des lokalen Trend-Exports aus SiOneScreen 0.1.5. */
'use strict';
window.sioTrend = root => {
  const sources = '<option value="FLOW">FLOW</option><option value="TEST.SINE">Testsignal · Sinus</option>';
  const temps = [
    ['TEMP_TIP','Spindelspitze',26], ['TEMP_MID','Spindelmitte',39],
    ['TEMP_HEAD','Spindelkopf',58], ['TEMP_MOTOR','Motor',77]
  ];
  const tempSources = temps.map(([key,name])=>'<option value="'+key+'">'+name+'</option>').join('');
  const channels = [1,2,3,4], colors = ['#55e3cf','#ffc16a','#8caeff','#ed86c4'];
  let four=false;
  root.innerHTML = `
    <div class="trend-lab">
      <div class="tr-top"><strong>Trend / XY</strong><span data-tr="state"></span><label>Neustart mit <select data-tr="preset">
        <option value="flow">FLOW und Sinus</option><option value="temp">Vier Temperaturen</option>
      </select></label><small>Offline</small></div>
      <div class="tr-channels">
        ${channels.map(i=>'<label><b>Y'+i+'</b><select data-tr="y'+i+'"></select><output data-tr="v'+i+'"></output></label>').join('')}
        <label><b>X</b><select data-tr="x"></select></label>
      </div>
      <div class="tr-chart">
        <svg data-tr="plot" role="img" aria-label="Messkurven von Y1 und Y2" tabindex="0"></svg>
        <div class="tr-tooltip" hidden></div>
      </div>
      <div class="tr-sliders" data-tr="flowpanel">
        <label>FLOW <output data-tr="flowvalue" for="tr-flow"></output>
          <input type="range" min="0" max="100" step="0.5" id="tr-flow" value="42.5">
        </label>
        <label>Sinus · Amplitude <output data-tr="ampvalue" for="tr-amp"></output>
          <input type="range" min="0" max="10" step=".1" value="3" id="tr-amp">
        </label>
      </div>
      <div class="tr-sliders" data-tr="temppanel" hidden>
        ${temps.map(([key,name])=>'<label>'+name+' <output data-tr="'+key+'-value" for="tr-'+key+'"></output>'+
          '<input type="range" min="0" max="100" step="0.5" id="tr-'+key+'" data-tr="'+key+'"></label>').join('')}
      </div>
      <div class="tr-tools">
        <label><input type="checkbox" data-tr="lost"><span data-tr="fail"></span></label>
        <select data-tr="span" aria-label="Zeitfenster">${[10,30,60,120,300,600].map(n=>'<option value="'+n+'">'+n+' s</option>').join('')}</select>
        <button data-tr="hold">Bild halten</button><button data-tr="pause">Pause</button>
        <button data-tr="reset">Neustart</button><button data-tr="csv">CSV speichern…</button>
      </div>
      <div class="tr-bottom"><span data-tr="count"></span><span data-tr="note" role="status"></span></div>
    </div>`;
  const q = key => root.querySelector('[data-tr="'+key+'"]');
  const chart=q('plot'), tooltip=root.querySelector('.tr-tooltip');
  const flow=root.querySelector('#tr-flow'), amplitude=root.querySelector('#tr-amp');
  const fmt = n => n == null ? '?' : n.toFixed(2).replace('.',',');
  const axisText = n => String(Number(n.toFixed(1))).replace('.',',');
  const cap=600;
  let history, hold, paused, zero, began, timer, segment, cursor;
  let coordinates = [];
  function sourceValues(t, value) {
    if(four) {
      const current = {elapsed_s:t};
      temps.forEach(([key],i)=>{
        const warmup = t<30 ? 6*Math.sin((t-30)*(.2+i*.05)) : 0;
        current[key] = i===0 && value==null ? null : Number((+q(key).value+warmup).toFixed(1));
      });
      return current;
    }
    return {elapsed_s:t, FLOW:value, 'TEST.SINE':10 + Number(amplitude.value) * (Math.sin(.65*t) + Math.sin(1.72*t)/3)};
  }
  function record(t, value, split=false){
    const inputs=sourceValues(t,value);
    const cols=[q('x').value, ...channels.slice(0,four?4:2).map(i=>q('y'+i).value)];
    const previous=history.at(-1);
    const s={time:t, utc:new Date(zero+t*1000).toISOString().replace('Z','+00:00'),
      segment, split:split || !previous || previous.segment!==segment || t-previous.time>1.6,
      cols, values:cols.map(k=>inputs[k])};
    history.push(s);
    if(history.length>cap) history.shift();
  }
  function sample(split=false) {
    if (paused) return;
    const t=30 + (performance.now()-began)/1000;
    record(t, q('lost').checked ? null : Number(flow.value),split);
    update();
  }
  function range(list) {
    if (!list.length) return [0,1];
    const min=Math.min(...list),max=Math.max(...list);
    const d=(max-min)*.1 || Math.max(.5,Math.abs(max)*.1);
    return [min-d,max+d];
  }
  function inspect(i) {
    cursor=i;
    const pt=coordinates[i];
    tooltip.hidden=!pt;
    const cross=chart.querySelector('.tr-cross');
    if(!cross) return;
    cross.setAttribute('visibility',pt?'visible':'hidden');
    if(!pt)return;
    cross.setAttribute('x1',pt.x);
    cross.setAttribute('x2',pt.x);
    tooltip.style.left=pt.x > chart.clientWidth*.55 ? '9%' : 'auto';
    tooltip.style.right=pt.x > chart.clientWidth*.55 ? 'auto' : '3%';
    tooltip.textContent=pt.values.map((v,j)=>pt.cols[j]?(j?'Y'+j:'X')+' '+fmt(v):'').filter(Boolean).join('　');
  }
  function plot(){
    const w=chart.clientWidth, h=chart.clientHeight;
    if(!w || !h)return;
    const left=w<470?39:55, right=w-16, top=15, bottom=h-29;
    const rows=hold||history.filter(r=>r.segment===segment);
    const timed=q('x').value==='elapsed_s', span=Number(q('span').value);
    const end=Math.max(span,rows.at(-1)?.time||0);
    const visible=timed?rows.filter(r=>r.time>=end-span):rows;
    const valid=visible.filter(r=>r.values[0]!=null);
    const [x0,x1]=timed?[end-span,end]:range(valid.map(r=>r.values[0]));
    const [y0,y1]=range(valid.flatMap(r=>r.values.slice(1)).filter(v=>v!=null));
    const px=x=>left+(x-x0)/(x1-x0)*(right-left);
    const py=y=>bottom-(y-y0)/(y1-y0)*(bottom-top);
    const lines=[], labels=[];
    const divisions=w<470?3:6;
    for(let i=0;i<=divisions;i++){
      const n=x0+(x1-x0)*i/divisions, x=px(n);
      lines.push('M'+x+' '+top+'V'+bottom);
      labels.push('<text x="'+x+'" y="'+(bottom+20)+'" text-anchor="'+(i===divisions?'end':i?'middle':'start')+'">'+axisText(n)+'</text>');
    }
    for(let i=0;i<=4;i++){
      const n=y0+(y1-y0)*i/4, y=py(n);
      lines.push('M'+left+' '+y+'H'+right);
      labels.push('<text x="'+(left-7)+'" y="'+(y+4)+'" text-anchor="end">'+axisText(n)+'</text>');
    }
    const svg=['<path d="'+lines.join('')+'" stroke="#354e5c" fill="none"/>',
      '<g fill="#b5cbd6" font-size="'+(w<470?11:13)+'">'+labels.join('')+'</g>'];
    for(const j of channels){
      const color=colors[j-1];
      let path='', connected=false, point;
      for(const row of visible){
        const x=row.values[0], y=row.values[j];
        if(x==null || y==null){connected=false;point=undefined;continue;}
        point='<circle cx="'+px(x)+'" cy="'+py(y)+'" r="3" fill="'+color+'"/>';
        const start=!connected || row.split;
        if(start) svg.push(point);
        path+=(start?'M':'L')+px(x)+' '+py(y);
        connected=true;
      }
      if(path)svg.push('<path data-line="'+j+'" d="'+path+'" stroke="'+color+'" fill="none" stroke-width="2.6" stroke-linejoin="round"/>');
      if(point)svg.push(point);
    }
    svg.push('<line class="tr-cross" stroke="#bfd3da" stroke-dasharray="4 4" y1="'+top+'" y2="'+bottom+'" visibility="hidden"/>');
    chart.innerHTML=svg.join('');
    coordinates=valid.map(r=>({x:px(r.values[0]),values:r.values,cols:r.cols}));
    inspect(cursor);
    const values=rows.at(-1)?.values;
    const names=['X '+q('x').value];
    for (const i of channels) {
      const source=q('y'+i).value;
      q('v'+i).value=source?fmt(values?.[i]):'–';
      if(source)names.push('Y'+i+' '+source+' '+q('v'+i).value);
    }
    chart.setAttribute('aria-label','Trend · '+names.join(' · '));
  }
  function update(){
    q('state').textContent=(paused?'Pause':'Aufnahme')+(hold?' · Standbild':'');
    q('count').textContent=history.length+' / '+cap+' Messpunkte';
    q('pause').textContent=paused?'Fortsetzen':'Pause';
    q('hold').textContent=hold?'Livebild':'Bild halten';
    q('hold').setAttribute('aria-pressed',String(!!hold));
    q('pause').setAttribute('aria-pressed',String(paused));
    q('span').disabled=q('x').value!=='elapsed_s';
    q('hold').disabled=history.at(-1)?.segment!==segment;
    q('note').textContent=paused?'Aufnahme pausiert. Fortsetzen beginnt einen neuen Abschnitt.'
      :hold?'Das Bild steht. Der Puffer zeichnet weiter auf.'
      :q('lost').checked?(four?'Spindelspitze':'FLOW')+' fehlt. Im CSV bleibt der Wert leer.':'CSV enthält alle gepufferten Messpunkte.';
    plot();
  }
  function inputs(){
    q('flowvalue').value=q('lost').checked?'?':fmt(+flow.value)+' l/min';
    q('ampvalue').value=fmt(+amplitude.value);
    flow.disabled=q('lost').checked;
    temps.forEach(([key],i)=>{
      q(key).disabled=i===0&&q('lost').checked;
      q(key+'-value').value=q(key).disabled?'?':fmt(+q(key).value)+' °C';
    });
  }
  function startTimer(){
    clearInterval(timer);
    timer=setInterval(()=>sample(),1000);
  }
  function reset(){
    four=q('preset').value==='temp';
    q('flowpanel').hidden=four;
    q('temppanel').hidden=!four;
    q('fail').textContent=four?'Ausfall Spindelspitze':'FLOW-Ausfall';
    const options=four?tempSources:sources;
    q('x').innerHTML='<option value="elapsed_s">Zeit / s</option>'+options;
    const defaults=four?temps.map(t=>t[0]):['FLOW','TEST.SINE','',''];
    for(const i of channels){
      const select=q('y'+i);
      select.closest('label').hidden=!four&&i>2;
      select.innerHTML=(i===1?'':'<option value="">Aus</option>')+options;
      select.value=defaults[i-1];
    }
    temps.forEach(([key,,initial])=>q(key).value=initial);
    flow.value=42.5;amplitude.value=3;q('span').value=30;q('lost').checked=false;
    paused=false;hold=null;cursor=null;history=[];segment=0;
    began=performance.now();zero=Date.now()-30000;
    // 30 Sekunden Übungsvorlauf mit einer gezielten Lücke in FLOW.
    for(let t=0;t<=30;t++){
      const n=42.5+22*Math.sin((t-30)*.28)+7*Math.sin((t-30)*.65);
      record(t,t>9&&t<13?null:Number(n.toFixed(2)));
    }
    inputs();update();startTimer();
  }
  function exportRows(){
    const names=four?['X','Y1','Y2','Y3','Y4']:['X','Y1','Y2'];
    const data=['UTC;elapsed_s;mask;new_segment;'+names.map(n=>n+'_source;'+n+';'+n+'_quality').join(';')];
    for(const r of history){
      const row=[r.utc,Number(r.time.toFixed(3)),four?'SIO_TEMP':'SIO_WORKSHOP',Number(r.split)];
      r.cols.forEach((source,j)=>{
        const v=r.values[j];
        if(!source)row.push('','','');
        else row.push(source,v==null?'':Number.isInteger(v)?v.toFixed(1):v,v==null?'unknown':'ok');
      });
      data.push(row.join(';'));
    }
    const url=URL.createObjectURL(new Blob(['\ufeff'+data.join('\r\n')+'\r\n'],{type:'text/csv;charset=utf-8'}));
    const a=document.createElement('a');
    a.href=url;a.download='SiOneScreen-Trend.csv';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(url),10000);
  }
  flow.oninput=amplitude.oninput=inputs;
  temps.forEach(([key])=>q(key).oninput=inputs);
  q('preset').onchange=reset;
  q('lost').onchange=()=>{inputs();sample();};
  q('reset').onclick=reset;
  q('pause').onclick=()=>{
    paused=!paused;
    if(!paused){sample(true);startTimer();}
    else {clearInterval(timer);update();}
  };
  q('hold').onclick=()=>{
    hold=hold?null:history.filter(r=>r.segment===segment);
    update();
  };
  q('csv').onclick=exportRows;
  q('span').onchange=()=>{inspect(null);plot();};
  for(const key of ['x','y1','y2','y3','y4'])q(key).onchange=()=>{
    hold=null;cursor=null;segment++;
    if(paused)update();else sample(true);
  };
  chart.onpointermove=chart.onpointerdown=e=>{
    const x=e.clientX-chart.getBoundingClientRect().left;
    if(coordinates.length)inspect(coordinates.reduce((best,p,i)=>Math.abs(p.x-x)<Math.abs(coordinates[best].x-x)?i:best,0));
  };
  chart.onpointerleave=chart.onblur=()=>inspect(null);
  chart.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key)||!coordinates.length)return;
    e.preventDefault();e.stopPropagation();
    const delta=e.key==='ArrowRight'?1:-1;
    inspect(cursor==null?coordinates.length-1:Math.max(0,Math.min(coordinates.length-1,cursor+delta)));
  };
  reset();
  const resize=new ResizeObserver(plot);
  resize.observe(chart);
  return ()=>{clearInterval(timer);resize.disconnect();};
};
