{
  // Real screenshots: if assets/shots/<name>.png exists it replaces the drawn version.
  for (const el of document.querySelectorAll('[data-shot]')) {
    const img = new Image();
    img.className = 'real';
    img.alt = el.dataset.alt || '';
    img.decoding = 'async';
    img.onload = () => el.replaceChildren(img);
    img.src = el.dataset.shot;
  }

  // Feature switcher
  for (const sw of document.querySelectorAll('.switch')) {
    const opts = [...sw.querySelectorAll('.opt')];
    const frames = [...sw.querySelectorAll('.stagebox .frame')];
    const pick = (i) => {
      opts.forEach((o, j) => o.setAttribute('aria-selected', String(i === j)));
      frames.forEach((f, j) => f.classList.toggle('on', i === j));
    };
    opts.forEach((o, i) => {
      o.addEventListener('click', () => pick(i));
      o.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          const n = (i + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length;
          opts[n].focus(); pick(n);
        }
      });
    });
  }

  // Memory chart: fill in data-* numbers (MB) on .ram to show it; empty = the "how" list is shown instead
  for (const box of document.querySelectorAll('.ram')) {
    const rows = [['Trust', box.dataset.trust, true], ['Google Chrome', box.dataset.chrome, false], ['Microsoft Edge', box.dataset.edge, false]]
      .map(([n, v, me]) => [n, parseFloat(v), me]).filter(([, v]) => v > 0);
    const chart = box.querySelector('.bars');
    const tips = box.querySelector('.ram-tips');
    if (!rows.some(([, , me]) => me) || rows.length < 2) {
      if (chart) chart.remove();
      const h = box.querySelector('h3'); if (h) h.textContent = 'How Trust saves memory';
      const s = box.querySelector('.s'); if (s) s.remove();
      continue;
    }
    if (tips) tips.remove();
    const max = Math.max(...rows.map(([, v]) => v));
    for (const [name, v, me] of rows) {
      const bar = document.createElement('div'); bar.className = 'bar' + (me ? ' me' : '');
      const l = document.createElement('div'); l.className = 'l';
      const a = document.createElement('span'); a.textContent = name;
      const b = document.createElement('span'); b.textContent = (v >= 1000 ? (v / 1000).toFixed(1) + ' GB' : Math.round(v) + ' MB');
      l.append(a, b);
      const t = document.createElement('div'); t.className = 't';
      const i = document.createElement('i'); i.style.width = (v / max * 100).toFixed(1) + '%';
      t.append(i); bar.append(l, t); chart.append(bar);
    }
  }
}
