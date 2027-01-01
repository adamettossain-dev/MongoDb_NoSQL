// Simulation du tri, de skip et de limit.
const lab = one('#sortlab')
lab.innerHTML =
  '<strong>Simuler un classement sur les huit voitures</strong><div class="controls"><select aria-label="Tri"><option>Plus anciennes</option><option>Plus récentes</option><option>Plus chères</option><option>Plus louées</option></select>' +
  ['skip', 'limit'].map((t, i) => '<label>' + t + ' <select aria-label="' + t + '">' + Array.from({
      length: 8
    }, (_, k) => '<option ' + ((i ? k === 0 : k === 3) ? 'selected' : '') + '>' + (k + i) +
    '</option>').join('') + '</select></label>').join('') +
  '</div><div class="out" aria-live="polite"></div>'

function rank() {
  let [mode, k, l] = all('#sortlab select').map(v => v.selectedIndex);
  l++
  let key = ['année', 'année', 'prix', 'locations'][mode],
    dir = mode === 0 ? 1 : -1
  let sorted = [...cars].sort((a, b) => dir * (a[key] - b[key]) || a.id - b.id)
  one('#sortlab .out').innerHTML = '<div class="snippet"><pre><code>db.voitures.find().sort({ "' + key +
    '": ' + dir + ', id: 1 })\n  .skip(' + k + ').limit(' + l +
    ')</code></pre></div><div class="flow">' + sorted.map((x, i) => '<span class="' + (i < k ? 'muted' :
      i < k + l ? 'keep' : '') + '">' + x.modèle + ' · ' + x[key] + '</span>').join('') +
    '</div><p>Résultat → ' + sorted.slice(k, k + l).map(x => x.modèle).join(', ') + '</p>'
}
lab.onchange = rank;
rank()
