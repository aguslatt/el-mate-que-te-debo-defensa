/* Capa viva: ruedas 3D, excusas, sillón que se llena, videos de fondo, ticket y pausa general. */
(function () {
  'use strict';
  const { $, $$, E, SC, calmo } = window.TESIS.motor;
  const root = document.documentElement;
  let quieto = calmo;

  /* ----- pausa general de todo lo que se mueve solo (tecla M) ----- */
  const bm = $('#b-mov');
  const pinta = () => { root.classList.toggle('quieto', quieto); bm.setAttribute('aria-pressed', quieto); bm.textContent = quieto ? 'Reanudar' : 'Pausar'; };
  bm.addEventListener('click', () => { quieto = !quieto; pinta(); }); pinta();
  const viva = el => el.closest('.sc').classList.contains('on');

  /* ----- ruedas 3D: giran solas, se arrastran ----- */
  const ruedas = $$('.ring').map(el => {
    const inn = el.firstElementChild, it = [...inn.children], bill = !!el.dataset.bill, base = +el.dataset.v;
    const r = { el, a: 0, v: base, drag: false, mov: 0 }; let lx = 0;
    r.draw = () => {
      if (!bill) return inn.style.setProperty('--a', r.a.toFixed(2) + 'deg');
      const R = el.clientWidth * .34;
      it.forEach((x, i) => { const t = (r.a + i * 360 / it.length) * Math.PI / 180, c = Math.cos(t);
        x.style.transform = `translate3d(${(Math.sin(t) * R).toFixed(1)}px,0,${((c - 1) * R).toFixed(1)}px)`;
        x.style.filter = `brightness(${(.62 + .38 * (c + 1) / 2).toFixed(2)})`; x.style.zIndex = Math.round(c * 10) + 10; });
    };
    el.addEventListener('pointerdown', ev => { r.drag = true; r.mov = 0; lx = ev.clientX; el.classList.add('ag'); });
    addEventListener('pointermove', ev => { if (!r.drag) return; const d = ev.clientX - lx; lx = ev.clientX; r.mov += Math.abs(d); r.a += d * (bill ? .5 : .11); r.v = d * (bill ? 18 : 4); r.draw(); });
    const fin = () => { if (r.drag) { r.drag = false; el.classList.remove('ag'); } };
    addEventListener('pointerup', fin); addEventListener('pointercancel', fin);
    el.addEventListener('click', ev => { if (r.mov > 8) { ev.preventDefault(); ev.stopPropagation(); } }, true);
    el.addEventListener('dragstart', ev => ev.preventDefault());
    /* con teclado: al enfocar una pieza, la rueda la trae al frente */
    if (!bill) it.forEach((x, i) => x.addEventListener('focus', () => { r.a = -i * 360 / it.length; r.v = 0; r.draw(); }));
    r.base = base; r.draw(); return r;
  });
  let t0 = performance.now();
  (function tic(t) { const dt = Math.min(.05, (t - t0) / 1000); t0 = t;
    ruedas.forEach(r => { if (r.drag || !viva(r.el)) return;
      const obj = quieto || r.el.matches(':focus-within') ? 0 : r.base; r.v += (obj - r.v) * Math.min(1, dt * 2.2);
      if (Math.abs(r.v) > .02) { r.a += r.v * dt; r.draw(); } });
    requestAnimationFrame(tic); })(t0);
  addEventListener('resize', () => ruedas.forEach(r => r.draw()));

  /* ----- excusas: tachar la que más usan (queda en memoria, no se guarda) ----- */
  let excusa = '';
  $$('.ex').forEach(b => b.addEventListener('click', () => { const on = !b.classList.contains('tach'); b.classList.toggle('tach', on); b.setAttribute('aria-pressed', on);
    const t = $$('.ex.tach'); excusa = on ? b.dataset.x : (t.length ? t[t.length - 1].dataset.x : ''); ticket(); }));

  /* ----- concepto: el sillón se llena ----- */
  const cs = $('.t-concepto');
  if (cs) { const e = E[+cs.dataset.i], fs = $$('.bg.f', cs), tit = $('.titular', cs), pts = $$('.pt', cs); let k = -1, reloj = 0;
    const foto = n => { k = n; reloj = 0; fs.forEach((f, i) => f.classList.toggle('ver', i === n)); pts.forEach((p, i) => p.setAttribute('aria-current', i === n));
      if (tit.textContent !== e.fotos[n].titular) { tit.classList.add('cambia'); setTimeout(() => { tit.textContent = e.fotos[n].titular; tit.classList.remove('cambia'); }, calmo ? 0 : 320); } };
    pts.forEach(p => p.addEventListener('click', () => foto(+p.dataset.k)));
    new MutationObserver(() => { if (cs.classList.contains('abierta') && k < 0) foto(0); }).observe(cs, { attributes: true, attributeFilter: ['class'] });
    setInterval(() => { if (k < 0 || quieto || !cs.classList.contains('on')) return; if (++reloj >= 4) foto((k + 1) % fs.length); }, 1000); }

  /* ----- videos de fondo de los separadores ----- */
  const lps = $$('video.lp');
  setInterval(() => lps.forEach(v => { const si = !quieto && viva(v); if (si && v.paused) v.play().catch(() => {}); else if (!si && !v.paused) v.pause(); }), 350);

  /* ----- rueda de piezas: cada pieza se desbloquea cuando ya se mostró ----- */
  setInterval(() => SC.forEach((sc, i) => { if (E[i].tipo === 'pieza' && sc.classList.contains('on')) { $$(`.pzs [data-ir="${i}"],.minis [data-ir="${i}"]`).forEach(b => { if (!b.classList.contains('visto')) { b.classList.add('visto'); b.setAttribute('aria-label', `Pieza ${E[i].n}: ${E[i].nombre}`); } }); } }), 400);

  /* ----- flowchart: recorrido semana a semana ----- */
  const fc = $('.fc');
  if (fc) { const sc = fc.closest('.sc'), e = E[+sc.dataset.i], cur = $('.fcur', fc), pt = $('.fp-t', sc), pl = $('.fp-l', sc), rec = $('.frec', sc), base = pt.textContent;
    const mesDe = []; e.meses.forEach((m, i) => { for (let k = 0; k < m.sem; k++) mesDe.push(i); });
    const nombres = []; e.grupos.forEach(g => g.filas.forEach(f => nombres.push(f[0])));
    const bars = $$('.fbar', fc), labs = $$('.fl', fc); let w = 0, tm = 0, enMes = 0;
    const sel = (n, mes) => { w = n; const vivos = new Set(), M = n ? mesDe[n - 1] : -1;
      bars.forEach(b => { const si = n && (mes ? mesDe[+b.dataset.a - 1] === M : +b.dataset.a <= n && n <= +b.dataset.b); if (si) vivos.add(+b.dataset.r); b.classList.toggle('hit', !!si); });
      bars.forEach(b => b.classList.toggle('off', !!n && !vivos.has(+b.dataset.r))); labs.forEach(l => l.classList.toggle('off', !!n && !vivos.has(+l.dataset.r)));
      $$('.fw', fc).forEach(b => b.setAttribute('aria-pressed', !mes && +b.dataset.w === n)); $$('.fm', fc).forEach(b => b.setAttribute('aria-pressed', !!n && mesDe[n - 1] === +b.dataset.m));
      cur.hidden = !n || !!mes; if (n) cur.style.gridColumn = n + 1 + mesDe[n - 1]; fc.classList.toggle('foco', !!n);
      if (!n) { pt.textContent = base; pl.innerHTML = ''; return; }
      const m = e.meses[mesDe[n - 1]]; pt.innerHTML = mes ? `<b>${m.nombre} · ${m.fase}</b> · ${m.pct} de la inversión en medios<span>${m.d}</span>` : `<b>Semana del ${e.fechas[n - 1]}</b> · ${m.nombre} · ${m.fase}`;
      pl.innerHTML = mes ? '' : [...vivos].sort((a, b) => a - b).map((r, i) => `<li style="--i:${i}">${nombres[r]}</li>`).join(''); };
    const parar = () => { clearInterval(tm); tm = 0; rec.setAttribute('aria-pressed', 'false'); $('span', rec).textContent = 'Recorrer semana a semana'; };
    fc.addEventListener('click', ev => { const b = ev.target.closest('.fw,.fm'); if (!b) return; parar(); const n = +b.dataset.w, esMes = b.classList.contains('fm');
      if (esMes ? enMes === n : (!enMes && n === w)) { enMes = 0; return sel(0); } enMes = esMes ? n : 0; sel(n, esMes); });
    rec.addEventListener('click', () => { if (tm) return parar(); rec.setAttribute('aria-pressed', 'true'); $('span', rec).textContent = 'Detener'; if (enMes) { enMes = 0; w = 0; } sel(w >= mesDe.length ? 1 : w + 1);
      tm = setInterval(() => { if (!sc.classList.contains('on')) return parar(); if (w >= mesDe.length) { parar(); auto = false; enMes = 0; sel(0); return; } sel(w + 1); }, 1100); });
    /* al entrar por primera vez se recorre sola una vez; cualquier toque la frena */
    let auto = false, ya = false; fc.addEventListener('click', () => { auto = false; }, true);
    if (!calmo) new MutationObserver(() => { if (ya || !sc.classList.contains('on')) return; ya = true; setTimeout(() => { if (sc.classList.contains('on') && !tm && !w && !document.documentElement.classList.contains('quieto')) { rec.click(); auto = true; } }, 1600); }).observe(sc, { attributes: true, attributeFilter: ['class'] }); }

  /* ----- cierre: ticket (el nombre vive solo en esta pantalla) ----- */
  const nom = $('#nombre'), tk = $('.tk');
  function ticket() { if (!tk) return; const v = nom.value.trim(), sc = tk.closest('.sc'); $('.tk-n', tk).textContent = v;
    const fe = $('.tk-e', tk); fe.hidden = !excusa; $('b', fe).textContent = excusa ? `“${excusa}”` : ''; sc.classList.toggle('con-nombre', !!v); }
  if (nom) nom.addEventListener('input', ticket);
  /* ----- target: tocar un cluster lo abre y lo marca en la regla de edad ----- */
  $$('.tclu').forEach(b => b.addEventListener('click', () => { const g = b.closest('.tg2'), on = g.dataset.sel !== b.dataset.c;
    $$('.tclu', g).forEach(x => x.setAttribute('aria-pressed', 'false'));
    if (on) { g.dataset.sel = b.dataset.c; b.setAttribute('aria-pressed', 'true'); } else delete g.dataset.sel; }));
})();
