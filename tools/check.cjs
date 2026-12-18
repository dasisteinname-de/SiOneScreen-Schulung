/* Offline mit Node.js und Playwright prüfen. Die Website selbst benötigt keine Pakete. */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const start = process.argv[2] || 'http://localhost/SiOneScreen-Schulung/';
const original = name => fs.readFileSync(path.join(root, 'archiv', name));
for (const row of original('SHA256SUMS').toString().trim().split(/\r?\n/)) {
  const [hash, name] = row.split(/\s+/);
  assert.equal(createHash('sha256').update(original(name)).digest('hex'), hash, name);
}

async function checkPlayer(page) {
  const tp = key => page.locator('[data-tp="' + key + '"]');
  async function checkPhoto(name) {
    await tp('photo').click();
    await page.waitForSelector('#zoom[open]');
    const photo = page.locator('#large');
    assert.equal(await photo.getAttribute('src'), 'assets/' + name + '.png');
    await photo.evaluate(image => image.decode());
    await page.keyboard.press('Escape');
    await page.waitForSelector('#zoom', {state:'hidden'});
    assert.equal(await page.getAttribute('#present', 'aria-pressed'), 'true');
  }
  await page.waitForSelector('.tp');
  assert.match(await page.textContent('.kicker'), /03.*Grundlagen/);
  assert.equal(await page.locator('[data-px=auto]').count(), 0);
  assert.equal(await tp('mode').textContent(), 'Entwurf');
  assert(await tp('flow').isDisabled());
  assert(await tp('exit').isDisabled());
  await checkPhoto('werkstatt');
  await tp('start').click();
  assert.match(await tp('start').textContent(), /Stopp/);
  assert.equal(await tp('mode').textContent(), 'Simulation');
  assert.equal(await tp('tab').textContent(), 'Ablauf');
  await checkPhoto('twin');
  await tp('flow').fill('75');
  // Pfeiltasten müssen im Präsentationsmodus den aktiven Regler bedienen.
  await tp('flow').press('ArrowRight');
  assert.equal(await tp('value').textContent(), '75,50 l/min');
  assert.equal(await tp('numeric').textContent(), '75,50');
  assert.equal(await tp('reading').textContent(), '75,50');
  assert.equal(await tp('bar').evaluate(el => el.style.width), '75.5%');
  await tp('position').click();
  assert.equal(await tp('position').textContent(), 'Unten');
  assert(await page.isVisible('[data-tp=lower].tp-on'));
  assert.equal(await tp('lower-point').getAttribute('aria-label'),'Unten aktiv');
  assert.equal(await tp('upper-point').getAttribute('aria-label'),'Oben inaktiv');
  await page.waitForFunction(() => document.querySelector('[data-tp=trend]').points.length > 1);
  await tp('start').click();
  assert.equal(await tp('mode').textContent(), 'Entwurf');
  assert.match(await tp('start').textContent(), /Twin Player/);
  await tp('start').click();
  assert.equal(await tp('flow').inputValue(), '42.5');
  assert.equal(await tp('position').textContent(), 'Oben');
  await tp('exit').click();
  assert.equal(await tp('mode').textContent(), 'Entwurf');
  assert(await tp('flow').isDisabled());
}

async function checkFeedback(page) {
  const px = key => page.locator('[data-px="' + key + '"]');
  assert.match(await page.textContent('.kicker'), /06.*Praxis/);
  assert.equal(await page.textContent('main h1'), 'Anforderung und Rückmeldung');
  assert.equal(await page.locator('main .screen, main .tp, main img').count(), 0);
  await px('auto').uncheck();
  await px('request').click();
  assert.equal(await px('wish').textContent(), 'Ein · 1');
  assert.equal(await px('actual').textContent(), 'Aus · 0');
  await px('ack').click();
  assert.equal(await px('actual').textContent(), 'Ein · 1');
  await px('lost').click();
  assert.match(await px('actualLabel').textContent(), /Veraltet/);
  assert(await px('request').isDisabled());
  await px('reset').click();
  assert(await px('auto').isChecked());
  assert.equal(await px('actual').textContent(), 'Aus · 0');
  await px('request').click();
  await px('actual').filter({hasText:'Ein · 1'}).waitFor();
}

