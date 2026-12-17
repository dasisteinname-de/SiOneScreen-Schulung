/* Lernmodell für den Twin. Die beiden Signalwerte bleiben beim Lösen der Bindung erhalten. */
'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const levels = ['0 · Alle', '1', '2', '3 · Service', '4', '5 · Experte'];
  const sources = ['hide', 'enable'];
  for (const id of ['profile', 'show-level', 'use-level']) {
    levels.forEach((name, i) => $(id).add(new Option(name, String(i))));
  }
  for (const id of sources) {
    $(id + '-source').add(new Option('Ohne Signal', ''));
    for (const name of sources) {
      $(id + '-source').add(new Option('@' + name.toUpperCase(), name));
    }
    for (const [value, label] of [['0', 'Aus'], ['1', 'Ein'], ['?', 'Unbekannt']]) {
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.value = value;
      radio.name = id;
      radio.id = id + '-' + value;
      radio.setAttribute('aria-label', label + ' (' + value + ')');
      const text = document.createElement('label');
      text.append(radio, value);
      $(id).append(text);
    }
  }

  function evaluate(source, level, expected) {
    const actual = Number($('profile').value);
    const reasons = [];
    if (actual < level) reasons.push('Profil ' + actual + ' liegt unter Stufe ' + level + '.');
    if (source) {
      const value = $(source).querySelector(':checked').value;
      const name = '@' + source.toUpperCase();
      if (value === '?') reasons.push(name + ' ist unbekannt.');
      else if (value !== expected) reasons.push(name + ' ist ' + value + '. Erforderlich ist ' + expected + '.');
    }
    if (reasons.length) return {ok:false, text:reasons.join(' ')};
    const checks = [];
    if (level) checks.push('Profil ' + actual + ' genügt');
    if (source) checks.push('@' + source.toUpperCase() + ' = ' + expected);
    return {ok:true, text:checks.length ? checks.join(' und ') + '.' : 'Keine zusätzliche Bedingung.'};
  }

  function showDecision(id, result, yes, no) {
    const node = $(id);
    node.dataset.ok = String(result.ok);
    node.querySelector('strong').textContent = result.ok ? yes : no;
    node.querySelector('span').textContent = result.text;
  }

  function showDetail(open) {
    $('spindle').setAttribute('aria-expanded', String(open));
    $('action').textContent = open ? 'Details schließen' : 'Details öffnen';
    $('detail').hidden = !open;
  }

  function update() {
    const visible = evaluate($('hide-source').value, Number($('show-level').value), '0');
    const enabled = evaluate($('enable-source').value, Number($('use-level').value), '1');
    if (!visible.ok && enabled.ok) {
      enabled.ok = false;
      enabled.text = 'Das Bild ist ausgeblendet.';
    }
    showDecision('visibility', visible, 'Sichtbar', 'Ausgeblendet');
    showDecision('operation', enabled, 'Bedienbar', 'Gesperrt');
    $('spindle').hidden = !visible.ok;
    $('missing').hidden = visible.ok;
    $('spindle').disabled = !enabled.ok;
    $('access-state').textContent = !visible.ok ? 'Ausgeblendet' : enabled.ok ? 'Bedienbar' : 'Nur sichtbar';
    $('access-state').dataset.ok = String(enabled.ok);
    if (!enabled.ok) showDetail(false);
  }

  function configure(example) {
    $('hide-source').value = example ? 'hide' : '';
    $('enable-source').value = example ? 'enable' : '';
    $('show-level').value = example ? '3' : '0';
    $('use-level').value = example ? '5' : '0';
    if (example) {
      $('profile').value = '3';
      $('hide-0').checked = true;
      $('enable-1').checked = true;
      showDetail(false);
    }
    update();
  }
  document.querySelector('.workshop').addEventListener('change', update);
  $('spindle').onclick = () => showDetail($('detail').hidden);
  $('reset').onclick = () => configure(true);
  $('clear').onclick = () => configure(false);
  configure(true);
})();
