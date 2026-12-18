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
  ['01', 'Twin Player', 'Wie starte und stoppe ich die Simulation?', 'assets/twin.png', '#/twin', 'Twin Player ausprobieren', [
    ['Werkstatt öffnen', 'Im Menü „…“ die Übungsmaske „Werkstatt · BMK, Regler, Trend“ wählen.'],
    ['Twin Player starten', 'Oben rechts „Twin Player“ anklicken oder im Editor F5 drücken. In der Simulation den Regler ziehen und die Kurve beobachten.'],
    ['Zum Entwurf zurückkehren', 'Im Bild aus 0.1.4 läuft der Twin. Oben rechts auf „Stopp“ klicken oder erneut F5 drücken.']
  ]],
  ['02', 'Interface Editor', 'Wie verbinden Sie zwei Felder ohne PLC?', 'signals', '#/signale', 'Lokale Variable anlegen', [
    ['Variable anlegen', 'Unter „Signale“ den Interface Editor öffnen. TEMP als lokale Variable mit Typ R2 und Startwert 21,5 anlegen.'],
    ['Beide Felder zuordnen', 'Für jedes Feld @TEMP als Quelle wählen. WR 2 erlaubt die Eingabe, WR 1 und WR 3 erlauben nur Lesen.'],
    ['Im Twin prüfen', 'Im ersten Feld 37,2 eingeben. Die zweite Anzeige folgt. Diese lokale Zuordnung gilt für Editor und Twin.']
  ]],
  ['03', 'Bibliothek', 'Was melden die beiden Sensoren?', 'elemente', '#/elemente/bmk', 'Alle 18 Elemente öffnen', [
    ['Position wechseln', 'Bei 1 ist „Oben“ aktiv, bei 2 „Unten“. Vergleichen Sie die LED der Karte mit dem Zustand am Messpunkt.'],
    ['Signal fehlt', 'Wählen Sie „Unbekannt“. Beide Messpunkte zeigen ein Fragezeichen. Mit „Nur Punkt“ entfällt die Anzeige am Sensor.']
  ]],
  ['04', 'Anforderung und Rückmeldung', 'Ist die Spülung schon eingeschaltet?', 'feedback', '#/rueckmeldung', 'Rückmeldung simulieren', [
    ['Anfordern', 'Schalten Sie die automatische Rückmeldung aus und wählen Sie „Ein anfordern“.'],
    ['Beobachten', 'Der Bedienwunsch ist Ein. Der gemeldete Zustand bleibt Aus, bis die Bestätigung eintrifft.'],
    ['Bestätigen und testen', 'Betätigen Sie „Bestätigen“ und dann „Ausfall“. Welche Information ist jetzt noch verlässlich?']
  ]],
  ['05', 'Softkeys', 'Acht Tasten unten, acht Tasten rechts', 'softkeys', '#/softkeys', 'Softkeys bedienen', [
    ['VS1–VS8 · rechts', 'Zählen Sie von oben nach unten. Schalten Sie in der Kühlmittelübersicht mit VS8 die Unterdrückung ein und wieder aus.'],
    ['HS1–HS8 · unten', 'Zählen Sie von links nach rechts. Öffnen Sie mit HS3 die Seite „Spülpistole“.'],
    ['HS8 · Zurück', 'HS8 führt von dort zur Übersicht. Hier löst ein zweiter Druck auf HS8 den Befehl EXIT aus und beendet den Twin.']
  ]],
  ['06', 'Trend und CSV', 'Was bedeutet die Lücke in der Kurve?', 'trend', '#/trend', 'Trend und CSV öffnen', [
    ['Y1 · Durchfluss', 'Zwischen den Punkten 9 und 13 fehlen Messwerte. Für diesen Zeitraum ist der Durchfluss unbekannt.'],
    ['Y2 · Vergleichskanal', 'Das orange Testsignal läuft weiter. Die Aufzeichnung war also aktiv.'],
    ['Messreihe sichern', 'Für eine ruhige Ansicht „Bild halten“ wählen. Vor dem Schließen über „CSV speichern…“ beide Kanäle sichern.']
  ]],
  ['07', 'Speichern und Export', 'Wo landen die Änderungen an der Werkstatt?', 'folders', '#/export', 'Pfad im Projektbaum prüfen', [
    ['Speichern', 'Eine Arbeitskopie anlegen und werkstatt.com öffnen. Strg + S speichert Änderungen am selben Ort.'],
    ['Vergleichen', '„Zielordner“ legt das Speicherziel fest. Mit „Anderen Ordner vergleichen …“ prüfen Sie ein weiteres Verzeichnis.'],
    ['Exportieren', 'Ein neues Paket mit proj und den benötigten Dateien in lng und ico erstellen. Vorher die Dateiliste prüfen.']
  ]],
  ['08', 'Diskussion · BMK LED', 'Wo lässt sich die Temperatur sicher ablesen?', 'dual', 'diskussion/doppelanzeige.html', 'Doppelanzeige ausprobieren', [
    ['Aufgabe', 'Welche Temperatur hat der Motor? Finden Sie den Wert zuerst auf der BMK-Karte und dann direkt an der Spindel.'],
    ['Doppelte Anzeige', 'Blenden Sie die Werte am Messpunkt aus und wieder ein. Wo hilft die zusätzliche Zahl? Wo verdeckt sie die Zeichnung?'],
    ['Weitere Modelle', '<a href="'+site+'diskussion/linien.html">Linienführung</a>　 <a href="'+site+'diskussion/stile.html">Farbstile</a>']
  ]],
  ['09', 'Zugriff im Twin', 'Warum ist das Spindelbild gesperrt?', 'access', 'diskussion/zugriff.html', 'Profil und Signale testen', [
    ['Profil wechseln', 'Das Bild ist ab Stufe 3 sichtbar. Wechseln Sie auf 5 · Experte und öffnen Sie die Details.'],
    ['Signale prüfen', 'Bei @ENABLE = 0 bleibt das Bild gesperrt. Mit @HIDE = 1 verschwindet es. Testen Sie auch unbekannte Werte.'],
    ['Wirkung einordnen', 'Die Simulation verwendet lokale Profile. Prüfen Sie die tatsächlichen Rechte in Operate gesondert.']
  ]],
  ['10', 'HGM · Chronik · Preview 0.1.9', 'Wo meldet der Twin Fehler 143?', 'hgm', '#/hgm', 'Film und Diagnose öffnen', [
    ['Ein Tag Entwicklung', 'Acht Bilder in einer COM-Datei waren der Anfang. Im 3D-Modell fährt der Greifer vom Hauptmagazin zum HGM 1.'],
    ['Beladeplatz', 'Fehler 143 markiert den dritten Zylinder. Beide Endlagen sind gleichzeitig aktiv.'],
    ['Selbst ausprobieren', 'Im Kapitel „Fehler testen“ zwischen 141 und 145 wechseln. Alle Aufnahmen stammen aus dem lokalen Twin.']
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
  const pics = {hgm:'data:image/webp;base64,'+fs.readFileSync(path.join(root,'assets/hgm/diagnose-143.webp')).toString('base64')};
  async function grab(name, selector) {
    pics[name] = image(await page.locator(selector).screenshot({animations:'disabled'}));
  }
  await page.goto(site);
  await grab('front','#lab');
  await page.goto(site+'#/signale');
  await page.click('[data-sg=create]');
  for (const id of ['source0','source1','wr']) {
    await page.selectOption('[data-sg='+id+']',{index:1});
  }
  await page.fill('[data-sg=temperature]','37.2');
  await grab('signals','.sg');
  await page.goto(site+'#/elemente/bmk');
  await grab('elemente','.el-demo');
  await page.goto(site+'#/rueckmeldung');
  await page.uncheck('[data-px=auto]');
  await page.click('[data-px=request]');
  await grab('feedback','.praxis');
  await page.goto(site+'#/softkeys');
  await page.waitForSelector('[data-vs="8"]');
  await grab('softkeys','.px-screen');
  await page.goto(site+'#/trend');
  await grab('trend','.trend-lab');
  await page.goto(site+'#/export');
  await page.click('[data-path="Werkstatt/proj/werkstatt.com"]');
  await page.click('[data-action=save]');
  await grab('folders','.sio-folders');
  await page.goto(site+'diskussion/doppelanzeige.html');
  await grab('dual','.scene');
  await page.goto(site+'diskussion/zugriff.html');
  await grab('access','.workshop');
  const brand = '<img width="35" height="35" src="data:image/svg+xml;base64,' +
      fs.readFileSync(path.join(root,'assets','logo.svg')).toString('base64') + '">SiOneScreen';
  const header = (num,topic) => '<header><a href="'+site+'">'+brand+'</a><b>'+topic+
      '</b><span>'+num+'　/　'+String(texts.length).padStart(2,'0')+'</span></header>';
  const footer = (href,label) => '<footer><a class="open" href="'+site+href+'">'+label+
      '　↗</a><a href="'+site+'">dasisteinname-de.github.io/SiOneScreen-Schulung/</a></footer>';
  const slides = texts.map(([num,topic,title,file,href,action,points]) => {
    const src = pics[file] || image(fs.readFileSync(path.join(root,file)));
    return '<section class="'+(file==='elemente'?'wide ':'')+'slide'+num+'">'+header(num,topic)+
      '<h2>'+title+'</h2><main><figure>'+
      '<img src="'+src+'"></figure><aside>'+points.map(([head,info])=>
        '<div><strong>'+head+'</strong><p>'+info+'</p></div>').join('')+
      '</aside></main>'+footer(href,action)+'</section>';
  }).join('');
  await page.goto('about:blank');
  await page.setContent(`<!doctype html><html lang="de"><head><meta charset="utf-8">
  <title>SiOneScreen · Easy Screen für den Service</title><style>
    @page{size:1440px 810px;margin:0}
    *{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
    body,h1,h2,p,figure{margin:0}body{font-family:Arial,sans-serif;color:#20323b}
    section{background:#f5f8f9;width:1440px;height:810px;break-after:page;padding:0 62px;display:grid;grid-template-rows:83px 106px 1fr 96px}
    section:last-child{break-after:auto}
    a{color:#145e60;text-underline-offset:5px}
    header,header a,footer{display:flex;align-items:center}
    header,footer{border-bottom:1px solid #d5e2e4;gap:26px}
    header a{gap:12px;font-size:23px;font-weight:bold}
    footer{border-top:1px solid #d5e2e4;border-bottom:none;justify-content:space-between;font-size:17px}
    header a,footer a{text-decoration:none;color:inherit}
    header b,header span,.eyebrow{letter-spacing:2px;text-transform:uppercase;font-size:16px}
    header b{color:#145e60}header span{margin-left:auto}
    h2{font-size:52px;align-self:center;letter-spacing:-1.6px}
    main{min-height:0;display:grid;align-items:center;gap:54px;grid-template-columns:800px 1fr;padding-bottom:22px}
    figure{display:flex;flex-direction:column;align-items:center;gap:18px}
    figure img{max-width:100%;max-height:490px;border-radius:10px}
    aside{display:grid;gap:28px}strong{font-size:25px}p{font-size:23px;line-height:1.35;color:#425c65;margin-top:8px}
    .wide main{grid-template-columns:1fr;gap:20px}.wide figure img{max-height:314px}
    .wide aside{grid-template-columns:1fr 1fr;gap:58px}.slide08 main{grid-template-columns:730px 1fr}
    .open{padding:16px 24px;background:#145e60;color:#dcffef;font-weight:bold;border-radius:7px;font-size:21px}
    .cover{grid-template-rows:83px 1fr 96px;background:#142b36;color:white}
    .cover header,.cover footer{border-color:#3a525c}.cover header b,.eyebrow,.cover h1 span{color:#56e0c8}
    .cover main{padding-bottom:0;grid-template-columns:1fr 718px;gap:35px}
    .cover h1{font-size:79px;letter-spacing:-3px;line-height:1.04;margin:27px 0}
    .cover p{font-size:27px;color:#dfedea;max-width:490px}
    .cover figure img{max-height:559px;border:1px solid #426070;border-radius:12px}
    .cover .open{background:#56e0c8;color:#0a1922}
  </style></head><body>
    <section class="cover">${header('00','Lernwerkstatt · Version 0.1.5')}
    <main><div><b class="eyebrow">SINUMERIK</b><h1>Easy Screen<br><span>für den Service</span></h1>
    <p>Im Twin Player eine Maske testen, Signale prüfen und Softkeys bedienen. Alle Übungen laufen mit lokalen Testdaten.</p></div>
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