async function checkSoftkeys(page) {
  assert.match(await page.textContent('.kicker'), /07.*Praxis/);
  const caption = page.locator('[data-px=caption]');
  const vs8 = page.locator('[data-vs="8"]');
  await vs8.click();
  assert.equal(await vs8.getAttribute('aria-pressed'), 'true');
  assert.equal(await page.textContent('[data-px=flag]'), '1');
  await vs8.click();
  assert.equal(await page.textContent('[data-px=flag]'), '0');
  await page.uncheck('[data-px=available]');
  assert(await page.isDisabled('[data-hs="3"]'));
  await page.check('[data-px=available]');
  await page.check('[data-px=subdialog]');
  await page.click('[data-hs="5"]');
  assert.equal(await caption.textContent(),'Testdialog');
  assert.match(await page.textContent('[data-hs="8"]'),/EXIT/);
  await page.click('[data-hs="8"]');
  assert.equal(await caption.textContent(),'Kühlmittel · Übersicht');
  await page.uncheck('[data-px=subdialog]');
  for (const [key, title] of [[2,'Parameter'],[4,'Historie'],[3,'Spülpistole']]) {
    await page.click('[data-hs="' + key + '"]');
    assert.equal(await caption.textContent(), title);
    assert(await vs8.isDisabled());
    await page.click('[data-hs="8"]');
    assert.equal(await caption.textContent(), 'Kühlmittel · Übersicht');
  }
  await page.click('[data-hs="8"]');
  assert.equal(await caption.textContent(), 'Simulation beendet');
  await page.click('[data-px=reset]');
  assert(await vs8.isEnabled());
}

