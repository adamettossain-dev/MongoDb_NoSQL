// Lecture étape par étape du pipeline d’agrégation.
const pipe = one('#pipeline'),
  steps = ['Départ', '$match', '$group', '$sort', '$limit']
pipe.innerHTML = '<strong>Suivre le pipeline</strong><div class="controls">' + steps.map((x, i) =>
    '<button data-step="' + i + '">' + x + '</button>').join('') +
  '<button id="play">▶ Lire</button></div><div class="out" aria-live="polite"></div>'
const subset = cars.filter(x => x.agence === 'Rabat'),
  counts = {}
subset.forEach(x => counts[x.marque] = (counts[x.marque] || 0) + 1)
const groups = Object.entries(counts),
  ordered = [...groups].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
let timer, step = 0

function show(n) {
  step = n
  all('[data-step]').forEach((b, i) => {
    b.classList.toggle('on', i === n);
    b.setAttribute('aria-pressed', i === n)
  })
  let items = n < 2 ? (n ? subset : cars).map(x => x.modèle + ' · ' + x.agence) : (n === 2 ? groups :
    n === 3 ? ordered : ordered.slice(0, 2)).map(x => x.join(' · '))
  one('#pipeline .out').innerHTML = '<p>' + ['On part des huit voitures.',
      'On garde les quatre voitures de Rabat.', 'On compte une voiture par document pour chaque marque.',
      'Les effectifs sont égaux. Le tri alphabétique départage les marques.',
      'On garde au plus deux groupes. Les deux sont déjà présents.'
    ][n] + '</p><div class="flow">' + items.map(x => '<span class="keep">' + x + '</span>').join('') +
    '</div>'
}

function stop() {
  clearInterval(timer);
  timer = null;
  one('#play').textContent = '▶ Lire'
}
pipe.onclick = e => {
  if (e.target.hasAttribute('data-step')) {
    stop();
    show(+e.target.dataset.step)
  } else if (e.target.id === 'play') {
    if (timer) return stop();
    if (step === 4) show(0);
    e.target.textContent = 'Pause';
    timer = setInterval(() => {
      show(step + 1);
      if (step === 4) stop()
    }, 2100)
  }
}
show(0)
