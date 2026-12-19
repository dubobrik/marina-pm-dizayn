// 13.12 Работы: фото открывается крупно по нажатию, закрывается нажатием, крестиком или Esc
document.addEventListener('click', e => {
  const img = e.target.closest('.ryad img');
  if (!img) return;
  const lb = document.createElement('div');
  lb.className = 'lb';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-label', 'Фото крупно');
  const cap = img.closest('figure').querySelector('figcaption');
  lb.innerHTML = '<button type="button" aria-label="Закрыть">×</button>';
  const big = new Image(); big.src = img.currentSrc || img.src; big.alt = img.alt;
  lb.appendChild(big);
  if (cap) { const p = document.createElement('p'); p.textContent = cap.textContent; lb.appendChild(p); }
  const close = () => { lb.remove(); document.removeEventListener('keydown', esc); };
  const esc = k => { if (k.key === 'Escape') close(); };
  lb.addEventListener('click', close);
  document.addEventListener('keydown', esc);
  document.body.appendChild(lb);
});
// одно видео за раз
document.addEventListener('play', e => {
  document.querySelectorAll('.ryad video').forEach(v => { if (v !== e.target) v.pause(); });
}, true);
// 19.12 подблок «Участие в чемпионатах»: переключение категорий и листание стрелками
const champBox = document.getElementById('chempionaty');
if (champBox) {
  const track = champBox.querySelector('.champ-ryad');
  const figs = [...track.querySelectorAll('figure[data-cat]')];
  const tabs = [...champBox.querySelectorAll('.champ-tabs button[data-cat]')];
  tabs.forEach(btn => btn.addEventListener('click', () => {
    const cat = btn.dataset.cat;
    tabs.forEach(b => {
      const on = b === btn;
      b.classList.toggle('act', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    figs.forEach(f => {
      const hide = cat !== 'all' && f.dataset.cat !== cat;
      f.classList.toggle('is-hidden', hide);
      if (hide) { const v = f.querySelector('video'); if (v && !v.paused) v.pause(); }
    });
    track.scrollTo({ left: 0, behavior: 'smooth' });
  }));
  champBox.querySelectorAll('.champ-arr').forEach(arr => arr.addEventListener('click', () => {
    const dir = Number(arr.dataset.dir) || 1;
    const step = Math.min(576, Math.max(288, Math.round(track.clientWidth * 0.55)));
    track.scrollBy({ left: dir * step, behavior: 'smooth' });
  }));
}