async function checkTrend(page) {
  const tr = id => page.locator('[data-tr="'+id+'"]');
  assert.equal(await page.locator('figure.screen').count(),0);
  assert.equal(await page.locator('.trend-lab input[type="range"]:visible').count(),2);
  assert.equal(await page.locator('[data-line]').count(),2);
  assert.match(await page.getAttribute('[data-line="1"]','d'), /M.+M/);
  await page.fill('#tr-flow','83.5');
  await page.fill('#tr-amp','0');
  await page.waitForFunction(()=>document.querySelector('[data-tr=v1]').value==='83,50');
  assert.equal(await tr('v2').textContent(),'10,00');
  await tr('hold').click();
  const frozen=await tr('plot').innerHTML;
  const count=await tr('count').textContent();
  await tr('lost').check();
  await page.waitForFunction(c=>document.querySelector('[data-tr=count]').textContent!==c,count);
  assert.equal(await tr('plot').innerHTML, frozen);
  assert.equal(await tr('v1').textContent(),'83,50');
  await tr('hold').click();
  assert.equal(await tr('v1').textContent(),'?');
  assert.equal(await tr('v2').textContent(),'10,00');
  await tr('pause').click();
  const paused=await tr('count').textContent();
  await tr('lost').uncheck();
  await page.fill('#tr-flow','0');
  await page.waitForTimeout(1100);
  assert.equal(await tr('count').textContent(),paused);
  await tr('pause').click();
  assert.equal(await tr('v1').textContent(),'0,00');
  await tr('x').selectOption('FLOW');
  await tr('y1').selectOption('TEST.SINE');
  await tr('y2').selectOption('');
  assert(await tr('span').isDisabled());
  await tr('pause').click();
  const [download]=await Promise.all([page.waitForEvent('download'),tr('csv').click()]);
  assert.equal(download.suggestedFilename(),'SiOneScreen-Trend.csv');
  const csv=fs.readFileSync(await download.path(),'utf8');
  assert(csv.startsWith('\uFEFFUTC;elapsed_s;mask;new_segment;X_source;X;X_quality;Y1_source;Y1;Y1_quality;Y2_source;Y2;Y2_quality\r\n'));
  const rows=csv.trim().split('\r\n').slice(1).map(l=>l.split(';'));
  assert(rows.every(a=>a.length===13 && a[2]==='SIO_WORKSHOP'));
  assert(rows.some(a=>a[7]==='FLOW' && a[8]==='' && a[9]==='unknown' && a[12]==='ok'));
  assert(rows.some(a=>a[3]==='1' && a[7]==='FLOW' && Number(a[8])===0 && a[9]==='ok'));
  assert.deepEqual(rows.at(-1).slice(7),['TEST.SINE','10.0','ok','','','']);
  assert.equal(rows.at(-1)[4],'FLOW');
  await tr('reset').click();
  assert(await tr('span').isEnabled());
  assert.equal(await page.inputValue('#tr-amp'),'3');
  assert.equal(await tr('v1').textContent(),'42,50');
  await tr('preset').selectOption('temp');
  assert.equal(await page.locator('[data-line]').count(),4);
  assert.equal(await page.locator('.trend-lab input[type="range"]:visible').count(),4);
  await tr('TEMP_MOTOR').fill('87.5');
  await tr('lost').check();
  assert.equal(await tr('v1').textContent(),'?');
  assert.equal(await tr('v4').textContent(),'87,50');
  const [file]=await Promise.all([page.waitForEvent('download'),tr('csv').click()]);
  const temperatures=fs.readFileSync(await file.path(),'utf8').trim().split('\r\n');
  assert.match(temperatures[0],/Y4_source;Y4;Y4_quality$/);
  assert(temperatures.every(line=>line.split(';').length===19));
  assert.match(temperatures.at(-1),/TEMP_TIP;;unknown;.*TEMP_MOTOR;87.5;ok$/);
  await tr('preset').selectOption('flow');
}
async function checkSignals(page) {
  const sg = id => page.locator('[data-sg="'+id+'"]');
  await sg('example').click();
  await page.waitForSelector('#zoom[open]');
  assert.equal(await page.getAttribute('#large','src'),'assets/lokal.png');
  await page.locator('#large').evaluate(image => image.decode());
  await page.keyboard.press('Escape');
  await page.waitForSelector('#zoom', {state:'hidden'});
  assert(await sg('temperature').isDisabled());
  await sg('initial').fill('x');
  await sg('create').click();
  assert.match(await sg('hint').textContent(), /Nachkommastellen/);
  await sg('initial').fill('21,5');
  await sg('create').click();
  assert(await sg('create').isDisabled());
  await sg('source0').selectOption({index:1});
  assert.equal(await sg('value0').textContent(),'21,50 °C');
  assert.equal(await sg('value1').textContent(),'0,00 °C');
  await sg('source1').selectOption({index:1});
  await sg('wr').selectOption('2');
  await sg('temperature').fill('37.2');
  for(const field of ['value0','value1'])assert.equal(await sg(field).textContent(),'37,20 °C');
  await page.click('.sg-script summary');
  assert.match(await sg('script').textContent(),/VAL=21.5/);
  assert.equal((await sg('script').textContent()).match(/LOCAL=TEMP/g).length,2);
  await sg('wr').selectOption('3');
  assert(await sg('temperature').isDisabled());
  await sg('source1').selectOption({index:0});
  assert.equal(await sg('value1').textContent(),'0,00 °C');
  await sg('address').click();
  await sg('flow').fill('52.5');
  assert.equal(await sg('flowValue').textContent(),'52,50');
  await sg('language').selectOption('EN');
  assert.equal(await sg('caption').textContent(),'Flow');
  assert.equal(await sg('flowValue').textContent(),'52.50');
  await sg('db').click();
  assert(await sg('commit').isDisabled());
  const selection=page.locator('.sg-blocks input');
  await selection.first().check();
  await sg('commit').click();
  assert.equal(await sg('preview').textContent(),'DEF DB_KUEHLUNG_FLOW = {TYP="R2", WR=4, VAR="DB_Kuehlung.Flow"}');
  await selection.last().check();
  await sg('commit').click();
  const script=await sg('preview').textContent();
  assert.match(script,/DB_Spindel.Temperature/);
  assert.doesNotMatch(script,/Ready|VAL=/);
  const [file]=await Promise.all([page.waitForEvent('download'),sg('csv').click()]);
  assert.equal(file.suggestedFilename(),'SiOneScreen-Beispiel.csv');
  const csvData=fs.readFileSync(await file.path(),'utf8');
  assert.match(csvData,/Name;Type;Address/);
  assert.match(csvData,/DB_KUEHLUNG_FLOW;Real;DB_Kuehlung.Flow/);
  await sg('local').click();
  await sg('reset').click();
  assert.equal(await sg('value0').textContent(),'10,00 °C');
  assert(await sg('create').isEnabled());
}

