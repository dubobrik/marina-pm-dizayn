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
// 19.12 подблок «Участие в чемпионатах»: компактный вход на странице + полноэкранная галерея внутри
const champTeaser = document.querySelector('#chempionaty .champ-teaser');
const champModal = document.getElementById('champ-modal');
if (champTeaser && champModal) {
  const scrollBox = champModal.querySelector('.champ-m-scroll');
  const figs = [...champModal.querySelectorAll('.champ-grid figure[data-cat]')];
  const tabs = [...champModal.querySelectorAll('.champ-tabs button[data-cat]')];
  const pauseModalVideos = () => {
    champModal.querySelectorAll('video').forEach(v => { if (!v.paused) v.pause(); });
  };
  const openModal = () => {
    champModal.hidden = false;
    document.body.classList.add('champ-open');
    if (scrollBox) scrollBox.scrollTop = 0;
  };
  const closeModal = () => {
    if (champModal.hidden) return;
    pauseModalVideos();
    champModal.hidden = true;
    document.body.classList.remove('champ-open');
  };
  champTeaser.addEventListener('click', openModal);
  champTeaser.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(); }
  });
  champModal.querySelectorAll('[data-champ-close]').forEach(b => b.addEventListener('click', closeModal));
  champModal.querySelectorAll('[data-champ-book]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    closeModal();
    const target = document.getElementById('zapis');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  }));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !champModal.hidden && !document.querySelector('.lb')) closeModal();
  });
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
    if (scrollBox) scrollBox.scrollTo({ top: 0, behavior: 'smooth' });
  }));
}
