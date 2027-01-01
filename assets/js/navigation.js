// Recherche, sommaire, suivi de lecture et impression.
const sections = all('section'),
  links = all('nav a'),
  search = one('#filter'),
  res = one('#results')

function menu(open) {
  document.body.classList.toggle('open', open);
  one('#menu').setAttribute('aria-expanded', open)
}
one('#menu').onclick = () => {
  menu(!document.body.classList.contains('open'));
  res.innerHTML = ''
}
one('#veil').onclick = () => menu(false)
const norm = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
let indexed = sections.map(s => [s, [...s.querySelectorAll('h2,h3,p,pre,tr,summary,.bar')].map(x => x
  .textContent.trim().replace(/\s+/g, ' '))])

function find() {
  res.innerHTML = '';
  let v = norm(search.value.trim());
  if (!v) return
  for (const [s, lines] of indexed) {
    let l = lines.find(t => norm(t).includes(v));
    if (!l) continue
    let from = Math.max(0, norm(l).indexOf(v) - 22)
    let a = document.createElement('a');
    a.href = '#' + s.id;
    a.innerHTML = s.id.slice(1) + ' · ' + safe(s.dataset.title) + '<small>' + (from ? '…' : '') + safe(l
      .slice(from, from + 85)) + (l.length > from + 85 ? '…' : '') + '</small>'
    a.onclick = () => {
      let target = [...s.querySelectorAll('h2,h3,p,pre,tr,summary,.bar')].find(t => norm(t.textContent)
        .includes(v));
      if (target?.closest('details')) target.closest('details').open = true;
      setTimeout(() => {
        if (target) {
          target.scrollIntoView({
            block: 'center'
          });
          if (!matchMedia('(prefers-reduced-motion: reduce)').matches) target.animate([{
            outline: '3px solid #daa335'
          }, {
            outline: '3px solid transparent'
          }], 1800)
        }
      }, 90);
      search.value = ''
    }
    res.append(a)
  }
  if (!res.children.length) res.innerHTML = '<p>Aucun résultat. Essaie « prix » ou « $sum ».</p>'
}
search.oninput = find;
search.onfocus = () => {
  menu(false);
  find()
}
document.addEventListener('click', e => {
  if (e.target !== search) res.innerHTML = '';
  if (e.target.closest('a')) menu(false)
})
document.onkeydown = e => {
  if (e.key === 'Escape') {
    menu(false);
    res.innerHTML = '';
    search.blur()
  }
  if (e.key === 'Enter' && document.activeElement === search) res.querySelector('a')?.click()
}
let current = -1

function scrollGuide() {
  one('#meter').style.width = (100 * scrollY / Math.max(1, document.documentElement.scrollHeight -
    innerHeight)) + '%'
  let i = sections.filter(x => x.getBoundingClientRect().top < 160).length - 1
  if (i === current) return;
  current = i
  links.forEach((l, k) => l.classList.toggle('active', k === i))
  if (i >= 0) {
    let t = links[i],
      nav = one('nav');
    if (t.offsetTop < nav.scrollTop + 20 || t.offsetTop > nav.scrollTop + nav.clientHeight - 50) nav
      .scrollTop = t.offsetTop - nav.clientHeight / 2
  }
}
window.addEventListener('scroll', scrollGuide, {
  passive: true
});
scrollGuide()
one('#print').onclick = () => window.print()
let closed = []
window.onbeforeprint = () => {
  closed = all('details:not([open])');
  closed.forEach(d => d.open = true)
}
window.onafterprint = () => closed.forEach(d => d.open = false)
