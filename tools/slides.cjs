/* Handout der Lernwerkstatt mit Bildern der aktuellen Modelle erzeugen. */
'use strict';
const fs = require('node:fs');
const { chromium } = require('playwright');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const site = 'https://dasisteinname-de.github.io/SiOneScreen-Schulung/';
const image = b => 'data:image/png;base64,' + b.toString('base64');
const texts = [
  ['01', 'Editor', 'Woher kommt der Messwert?', 'assets/text-id.png', '#/signale', 'Signal und Sprache testen', [
    ['VAR · Signalquelle', 'MEASURE zeigt den Durchfluss aus DEMO_ONLY.Flow. Verschieben Sie den Regler und lesen Sie den Wert ab.'],
    ['ST · Kurztext', 'Die Text-ID $88007 liefert die Beschriftung. Beim Umschalten auf EN wird aus „Durchfluss“ das Wort „Flow“.'],
    ['UT · Einheit', 'Der Wert bleibt gleich. Die Einheit l/min steht rechts daneben.']
  ]],
  ['02', 'Bibliothek', 'Was melden die beiden Sensoren?', 'elemente', '#/elemente/bmk', 'Alle 18 Elemente öffnen', [
    ['Position wechseln', 'Beide BMK-Karten lesen dieselbe Quelle. Bei 1 ist „Oben“ aktiv, bei 2 ist es „Unten“.'],
    ['Signal fehlt', 'Wählen Sie „Unbekannt“. Ein Fragezeichen signalisiert, dass sich die Position gerade nicht bestimmen lässt.']
  ]],
  ['03', 'Softkeys', 'Wohin führt die Taste „Zurück“?', 'softkeys', '#/softkeys', 'Softkeys bedienen', [
    ['HS3 · Spülpistole', 'Öffnen Sie von der Übersicht aus die Seite „Spülpistole“.'],
    ['HS8 · Zurück', 'Auf dieser Unterseite führt HS8 zur Übersicht. Dort löst dieselbe Taste EXIT aus und beendet den Twin.'],
    ['Im Skript nachsehen', 'Prüfen Sie bei PRESS das Ziel der Aktion. Die Beschriftung allein legt den Bedienweg nicht fest.']
  ]],
  ['04', 'Twin Player', 'Ist die Spülung schon eingeschaltet?', 'twin', '#/twin', 'Rückmeldung simulieren', [
    ['Anfordern', 'Schalten Sie die automatische Rückmeldung aus und wählen Sie „Ein anfordern“.'],
    ['Beobachten', 'Der Bedienwunsch ist Ein. Der gemeldete Zustand bleibt Aus, bis die Bestätigung eintrifft.'],
    ['Bestätigen und testen', 'Betätigen Sie „Bestätigen“ und dann „Ausfall“. Welche Information ist jetzt noch verlässlich?']
  ]],
  ['05', 'Trend und CSV', 'Was bedeutet die Lücke in der Kurve?', 'assets/trend.png', '#/trend', 'Trend und CSV öffnen', [
    ['Y1 · Durchfluss', 'Zwischen den Punkten 9 und 13 fehlen Messwerte. Für diesen Zeitraum ist der Durchfluss unbekannt.'],
    ['Y2 · Vergleichskanal', 'Das orange Testsignal läuft weiter. Die Aufzeichnung war also aktiv.'],
    ['Messreihe sichern', 'Für eine ruhige Ansicht „Bild halten“ wählen. Vor dem Schließen über „CSV speichern…“ beide Kanäle sichern.']
  ]],
  ['06', 'Diskussion · Entwurf', 'Wo lässt sich die Temperatur sicher ablesen?', 'dual', 'diskussion/doppelanzeige.html', 'BMK-Entwurf vergleichen', [
    ['Aufgabe', 'Welche Temperatur hat der Motor? Finden Sie den Wert zuerst auf der BMK-Karte und dann direkt an der Spindel.'],
    ['Doppelte Anzeige', 'Blenden Sie die Werte am Messpunkt aus und wieder ein. Wo hilft die zusätzliche Zahl? Wo verdeckt sie die Zeichnung?'],
    ['Weitere Entwürfe', '<a href="'+site+'diskussion/linien.html">Linienführung</a>　 <a href="'+site+'diskussion/stile.html">Farbstile</a>']
  ]],
  ['07', 'Diskussion · Entwurf', 'Sechs Wege zur selben Sensorseite', 'nav', 'diskussion/navigation.html#bild', 'Sechs Varianten vergleichen', [
    ['Gleiche Aufgabe', 'Öffnen Sie „Kühlmittel“ und dort „Sensoren“. Probieren Sie den Weg in jeder der sechs Varianten aus.'],
    ['Im Team vergleichen', 'Bei welcher Variante erkennen Sie sofort, wo Sie sind? Zählen Sie auch die Klicks für Korrekturen.'],
    ['Entscheidung', 'Welchen Weg würden Sie einem neuen Kollegen beim ersten Serviceeinsatz zeigen?']
  ]]
];