async function checkElements(page,visit) {
  await visit('elemente/bmk');
  const tip=page.locator('.el-drawing text[x="92"]');
  assert.equal(await tip.count(),0);
  assert.deepEqual(await page.locator('.el-drawing circle[cx="92"][r="9"]').evaluateAll(led=>led.map(e=>e.getAttribute('fill'))),['#52e2b9','#90adbb']);
  await page.check('[name=stage][value="2"]');
  assert.deepEqual(await tip.allTextContents(),['?','?']);
  await page.selectOption('[name=tip]','1');
  assert.equal(await tip.count(),0);
  await visit('elemente/progress');
  await page.selectOption('[name=mode]','1');
  for(const [value,rgb] of [['0','70, 155, 255'],['50','163, 117, 167'],['100','255, 78, 78']]){
    await page.fill('[name=level]',value);
    assert((await page.textContent('.el-status')).includes('rgb('+rgb+')'));
  }
  await page.check('[name=missing]');
  assert.equal(await page.textContent('.el-val'),'?');
  await visit('elemente/trend');
  assert.equal(await page.locator('.el-drawing circle').count(),28);
  await page.click('[value=miss]');
  assert.equal(await page.locator('.el-drawing circle').count(),31);
  assert.match(await page.textContent('.el-status'),/Motor [?]/);
  await page.click('[value=add]');
  assert.equal(await page.locator('.el-drawing circle').count(),35);
  await visit('elemente/image');
  await page.selectOption('[name=fit]','3');
  assert.match(await page.textContent('.el-status'),/Strecken/);
  await visit('elemente/field');
  await page.selectOption('[name=radius]','1');
  assert.equal(await page.locator('.el-input').evaluate(node=>node.style.borderRadius),'0px');
  await page.selectOption('[name=border]','3');
  assert.match(await page.textContent('.el-status'),/#ffbf6a/);
  await page.check('[name=bound]');
  assert(await page.isDisabled('.el-controls [name=value]'));
  await visit('elemente/toggle');
  await page.selectOption('[name=entry]','1');
  assert.match(await page.textContent('.el-status'),/88009/);
  await page.selectOption('[name=pos]','1');
  assert.match(await page.textContent('.el-status'),/88010/);
  await page.selectOption('[name=entry]','2');
  await page.check('[name=caption]');
  assert.equal(await page.textContent('.el-canvas .el-tag'),'Position');
  assert.equal(await page.locator('.el-canvas svg[aria-label="Unten"]').count(),1);
}

async function checkProjectTree(page) {
  const find=name=>page.locator('[data-path="'+name+'"]');
  const nodes=page.locator('.sio-folders');
  assert(await page.evaluate(()=>['.sio-folders','.steps','.file-options','.quiz'].map(s=>document.querySelector(s).getBoundingClientRect().y).every((n,i,a)=>i===0||n>a[i-1])));
  await find('Werkstatt/proj/werkstatt.com').click();
  assert.match(await nodes.locator('.sf-info').textContent(),/Arbeitsdatei/);
  assert.equal(await nodes.locator('[data-path$=".png"]').count(),2);
  const path=nodes.locator('.sf-result');
  for(const [index,target] of ['Werkstatt/proj/werkstatt.com','Neu/hmi/proj/werkstatt.com','Anlage/HMI/proj/werkstatt.com','Kopie/proj/werkstatt.com'].entries()){
    await nodes.locator('.sf-paths select').selectOption({index});
    await nodes.locator('[data-action=compare]').click();
    if(index)assert.match(await path.textContent(),/Fehlt im Ziel/);
    await nodes.locator('[data-action=save]').click();
    assert((await path.textContent()).includes(target));
    assert.equal(await nodes.locator('.sf-file code').textContent(),target);
    await nodes.locator('[data-action=compare]').click();
    assert.match(await path.textContent(),/Vergleichen/);
    await nodes.locator('[data-action=save]').click();
    assert.match(await path.textContent(),/Pfad bleibt gleich/);
  }
  await nodes.locator('.sf-paths select').selectOption({index:0});
  assert(await nodes.locator('[data-action=save]').isDisabled());
  await nodes.locator('[data-tree=demo]').click();
  for(const [suffix,expected] of [['.com',5],['.txt',2],['.png',20]]) {
    assert.equal(await nodes.locator('[data-path$="'+suffix+'" i]').count(), expected);
  }
  await find('dmg_kuehlmittel_hmi/ico/ico1280/').click();
  await find('dmg_kuehlmittel_hmi/ico/ico1280/machine_head.png').click();
  assert.match(await nodes.locator('.sf-info').textContent(),/Maschinenbild/);
  await nodes.locator('[data-tree=concept]').click();
  await find('DMU75/Project/styles.json').click();
  assert.match(await nodes.locator('.sf-info').textContent(),/Konzept.*Stile/);
  assert(await find('DMU75/HMI/ico/ico1920/').isVisible());
  await nodes.locator('[data-tree=demo]').click();
  assert.equal(await nodes.locator('[data-path$=".json"]').count(),0);
  const result=page.locator('.experiment [role=status]');
  assert.match(await result.textContent(),/5 von 27/);
  await page.check('.file-options input[value="2"]');
  await page.check('.file-options input[value="20"]');
  assert.match(await result.textContent(),/27 von 27/);
}


async function checkAccess(page) {
  const button = page.locator('#spindle');
  const profile = page.locator('#profile');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1),true);
  assert(await button.isVisible() && await button.isDisabled());
  await profile.selectOption('0');
  assert(await button.isHidden());
  await profile.selectOption('3');
  assert(await button.isVisible() && await button.isDisabled());
  await profile.selectOption('5');
  await button.click();
  assert(await page.isVisible('#detail'));
  await page.check('#hide-1');
  assert(await button.isHidden() && await page.isHidden('#detail'));
  await profile.selectOption('5');
  assert(await button.isHidden());
  await page.check('[id="hide-?"]');
  assert(await button.isHidden());
  assert.match(await page.textContent('#visibility'), /unbekannt/);
  await page.check('#hide-0');
  await page.check('#enable-0');
  assert(await button.isVisible() && await button.isDisabled());
  await page.check('[id="enable-?"]');
  assert(await button.isDisabled());
  assert.match(await page.textContent('#operation'), /unbekannt/);
  await page.check('#hide-1');
  await page.click('#clear');
  await profile.selectOption('0');
  assert(await button.isVisible() && await button.isEnabled());
  for(const id of ['hide-source','enable-source'])assert.equal(await page.inputValue('#'+id),'');
  for(const id of ['show-level','use-level'])assert.equal(await page.inputValue('#'+id),'0');
  await page.selectOption('#show-level','5');
  assert(await button.isHidden() && await button.isDisabled());
  await profile.selectOption('5');
  await page.selectOption('#enable-source','hide');
  assert(await button.isVisible() && await button.isEnabled());
  await page.click('#reset');
  assert(await button.isVisible() && await button.isDisabled());
}
async function check(browser) {
  const page = await browser.newPage({ viewport: {width: 1440, height: 900} });
  page.setDefaultTimeout(4500);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => { if (r.status() >= 400) errors.push(r.status() + ' ' + r.url()); });
  page.on('requestfailed', r => errors.push('Fehler beim Laden von ' + r.url()));
  if (!process.argv[2]) {
    // Gleicher Unterpfad wie bei GitHub Pages, alle Inhalte kommen aus diesem Arbeitsverzeichnis.
    await page.route('**/*', route => {
      const url = route.request().url();
      if (!url.startsWith(start)) return route.abort();
      const file = path.resolve(root, decodeURIComponent(url.slice(start.length).split(/[?#]/)[0]) || 'index.html');
      if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) return route.abort();
      return route.fulfill({ path: file });
    });
  }
  await page.goto(start);
  const paths = await page.evaluate(() => ({
    chapters: window.sioKurs.map(p => p.id),
    items: window.SioElements.items.map(p => p.id)
  }));
  assert.equal(new Set(paths.items).size, 18);
  assert.equal(await page.textContent('.version'),'Stand 0.1.5');
  assert.deepEqual(paths.chapters.slice(2, 8), ['editor','twin','elemente','signale','rueckmeldung','softkeys']);
  assert.deepEqual(paths.chapters.slice(-2), ['diskussion','hgm']);
  assert.equal(await page.locator('.chooser a').count(), paths.chapters.length - 1);
  const menuColours = await page.locator('.chooser .symbol').evaluateAll(elements =>
    elements.map(el => [getComputedStyle(el).backgroundColor, getComputedStyle(el).color].join('/')));
  assert.equal(menuColours.length, paths.chapters.length - 1);
  assert.deepEqual([...new Set(menuColours)], ['rgb(20, 94, 96)/rgb(220, 255, 239)']);
  const visit = async route => page.evaluate(async route => {
    const hash = '#/' + route;
    if (location.hash === hash) return;
    await new Promise(resolve => {
      addEventListener('hashchange', () => resolve(), {once:true});
      location.hash = hash;
    });
  }, route);
  for (const [value, color] of [[75, 'orange'], [95, 'rot']]) {
    await page.locator('#slider').fill(String(value));
    assert.equal(await page.textContent('#flow'), value + ',00');
    assert.match(await page.textContent('#range'), new RegExp(color));
  }
  await page.check('#unknown');
  assert.equal(await page.textContent('#flow'), '?');
  assert.equal(await page.textContent('#reading'), '?');
  await page.click('#restore');
  assert.equal(await page.textContent('#flow'), '42,00');
  assert.equal(await page.textContent('#reading'), '42,00');
  await page.click('#down');
  assert.equal(await page.getAttribute('#state1','fill'),'#a2b9c9');
  assert.equal(await page.getAttribute('#state2','fill'),'#62efce');
  await page.click('#present');
  await page.keyboard.press('ArrowRight');
  await page.waitForURL(/#\/einstieg$/);
  await page.waitForSelector('main .screen');
  await page.keyboard.press('ArrowLeft');
  await page.waitForURL(/#\/start$/);
  await page.waitForSelector('#lab');
  await page.keyboard.press('Escape');
  assert.equal(await page.getAttribute('#present', 'aria-pressed'), 'false');
  await page.click('#menu');
  await page.fill('#search', 'BMK LED');
  await page.click('#chapters a[href="#/elemente/bmk"]');
  await page.waitForSelector('.elab');
  await checkElements(page,visit);
  await visit('signale');
  await checkSignals(page);
  await visit('editor');
  await page.click('#present');
  await page.keyboard.press('ArrowRight');
  await page.waitForURL(/#\/twin$/);
  await checkPlayer(page);
  await page.keyboard.press('Escape');
  await page.click('main a[href="#/softkeys"]');
  await page.waitForSelector('[data-vs="8"]');
  await checkSoftkeys(page);
  await page.fill('#search', '06');
  await page.click('#chapters a[href="#/rueckmeldung"]');
  await page.waitForSelector('[data-px=auto]');
  await checkFeedback(page);
  await visit('trend');
  await checkTrend(page);
  await visit('export');
  await checkProjectTree(page);
  for (const width of [1440, 1024, 390, 320]) {
    await page.setViewportSize({width, height: 840});
    for (const route of [...paths.chapters, ...paths.items.map(id => 'elemente/' + id)]) {
      await visit(route);
      const issues = await page.evaluate(() => {
        const list = [];
        if (document.documentElement.scrollWidth > innerWidth + 1) list.push('Seite zu breit');
        if (!document.querySelector('main h1')) list.push('Überschrift fehlt');
        if (['#/softkeys','#/twin'].includes(location.hash)) {
          const twin = location.hash === '#/twin';
          const mask = document.querySelector(twin ? '.tp-work' : '.px-mask').getBoundingClientRect();
          for (const side of ['hs','vs']) {
            const keys = document.querySelectorAll(twin ? '.tp-' + side + ' > *' : '[data-' + side + ']');
            const row = side === 'hs';
            if (keys.length !== 8) list.push(side + ' unvollständig');
            let end = 0;
            keys.forEach((key, i) => {
              const rect = key.getBoundingClientRect();
              const name = side.toUpperCase() + (i + 1);
              if (!key.innerText.startsWith(name) || !rect.width || !rect.height ||
                  (row ? rect.top < mask.bottom - 1 : rect.left < mask.right - 1) ||
                  (row ? rect.left : rect.top) < end - 1) list.push(name + ' falsch angeordnet');
              end = row ? rect.right : rect.bottom;
            });
          }
        }
        const el = document.querySelector('.elab');
        if (location.hash.startsWith('#/elemente/') && el?.querySelector('[aria-current]')?.hash !== location.hash)
          list.push('Falsches Element');
        if (el) el.querySelector('.el-reset').click();
        const q = document.querySelector('.quiz');
        if (q) {
          const answers = [...q.querySelectorAll('button')];
          if (answers.filter(b => {b.click();return b.dataset.result==='right';}).length !== 1)
            list.push('Antworten prüfen');
        }
        return list;
      });
      if (issues.length) errors.push([width, route, ...issues]);
    }
  }
  await visit('hgm/diagnose');
  const selectedPhoto = page.locator('.hg-frames img:visible');
  for(const n of [143,141,142,144,145,'off']){
    await page.click('label[for="hg-'+n+'"]');
    assert.equal(await selectedPhoto.getAttribute('src'), 'assets/hgm/diagnose-'+(n==='off'?0:n)+'.webp');
    await selectedPhoto.evaluate(img=>img.decode());
  }
  for(const [button,picture] of [['old','entwurf'],['new','horizontal']]){
    await page.click('label[for="hg-'+button+'"]');
    assert.equal(await page.locator('.hg-comparison a:visible').getAttribute('href'),'assets/hgm/'+picture+'.webp');
  }
  for(const view of ['fahrt','film']){
    await page.click('.hg-select [data-view="'+view+'"]');
    await page.waitForSelector('.hg-stage video[src="assets/hgm/'+view+'.mp4"]');
  }
  await visit('diskussion');
  const entries = page.locator('.study');
  const pages = await entries.evaluateAll(nodes => nodes.map(n => n.href));
  assert.equal(new Set(pages).size, 5);
  assert(!pages.some(link => link.includes('navigation.html')));
  const back = page.locator('a.sio-return[href="../index.html#/diskussion"]');
  async function checkReturn() {
    // Ein Klick scrollt automatisch. Sichtbarkeit deshalb zuerst prüfen.
    assert(await back.isVisible(), page.url());
    assert(await back.evaluate(link => {
      const r = link.getBoundingClientRect();
      return r.top >= 0 && r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight &&
        link.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2));
    }), 'Rückweg verdeckt oder außerhalb des Fensters · ' + page.url());
  }
  async function returnFrom(model) {
    await checkReturn();
    await model.locator('main').evaluate(el =>
      window.scrollTo({top: el.ownerDocument.documentElement.scrollHeight, behavior: 'instant'}));
    await checkReturn();
    await back.click();
    await page.waitForURL(/#\/diskussion$/);
    await entries.first().waitFor();
    assert.equal(await entries.count(), 5);
  }
  async function checkGerman(url) {
    await page.waitForURL(url);
    await page.locator(url.endsWith('/touch-labor.html') ? 'html[lang=de] #stepTitle' : 'html[lang=de] main h1').waitFor();
    assert.doesNotMatch(await page.locator('body').innerText(), /\p{Script=Cyrillic}/u);
    assert(await page.locator('main button:enabled').count());
    assert(await page.locator('.sio-language').isVisible());
  }
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({width, height: 780});
    for (const [i,url] of pages.entries()) {
      await entries.nth(i).click();
      await checkGerman(url);
      if(url.endsWith('/touch-labor.html')) {
        assert.equal(await page.locator('#steps button').count(),8);
        assert.equal(await page.locator('#pad').evaluate(e => getComputedStyle(e).touchAction),'none');
        assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1));
        await page.locator('#lang').click();
        assert.equal(await page.getAttribute('html','lang'),'ru');
        await page.locator('#lang').click();
        await returnFrom(page);
        continue;
      }
      if(url.endsWith('/zugriff.html')) {
        await checkAccess(page);
        await returnFrom(page);
        continue;
      }
      const original=await page.locator('a.sio-language').evaluate(link=>link.href);
      await returnFrom(page);
      await entries.nth(i).click();
      await page.locator('a.sio-language').click();
      await page.waitForURL(original);
      const model = page.frameLocator('iframe[src*="originale/"]');
      await model.locator('html[lang=ru] main h1').waitFor();
      assert(await model.locator('button:enabled').count());
      await returnFrom(model);
      if (width === 1440) {
        // Alte URLs und der Sprachwechsel im Archiv müssen beide auf Deutsch führen.
        await page.goto(original);
        await page.locator('a.sio-language').click();
        await checkGerman(url);
        await page.goto(original.split('?')[0]);
        await checkGerman(url);
        await returnFrom(page);
      }
    }
  }
  await page.goto(new URL('diskussion/navigation.html#bild', start).href);
  await page.waitForURL(/#\/softkeys$/);
  await page.waitForSelector('[data-vs="8"]');
  assert.deepEqual(errors, []);
  console.log('OK · ' + paths.chapters.length + ' Kursseiten · 18 Elemente · 4 Breiten · lokale Variable/DB · Trend/CSV · Zielordner und Projektbaum · Zugriff und Profile · 3 Entwürfe und 3 Originale');
}
(async () => {
  const browser = await chromium.launch({executablePath: process.env.CHROMIUM || undefined});
  try { await check(browser); } finally { await browser.close(); }
})().catch(err => {console.error(err);process.exitCode = 1;});
