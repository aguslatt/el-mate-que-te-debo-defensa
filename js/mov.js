/* Movimiento general: titulos palabra por palabra, numeros que cuentan y brillo en los destacados.
   No cambia ningun texto. Respeta "reducir movimiento" y el boton Pausar. */
(() => {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calmo) return;
  const root = document.documentElement, $$ = (s, c) => [...(c || document).querySelectorAll(s)];
  root.classList.add('mov');

  /* 1. titulos y frases grandes: cada palabra entra sola */
  const partir = el => {
    let i = 0; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), ns = [];
    while (w.nextNode()) ns.push(w.currentNode);
    ns.forEach(n => {
      if (!n.nodeValue.trim() || n.parentElement.closest('.w,.cnt,svg')) return;
      const f = document.createDocumentFragment();
      n.nodeValue.split(/(\s+)/).forEach(p => {
        if (!p) return;
        if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; }
        const s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = p; f.appendChild(s);
      });
      n.replaceWith(f);
    });
    el.classList.add('pal');
  };
  $$('.sc:not(.t-inicio):not(.t-pieza):not(.t-calendario) :is(.tit,.mega,.pg-q,.ob-m,.me-k,.fi-t)').forEach(el => {
    if (!el.classList.contains('pal') && !el.querySelector('.w,input,button,img')) partir(el);
  });

  /* 2. numeros grandes: cuentan desde cero al entrar a la pantalla */
  const RE = /^([^\d]*?)(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d+))?([^\d]*)$/;
  const fuera = '.t-inicio,.t-pieza,.t-pago,.t-calendario,.t-inversion,.t-rueda,.fc,.lt,.me-d,.hn,.cnt,button,a,input,svg,.notas,.fuente';
  const medir = () => Math.min(innerWidth, innerHeight * 1.7778) / 100;
  const cand = sc => $$('b,strong,.giga,.mega,.me-n', sc).filter(el => !el.children.length && !el.closest(fuera) && RE.test(el.textContent.trim()) && parseFloat(getComputedStyle(el).fontSize) >= Math.max(20, medir() * 1.9));
  const fmt = (v, dec, miles) => { const s = v.toFixed(dec).split('.'); let a = s[0]; if (miles) a = a.replace(/\B(?=(\d{3})+(?!\d))/g, '.'); return s[1] ? a + ',' + s[1] : a; };
  const contar = sc => cand(sc).forEach((el, k) => {
    const t = el.textContent.trim(), m = t.match(RE), ent = m[2], dec = m[3] ? m[3].length : 0;
    const fin = parseFloat(ent.replace(/\./g, '') + (dec ? '.' + m[3] : '')), miles = ent.includes('.'), cero = /^0\d/.test(ent);
    /* los años y los "01" no se cuentan */
    if (!fin || cero || (fin >= 1900 && fin <= 2100 && !miles && !dec && !m[1] && !m[4])) return;
    el.style.fontVariantNumeric = 'tabular-nums';
    const t0 = performance.now() + 250 + k * 90, dur = 1300;
    el.textContent = m[1] + fmt(0, dec, miles) + m[4];
    const paso = now => {
      if (root.classList.contains('quieto')) { el.textContent = t; return; }
      const p = Math.max(0, Math.min(1, (now - t0) / dur)), e = 1 - Math.pow(1 - p, 4);
      el.textContent = p >= 1 ? t : m[1] + fmt(fin * e, dec, miles) + m[4];
      if (p < 1) requestAnimationFrame(paso); else el.classList.add('llego');
    };
    requestAnimationFrame(paso);
  });
  $$('.sc').forEach(sc => {
    let ya = false;
    const ir = () => { if (ya || !sc.classList.contains('on')) return; ya = true; contar(sc); };
    new MutationObserver(ir).observe(sc, { attributes: true, attributeFilter: ['class'] }); ir();
  });
})();
