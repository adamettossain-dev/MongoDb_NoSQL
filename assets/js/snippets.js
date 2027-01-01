// Coloration et copie des requêtes sans modifier le texte source.
for (let el of all('pre code')) {
  const str = el.textContent
  el.innerHTML = safe(str).replace(/"[^"\n]*"|\$[A-Za-z]+|\b(?:true|false|null|\d+)\b/g, m =>
    '<span class="' + (m.startsWith('"') ? 'str' : m.startsWith('$') ? 'op' : 'num') + '">' + m +
    '</span>')
}
for (let b of all('.copy')) b.onclick = async () => {
  const src = b.closest('.snippet').querySelector('code').textContent
  try {
    await navigator.clipboard.writeText(src);
    b.textContent = 'Copié ✓'
  } catch {
    let t = document.createElement('textarea');
    t.value = src;
    t.style.position = 'fixed';
    t.style.top = '0';
    document.body.append(t);
    t.select()
    let ok = false;
    try {
      ok = document.execCommand('copy')
    } catch {}
    t.remove();
    b.textContent = ok ? 'Copié ✓' : 'Sélectionner le texte'
  }
  setTimeout(() => b.textContent = 'Copier', 2000)
}