async function render(browser) {
  const page = await browser.newPage({viewport:{width:1440,height:940},deviceScaleFactor:1});
  await page.route('**/*', route => {
    const url = route.request().url();
    if (!url.startsWith(site)) return route.abort();
    const file = path.resolve(root, decodeURIComponent(url.slice(site.length).split(/[?#]/)[0]) || 'index.html');
    if (!file.startsWith(root + path.sep)) return route.abort();
    return route.fulfill({ path: file });
  });
  const pics = {};
  async function grab(name, selector) {
    pics[name] = image(await page.locator(selector).screenshot({animations:'disabled'}));
  }
  await page.goto(site);
  await grab('front','#lab');
  await page.goto(site+'#/elemente/bmk');
  await grab('elemente','.el-demo');
  await page.goto(site+'#/twin');
  await page.uncheck('[data-px=auto]');
  await page.click('[data-px=request]');
  await grab('twin','.praxis');
  await page.goto(site+'#/softkeys');
  await page.waitForSelector('[data-px=available]');
  await grab('softkeys','.praxis');
  await page.goto(site+'diskussion/doppelanzeige.html');
  await grab('dual','.scene');
  await page.goto(site+'diskussion/navigation.html#bild');
  await grab('nav','#sim');
  await grab('variants','#variants');
  const brand = '<img width="35" height="35" src="data:image/svg+xml;base64,' +
      fs.readFileSync(path.join(root,'assets','logo.svg')).toString('base64') + '">SiOneScreen';
  const header = (num,topic) => '<header><a href="'+site+'">'+brand+'</a><b>'+topic+
      '</b><span>'+num+'　/　07</span></header>';
  const footer = (href,label) => '<footer><a class="open" href="'+site+href+'">'+label+
      '　↗</a><a href="'+site+'">dasisteinname-de.github.io/SiOneScreen-Schulung/</a></footer>';
  const slides = texts.map(([num,topic,title,file,href,action,points]) => {
    const src = pics[file] || image(fs.readFileSync(path.join(root,file)));
    return '<section class="'+(file==='elemente'?'wide ':'')+'slide'+num+'">'+header(num,topic)+
      '<h2>'+title+'</h2><main><figure>'+(file==='nav'?'<img src="'+pics.variants+'">':'')+
      '<img src="'+src+'"></figure><aside>'+points.map(([head,info])=>
        '<div><strong>'+head+'</strong><p>'+info+'</p></div>').join('')+
      '</aside></main>'+footer(href,action)+'</section>';
  }).join('');
  await page.goto('about:blank');
  await page.setContent(`<!doctype html><html lang="de"><head><meta charset="utf-8">
  <title>SiOneScreen · Easy Screen für den Service</title><style>
    @page{size:1440px 810px;margin:0}
    *{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
    body,h1,h2,p,figure{margin:0}body{font-family:Arial,sans-serif;color:#21302e}
    section{background:#f6f8f4;width:1440px;height:810px;break-after:page;padding:0 62px;display:grid;grid-template-rows:83px 106px 1fr 96px}
    section:last-child{break-after:auto}
    a{color:#006956;text-underline-offset:5px}
    header,header a,footer{display:flex;align-items:center}
    header,footer{border-bottom:1px solid #c9d6cb;gap:26px}
    header a{gap:12px;font-size:23px;font-weight:bold}
    footer{border-top:1px solid #c9d6cb;border-bottom:none;justify-content:space-between;font-size:17px}
    header a,footer a{text-decoration:none;color:inherit}
    header b,header span,.eyebrow{letter-spacing:2px;text-transform:uppercase;font-size:16px}
    header b{color:#4a665a}header span{margin-left:auto}
    h2{font-size:52px;align-self:center;letter-spacing:-1.6px}
    main{min-height:0;display:grid;align-items:center;gap:54px;grid-template-columns:800px 1fr;padding-bottom:22px}
    figure{display:flex;flex-direction:column;align-items:center;gap:18px}
    figure img{max-width:100%;max-height:490px;border-radius:10px}
    aside{display:grid;gap:28px}strong{font-size:25px}p{font-size:23px;line-height:1.35;color:#465551;margin-top:8px}
    .wide main{grid-template-columns:1fr;gap:20px}.wide figure img{max-height:314px}
    .wide aside{grid-template-columns:1fr 1fr;gap:58px}.slide06 main{grid-template-columns:730px 1fr}
    .open{padding:16px 24px;background:#1f463a;color:#ecffb7;font-weight:bold;border-radius:7px;font-size:21px}
    .cover{grid-template-rows:83px 1fr 96px;background:#142b36;color:white}
    .cover header,.cover footer{border-color:#3a525c}.cover header b,.eyebrow,.cover h1 span{color:#6be3d3}
    .cover main{padding-bottom:0;grid-template-columns:1fr 718px;gap:35px}
    .cover h1{font-size:79px;letter-spacing:-3px;line-height:1.04;margin:27px 0}
    .cover p{font-size:27px;color:#dfedea;max-width:490px}
    .cover figure img{max-height:559px;border:1px solid #426070;border-radius:12px}
    .cover .open{background:#cbec7e;color:#132b27}
  </style></head><body>
    <section class="cover">${header('00','Lernwerkstatt · Version 0.1.3')}
    <main><div><b class="eyebrow">SINUMERIK</b><h1>Easy Screen<br><span>für den Service</span></h1>
    <p>Eine Maske bearbeiten, Signale prüfen und Bedienwege vergleichen. Alle Übungen laufen mit lokalen Testdaten.</p></div>
    <figure><img src="${pics.front}"></figure></main>${footer('','Lernwerkstatt starten')}</section>
    ${slides}</body></html>`);
  await page.evaluate(() => Promise.all(Array.from(document.images, i => i.decode())));
  const overflow = await page.evaluate(() => [...document.querySelectorAll('section')].filter(s =>
    s.scrollHeight > 810 || s.scrollWidth > 1440 ||
    s.querySelector('main').scrollHeight > s.querySelector('main').clientHeight + 1
  ).map(s=>s.className));
  assert.deepEqual(overflow, []);
  fs.mkdirSync(path.join(root,'docs'),{recursive:true});
  await page.pdf({path:path.join(root,'docs','SiOneScreen-Schulung.pdf'),printBackground:true,preferCSSPageSize:true});
}
(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM || undefined});
  try { await render(browser); } finally { await browser.close(); }
})().catch(err => {console.error(err);process.exitCode = 1;});
