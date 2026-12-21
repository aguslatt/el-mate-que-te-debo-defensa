/* Motor de la presentación: dibuja cada escena de js/content.js y maneja la navegación. */
(function () {
  'use strict';
  const E = window.TESIS.escenas;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const fmt = (n, d) => Number(n).toFixed(d || 0).replace('.', ',');

  /* ---------- dibujos lineales ---------- */
  const DIB = {
    mate: 'M30 46Q27 86 50 89Q73 86 70 46ZM26 46H74M57 46L79 11l6 2M40 60q2 14 10 18',
    sobre: 'M10 28H90V76H10ZM10 28L50 57L90 28M10 76L38 51M90 76L62 51',
    buzon: 'M28 42Q28 18 50 18Q72 18 72 42V70H28ZM38 44H62M50 70V92M36 92H64M72 34h10v-10',
    sillon: 'M14 52Q14 40 22 40Q30 40 30 50V57H70V50Q70 40 78 40Q86 40 86 52V74H14ZM30 50Q30 30 50 30Q70 30 70 50M22 74V82M78 74V82M50 31V57',
    pava: 'M30 46H66Q73 70 66 84H30Q23 70 30 46ZM66 54L86 42M30 46Q48 20 66 46M44 34h8',
    corazon: 'M50 82C20 60 14 40 28 28C38 20 48 26 50 37C52 26 62 20 72 28C86 40 80 60 50 82Z',
    estampilla: 'M22 16H78V84H22ZM31 25H69V75H31ZM41 62Q40 44 50 43Q60 44 59 62ZM54 43L62 31',
    avion: 'M8 52L92 12L62 88L46 60ZM46 60L92 12M46 60L44 80L54 68',
    paquete: 'M30 24H70V88H30ZM30 24L37 12H63L70 24M38 50a12 12 0 1 0 24 0a12 12 0 1 0-24 0M40 74H60',
    reloj: 'M50 14a36 36 0 1 0 .1 0ZM50 30V50L64 60',
    trazo: 'M4 60Q24 38 46 58T96 48'
  };
  const dib = (n, cls) => `<svg class="dib ${cls || ''}" viewBox="0 0 100 100" aria-hidden="true"><path pathLength="1" d="${DIB[n] || DIB.trazo}"/></svg>`;
  const dibs = () => ''; /* dibujos lineales desactivados */

  const eye = e => e.eye ? `<p class="eye a-up">${e.eye}</p>` : '';
  const fuente = e => '';
  /* miniaturas livianas para la rueda y los índices; la pieza a pantalla completa usa el archivo original */
  const mini = s => s.replace(/^img\/(.+)\.\w+$/, 'img/t-$1.jpg');
  const cnt = (n, d, pre, suf) => `<span class="cnt" data-n="${n}" data-d="${d || 0}">${pre || ''}<b>${fmt(n, d)}</b>${suf || ''}</span>`;
  /* palabras que entran de a una */
  const cinta = a => { const t = a.map(x => `<span>${x}</span>`).join(''); return `<div class="mq" aria-hidden="true"><div>${t}${t}${t}${t}</div></div>`; };
  const pal = html => { let i = 0; return html.replace(/(<[^>]+>)|([^<\s]+)/g, (m, tag, w) => tag ? tag : `<span class="w" style="--i:${i++}">${w}</span>`); };

  /* ---------- una función por tipo de escena ---------- */
  const R = {
    apertura: e => { const lin = n => Array.from({ length: n }, () => '<i></i>').join('');
      return `<div class="ap"><div class="rig">
        <div class="flap"></div>
        <div class="letter"><div class="gfx"><img class="l-logo" src="img/logo-verde.png" alt=""><span class="l-lema">${e.lema}</span>
          <span class="l-para">Para<i></i></span><span class="l-cinta">${e.lema}</span><div class="l-lin">${lin(6)}</div><span class="l-de">De<i></i></span></div></div>
        <div class="front"><img class="l-logo" src="img/logo-verde.png" alt=""><span class="l-para">Para<i></i></span><div class="l-lin">${lin(2)}</div></div>
      </div>
      <div class="cover"><p class="eye">${e.eye}</p><img class="c-logo" src="img/logo-verde.png" alt="Yerba Mate Romance"><p class="c-lema">${e.lema}</p>
        <p class="aut">${e.autoras.map(a => `<span>${a}</span>`).join('')}</p></div>
      <p class="ap-pista" aria-live="polite"><span>${e.pistas[0]}</span><span>${e.pistas[1]}</span></p>
      <div class="ap-ctl"><button type="button" class="ap-skip">Saltar</button><button type="button" class="ap-re">Ver de nuevo</button></div></div>`; },

    pregunta: e => { const d = '<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>';
      return `<div class="in">${eye(e)}<div class="hilo"><div class="bub q">${d}<h1 class="mega pal">${pal(e.titulo)}</h1></div><p class="visto">${e.visto} <svg viewBox="0 0 24 14" aria-hidden="true"><path d="M1 7l4 4L13 2M9 11l1 0L19 2" /></svg></p><div class="bub r" aria-hidden="true">${d}</div></div></div>`; },

    frase: e => `<div class="in"><div class="fr">${eye(e)}<h2 class="mega pal lento">${pal(e.titulo)}</h2></div>
      <ul class="chat" aria-label="Mensajes de chat">${e.burbujas.map((b, i) => `<li class="a-up" style="--d:${i * 4 + 4}"><span>${b}</span><em>Visto</em></li>`).join('')}<li class="a-up ult" style="--d:${e.burbujas.length * 4 + 5}"><span>${e.ultima}</span></li></ul></div>`,

    ronda: e => { const ps = E.map((x, j) => [x, j]).filter(p => p[0].tipo === 'pieza');
      return `<div class="in"><div class="rh">${eye(e)}<h2 class="mega a-up">${e.titulo}</h2></div>
      <div class="ring pzs" data-v="5"><div class="ring-in" style="--n:${ps.length}">${ps.map((p, k) => `<button type="button" data-ir="${p[1]}" style="--i:${k}" aria-label="Pieza ${p[0].n}"><img src="${mini(p[0].img)}" alt="" draggable="false"></button>`).join('')}</div></div>
      <p class="pista a-up" style="--d:3">${e.pista}</p></div>${cinta(e.cinta)}`; },

    marca: e => `<div class="in">${eye(e)}<h2 class="tit a-up">${e.titulo}</h2>
      <div class="mc"><div class="lt" role="group" aria-label="Línea de tiempo de la marca"><div class="lt-h a"><span class="hn">${e.hitos[0].n}</span><div><strong>${e.hitos[0].t}</strong><p>${e.hitos[0].d}</p></div></div><div class="lt-r" aria-hidden="true"><i class="lt-f"></i><b class="lt-n n1"></b><b class="lt-n n2"></b><span class="lt-y">${e.desde}</span></div><div class="lt-h b"><span class="hn">${e.hitos[1].n}</span><div><strong>${e.hitos[1].t}</strong><p>${e.hitos[1].d}</p></div></div></div>
      <div class="ring pks a-zoom" data-v="16" data-bill="1" role="img" aria-label="Los cinco paquetes de Yerba Mate Romance"><div class="ring-in">${e.packs.map(k => `<img src="img/pack-${k}.png" alt="" draggable="false">`).join('')}</div></div></div>${fuente(e)}</div>`,

    problema: e => `<div class="in"><div class="col">${eye(e)}
      <p class="giga a-pop">${cnt(e.num, e.dec, e.pre, e.suf)}</p><h2 class="tit a-up" style="--d:1">${e.titulo}</h2>
      <ul class="cifras">${e.cifras.map((c, i) => `<li class="a-up" style="--d:${i + 2}"><b>${c[0]}</b><span>${c[1]}</span></li>`).join('')}</ul></div>
      <div class="pr-r"><div class="d10 per" role="img" aria-label="${e.diez[0]}: ${e.diez[1]}. ${e.diez[2]}">
        <div class="g si"><div>${Array.from({ length: 3 }, (x, i) => `<i style="--i:${i}"><svg viewBox="0 0 24 40" aria-hidden="true"><circle cx="12" cy="7" r="6.5"/><path d="M1.500 40V25.500a10.500 10.500 0 0 1 21 0V40z"/></svg></i>`).join('')}</div><p>${e.diez[2]}</p></div>
        <div class="g no"><div>${Array.from({ length: 7 }, (x, i) => `<i style="--i:${i + 3}"><svg viewBox="0 0 24 40" aria-hidden="true"><circle cx="12" cy="7" r="6.5"/><path d="M1.500 40V25.500a10.500 10.500 0 0 1 21 0V40z"/></svg></i>`).join('')}</div><p><b>${e.diez[0]}</b> ${e.diez[1]}</p></div></div>
<div class="col tarj a-lado"><p class="k">${e.asoc.titulo}</p>
      <ul class="barras">${e.asoc.filas.map((f, i) => `<li style="--v:${f[1]};--d:${i}"><span>${f[0]}</span><i></i><b>${fmt(f[1], 1)}%</b></li>`).join('')}</ul>
</div></div>
      <p class="hall a-up" style="--d:6">${e.conclusionEye ? `<span>${e.conclusionEye}</span>` : ''}<strong>${e.conclusion}</strong></p>${fuente(e)}</div>`,

    indicadores: e => { const c = (x, cl) => `<article class="ind ${cl}"><p class="k">${x.k}</p><p class="giga">${cnt(x.num, x.dec, '', x.suf)}</p><p class="it">${x.t}</p>${x.b ? `<p class="ib">${x.b}</p>` : ''}</article>`;
      return `<div class="in">${eye(e)}<h2 class="tit a-up">${e.titulo}</h2><div class="duo">${c(e.a, 'a-izq')}<span class="vs" aria-hidden="true">≠</span>${c(e.b, 'a-der')}</div>
      ${e.aviso ? `<p class="aviso a-up" style="--d:4">${e.aviso}</p>` : ''}<p class="concl a-up" style="--d:5">${e.conclusion}</p></div>`; },

    obj2: e => `<div class="in"><div class="o2-t">${eye(e)}<h2 class="o2-m a-up">${e.lead}</h2></div>
      <div class="o2-v"><p class="o2-n a-pop" style="--d:2">${e.pre || ''}${e.num}${e.suf || ''}<small>${e.titulo}</small></p>${e.pack ? `<img class="o2-p" src="img/pack-${e.pack}.png" alt="">` : ''}</div>
      <div class="o2-d a-up" style="--d:3"><div class="o2-a"><b>${e.datos[1][0]}</b><strong>${e.datos[1][1]}</strong><p><em>${e.datos[0][0]}</em> ${e.datos[0][1]}</p></div>
      <div class="o2-b"><p class="o2-k">${e.equiv.titulo}</p><ul>${e.equiv.items.map((x, i) => `<li class="a-up" style="--d:${i + 4}"><b>${x.n}</b><strong>${x.t}</strong><span>${x.d}</span>${x.camiones ? `<i class="cam" aria-hidden="true">${Array.from({ length: x.camiones }, (y, k) => `<svg viewBox="0 0 34 16" style="--k:${k}"><path d="M0 1h21v11H0zM22 5h7l5 4v3H22zM4 12a2.6 2.6 0 1 0 5.200 0zM24 12a2.6 2.6 0 1 0 5.200 0z"/></svg>`).join('')}</i>` : ''}</li>`).join('')}</ul></div></div></div>`,
    objetivo: e => `<div class="in">${eye(e)}<h2 class="ob-m a-up">${e.lead}</h2>
      <div class="ob-f"><div class="obj"><p class="giga a-pop" style="--d:2">${cnt(e.num, e.dec, e.pre, e.suf)}</p><p class="tit a-up" style="--d:2">${e.titulo}</p></div>
      <ul class="cifras fila">${e.datos.map((c, i) => `<li class="a-up" style="--d:${i + 3}"><b>${c[0]}</b><span>${c[1]}</span></li>`).join('')}</ul></div>
      ${e.equiv ? `<div class="equiv"><p class="k a-up" style="--d:5">${e.equiv.titulo}</p><ul>${e.equiv.items.map((x, i) => `<li class="a-up" style="--d:${i + 6}"><b>${x.n}</b><strong>${x.t}</strong><span>${x.d}</span>${x.camiones ? `<i class="cam" aria-hidden="true">${Array.from({ length: x.camiones }, (y, k) => `<svg viewBox="0 0 34 16" style="--k:${k}"><path d="M0 1h21v11H0zM22 5h7l5 4v3H22zM4 12a2.6 2.6 0 1 0 5.200 0zM24 12a2.6 2.6 0 1 0 5.200 0z"/></svg>`).join('')}</i>` : ''}${x.estadios ? `<i class="est" aria-hidden="true">${Array.from({ length: x.estadios }, (y, k) => `<svg viewBox="0 0 40 28" style="--k:${k}"><path fill-rule="evenodd" d="M20 0C31 0 40 6 40 14S31 28 20 28 0 22 0 14 9 0 20 0zm0 8c-6 0-10 2.700-10 6s4 6 10 6 10-2.700 10-6-4-6-10-6z"/><ellipse cx="20" cy="14" rx="7" ry="3.800" class="c"/></svg>`).join('')}</i>` : ''}</li>`).join('')}</ul></div>` : ''}</div>${e.pack ? `<img class="fpack" src="img/pack-${e.pack}.png" alt="">` : ''}`,

    solucion: e => `<div class="in">${eye(e)}<h2 class="tit grande pal">${pal(e.titulo)}</h2><p class="lead a-up" style="--d:2">${e.lead}</p>
      ${e.pasos.length ? `<ol class="tres">${e.pasos.map((p, i) => `<li class="a-up" style="--d:${i + 3}"><span class="hn">0${i + 1}</span><strong>${p[0]}</strong><p>${p[1]}</p></li>`).join('')}</ol>` : ''}</div>`,

    target2: e => `<div class="in">${eye(e)}<h2 class="tit a-up">${e.titulo}</h2>
      <div class="t2">
        <section class="t2-d a-up" style="--d:1"><h3>${e.durasEye}</h3>
          <p class="t2-e"><b>${e.edadn}</b><span>${e.edadt}</span></p><p class="t2-s">${e.edads}</p>
          <dl>${e.duras.map(d => `<div><dt>${d[0]}</dt><dd>${d[1]}</dd></div>`).join('')}</dl>
          <p class="t2-u"><b>${e.universo.n}</b><span>${e.universot}</span></p></section>
        <section class="t2-b a-up" style="--d:2"><h3>${e.blandasEye}</h3>
          <ul>${e.blandas.map((b, k) => `<li class="a-up" style="--d:${k + 3}"><span>${b[0]}</span><strong>${b[1]}</strong></li>`).join('')}</ul></section>
      </div></div>`,
    target3: e => `<div class="in">${eye(e)}<h2 class="tit a-up">${e.titulo}</h2>
      <div class="t3">
        <section class="t3-d"><h3 class="a-up" style="--d:1">${e.durasEye}</h3>
          <p class="t3-n a-pop" style="--d:2"><b>${e.edadn}</b><span>${e.edadt}</span></p>
          <div class="t3-g">${e.duras.map((d, k) => `<p class="t3-e e${k}" style="--k:${k}"><small>${d[0]}</small>${d[1]}</p>`).join('')}</div>
          <p class="t3-u" style="--k:${e.duras.length}"><b>${e.universo.n}</b> ${e.universot}</p></section>
        <section class="t3-b"><h3 class="a-up" style="--d:1">${e.blandasEye}</h3>
          <ul>${e.blandas.map((b, k) => `<li class="n${k}" style="--k:${k}">${b}</li>`).join('')}</ul></section>
      </div></div>`,
    target: e => { const span = e.edad.max - e.edad.min + 1;
      return `<div class="in${e.clusters || e.blandas ? ' tm' : ''}">${eye(e)}<h2 class="tit a-up">${e.titulo}</h2>
      <div class="tg3">${e.blandas ? `<p class="tm-t a-up">${e.durasEye}</p>` : ''}
        <div class="tb a-up" style="--d:1"><p class="tkl">Edad</p>
          <div class="regla2 gr" role="img" aria-label="Edades: de contacto 16 a 20, target 21 a 32, secundaria 33 a 40">${e.edad.tramos.map((t, i) => `<span class="${i === 1 ? 'on' : ''}" style="flex:${(t[1] - t[0] + 1) / span}"><b>${t[0]}–${t[1]}</b><em>${t[2]}</em></span>`).join('')}</div></div>
        <div class="t4 n${2 + (e.ingreso ? 1 : 0) + (e.momento ? 1 : 0)}">
          <div class="tb a-up" style="--d:2"><p class="tkl">NSE</p><div class="nsev" role="img" aria-label="Nivel socioeconómico: C2, C3 y D1">${e.nse.map(n => `<span class="${n[1] ? 'on' : ''}">${n[0]}</span>`).join('')}</div></div>
${e.ingreso ? `<div class="tb a-up" style="--d:3"><p class="tkl">Ingreso del hogar</p><div class="rango"><b>${e.ingreso[0]}</b><i></i><b>${e.ingreso[1]}</b></div></div>` : ''}
          <div class="tb a-up" style="--d:4"><p class="tkl">Zona</p><strong>${e.zona}</strong></div>
${e.momento ? `<div class="tb a-up" style="--d:5"><p class="tkl">Momento</p><strong>${e.momento}</strong></div>` : ''}
        </div>
        <div class="tb uni a-up" style="--d:6"><div><p class="tkl">Universo</p><p class="un"><strong>${e.universo.n}</strong> personas</p></div>${e.universo.estadios ? `<div class="ux"><div class="ue" aria-hidden="true">${Array.from({ length: e.universo.estadios }, (y, k) => `<svg viewBox="0 0 40 28" style="--k:${k}"><path fill-rule="evenodd" d="M20 0C31 0 40 6 40 14S31 28 20 28 0 22 0 14 9 0 20 0zm0 8c-6 0-10 2.700-10 6s4 6 10 6 10-2.700 10-6-4-6-10-6z"/><ellipse cx="20" cy="14" rx="7" ry="3.800" class="c"/></svg>`).join('')}</div><small>${e.universo.cada}</small></div>` : ''}</div>
      </div>${e.clusters ? `<div class="tm-c"><p class="tkl a-up" style="--d:2">${e.clustersEye}</p><div class="tcl gr">${e.clusters.map((c, k) => `<article class="tclu a-lado" style="--d:${k * 2 + 3}"><h3>${c.nombre}</h3><p class="k">${c.edad}</p><ul>${c.rasgos.map(r => `<li>${r}</li>`).join('')}</ul><p class="rol"><span>Rol de la marca</span>${c.rol}</p></article>`).join('')}</div><p class="comun a-up" style="--d:7">${e.comun}</p></div>` : ''}${e.blandas ? `<div class="tm-c"><p class="tm-t a-up" style="--d:2">${e.blandasEye}</p><div class="tm-w"><div class="tb a-up" style="--d:3"><p class="tkl">${e.blandas.mate[0]}</p><div class="regla2 gr"><span class="on"><b>${e.blandas.mate[1]}</b><em>${e.blandas.mate[2]}</em></span></div></div>
        <div class="tb a-up" style="--d:4"><p class="tkl">${e.blandas.viven[0]}</p><div class="nsev">${e.blandas.viven[1].map(v => `<span class="on">${v}</span>`).join('')}</div></div>
        <div class="tm-2"><div class="tb a-up" style="--d:5"><p class="tkl">${e.blandas.yerba[0]}</p>${Array.isArray(e.blandas.yerba[1]) ? `<div class="nsev">${e.blandas.yerba[1].map(v => `<span class="${v[1] ? 'on' : 'no'}">${v[0]}</span>`).join('')}</div>` : `<strong>${e.blandas.yerba[1]}</strong>`}</div>
        <div class="tb a-up" style="--d:6"><p class="tkl">${e.blandas.ofrecen[0]}</p><strong>${e.blandas.ofrecen[1]}</strong></div></div></div></div>` : ''}</div>`; },

    clusters: e => `<div class="in">${eye(e)}<h2 class="tit a-up">${e.titulo}</h2>
      <div class="tcl gr">${e.clusters.map((c, k) => `<article class="tclu a-lado" style="--d:${k * 2 + 2}"><span class="ct">Clúster ${c.n}</span><h3>${c.nombre}</h3><p class="k">${c.edad}</p><ul>${c.rasgos.map(r => `<li>${r}</li>`).join('')}</ul><p class="rol"><span>Rol de la marca</span>${c.rol}</p></article>`).join('')}</div>
      <p class="comun a-up" style="--d:7">${e.comun}</p></div>`,

    insight: e => `<div class="in">${eye(e)}<h2 class="mega pal">${pal(e.titulo)}</h2>
      <p class="remate a-up" style="--d:8">${e.remate}</p>
      ${e.datos && e.datos.length ? `<ul class="cifras fila">${e.datos.map((c, i) => `<li class="a-up" style="--d:${i + 9}"><b>${c[0]}</b><span>${c[1]}</span></li>`).join('')}</ul>` : ''}${fuente(e)}</div>`,

    concepto: e => `<div class="in">${eye(e)}
      <div class="kv solo uno"><img class="logo a-up" src="img/logo-verde.png" alt="Yerba Mate Romance">
        <strong class="pal cmp">${pal(e.campana)}</strong></div></div>`,

    razones: e => `<div class="in">${eye(e)}<h2 class="tit a-up">${e.titulo}</h2>
      <ol class="tres raz">${e.items.map((p, i) => `<li class="a-up" style="--d:${i + 2}">${dib(p[2], 'ic')}<span class="hn">0${i + 1}</span><strong>${p[0]}</strong><p>${p[1]}</p></li>`).join('')}</ol>
      ${e.tono ? `<p class="tono a-up" style="--d:6">${e.tono}</p>` : ''}</div>`,

    divisor: (e, i) => { const ps = []; for (let j = i + 1; j < E.length && E[j].tipo === 'pieza'; j++) ps.push([E[j], j]);
      return `${e.loop ? `<video class="bg lp" src="video/${e.loop}.mp4" poster="img/${e.loop}.jpg" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>` : ''}<div class="in"><span class="dn a-pop" aria-hidden="true">${e.n}</span><div class="dv"><p class="eye a-up">Piezas · grupo ${e.n}</p>
      <h2 class="mega a-up" style="--d:1">${e.titulo}</h2><p class="lead a-up" style="--d:2">${e.lead}</p></div>
      <ul class="minis">${ps.map((p, k) => `<li class="a-up" style="--d:${k + 3}"><button type="button" data-ir="${p[1]}" aria-label="Pieza ${p[0].n}"><img src="${mini(p[0].img)}" alt="" loading="lazy"><span>${String(p[0].n).padStart(2, '0')}</span></button></li>`).join('')}</ul></div>`; },

    pieza: e => `<div class="in"><figure class="pz a-zoom">${e.video
        ? `<video src="${e.video}" poster="${e.img}" preload="none" playsinline controls aria-label="${esc(e.nombre)}"></video><button class="play" type="button" aria-label="Reproducir ${esc(e.nombre)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button>`
        : `<button class="amp" type="button" aria-label="Ampliar ${esc(e.nombre)}"><img src="${e.img}" alt="${esc(e.alt)}" loading="lazy"></button>`}
      </figure><p class="pie"><b>${String(e.n).padStart(2, '0')}</b><strong>${e.nombre}</strong><span>${e.medio}</span></p></div>`,

    escalera: e => `<div class="in">${eye(e)}<h2 class="tit a-up">${e.titulo}</h2>
      <ol class="esc">${e.pasos.map((p, i) => `<li class="a-sube" tabindex="0" role="button" aria-pressed="false" style="--i:${i};--d:${i + 1}"><p class="em"><b>${p.meta}</b><span>${p.metad}</span></p>
        <div class="pel"><span class="hn">${p.n}</span><h3>${p.nombre}</h3><p class="eo">${p.obj}</p><p><span>Medios</span>${p.sop}</p>${p.kpi ? `<p><span>Se mide con</span>${p.kpi}</p>` : ''}</div></li>`).join('')}</ol>${fuente(e)}</div>`,

    mediosx: e => `<div class="in">${eye(e)}<h2 class="tit a-up">${e.titulo}</h2>
      <ol class="mx">${e.medios.map((m, k) => `<li class="a-up c${k % 3}" style="--d:${k + 2}"><span class="hn">${String(k + 1).padStart(2, '0')}</span><h3>${m[0]}</h3><p class="mx-s">${m[1]}</p><p class="mx-p">${m[2]}</p><p class="mx-i"><b>${m[3]}</b> ${e.inv}</p></li>`).join('')}
        <li class="a-up tot" style="--d:9"><b>${e.suma[0]}</b><strong>${e.suma[1]}</strong><p>${e.suma[2]}</p></li></ol></div>`,

    calendario: e => { const set = t => { const o = new Set(); t.split(',').forEach(p => { const [a, b] = p.split('-').map(Number); for (let i = a; i <= (b || a); i++) o.add(i); }); return o; };
      const mesDe = []; e.meses.forEach((m, i) => { for (let k = 0; k < m.sem; k++) mesDe.push(i); });
      const col = w => w + 1 + mesDe[w - 1]; /* columna 1 = nombres; entre meses hay una columna de aire */
      const cols = e.meses.map(m => `repeat(${m.sem},minmax(0,1fr))`).join(' var(--gm) ');
      const filas = []; e.grupos.forEach(g => g.filas.forEach((f, k) => filas.push({ g: k === 0 ? g.nombre : '', n: f[0], on: set(f[1]) })));
      const tramos = on => { const out = []; let a = 0; for (let w = 1; w <= mesDe.length + 1; w++) { const si = on.has(w); if (a && (!si || mesDe[w - 1] !== mesDe[w - 2])) { out.push([a, w - 1]); a = 0; } if (si && !a) a = w; } return out; };
      let ini = 1; const N = filas.length;
      return `<div class="in"><div class="fh"><div>${eye(e)}<h2 class="tit chico a-up">${e.titulo}</h2></div>
        <button type="button" class="btn frec" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><span>Recorrer semana a semana</span></button></div>
      <div class="scrollx"><div class="fc" style="--cols:${cols};--nr:${N}" role="group" aria-label="Cronograma semanal por medio">
        ${e.meses.map((m, i) => { const a = col(ini), b = col(ini + m.sem - 1) + 1; const h = `<div class="fmb m${i}" style="grid-column:${a}/${b}"></div><button type="button" class="fm m${i}" data-m="${i}" data-w="${ini}" aria-pressed="false" style="grid-column:${a}/${b}"><b>${m.nombre}</b><span>${m.fase}</span><em>${m.pct}<small>${e.pctQue}</small></em></button><p class="fq m${i}" style="grid-column:${a}/${b};grid-row:${N + 3}">${m.corto}</p>`; ini += m.sem; return h; }).join('')}
        <div class="fcur" hidden></div>
        ${e.fechas.map((f, i) => `<button type="button" class="fw" data-w="${i + 1}" aria-pressed="false" aria-label="Semana del ${f}" style="grid-column:${col(i + 1)}">${f}</button>`).join('')}
        ${e.fechas.map((f, i) => mesDe[i] === mesDe[i - 1] ? `<i class="fv" aria-hidden="true" style="grid-column:${col(i + 1)};grid-row:2/${N + 3}"></i>` : '').join('')}
        ${filas.map((f, r) => `<p class="fl${f.g ? ' pri' : ''}" data-r="${r}" style="grid-row:${r + 3}">${f.g ? `<em>${f.g}</em>` : ''}<span>${f.n}</span></p>${tramos(f.on).map(t => `<i class="fbar m${mesDe[t[0] - 1]}" data-r="${r}" data-a="${t[0]}" data-b="${t[1]}" style="grid-row:${r + 3};grid-column:${col(t[0])}/${col(t[1]) + 1};--s:${t[0]}"></i>`).join('')}`).join('')}
      </div></div>
      <div class="fpanel" aria-live="polite"><p class="fp-t">${e.ayuda}</p><ul class="fp-l"></ul></div>${fuente(e)}</div>`; },

    presupuesto: e => { const max = Math.max(...e.filas.map(f => f[2]));
      return `<div class="in"><div class="col tot">${eye(e)}<p class="giga a-pop">${e.total}</p><p class="lead a-up" style="--d:1">${e.totald}</p>${e.pack ? `<img class="fpack" src="img/pack-${e.pack}.png" alt="">` : ''}</div>
      <div class="col a-lado"><table class="pres"><thead><tr><th>Medio</th><th>% del presupuesto</th><th>Inversión</th></tr></thead>
      <tbody>${e.filas.map((f, i) => `<tr style="--d:${i}"><th scope="row"><strong>${f[0]}</strong><span>${f[1]}</span></th><td class="pc"><i style="--v:${f[2] / max}"></i><b>${fmt(f[2], 1)}%</b></td><td class="mo">${f[3]}</td></tr>`).join('')}</tbody>
      <tfoot><tr><th scope="row">Total</th><td>100%</td><td class="mo">${e.total}</td></tr></tfoot></table></div>${fuente(e)}</div>`; },

    recupero: e => `<div class="in">${eye(e)}<div class="obj"><p class="giga a-pop">${cnt(e.num, 0)}</p><h2 class="tit a-up" style="--d:1">${e.titulo}</h2></div>
      <div class="linea a-up" style="--d:2" role="img" aria-label="Línea de tiempo de 24 meses: 61% recuperado al mes 12; la campaña se paga en el mes 20"><i style="--v:${e.num / 24}"></i>
        ${e.marcas.map(m => `<span class="mk" style="left:${m[0] / 24 * 100}%"><b>${m[1]}</b><em>${m[2]}</em></span>`).join('')}<span class="ext i">Mes 0</span><span class="ext f">Mes 24</span></div>
      <div class="desl a-up" style="--d:3"><label for="mes">Mové el mes</label><input id="mes" type="range" min="0" max="24" step="1" value="${e.num}"><output for="mes" id="mes-o"></output></div>
      <ul class="cifras fila cuenta">${e.cuenta.map((c, i) => `<li class="a-up" style="--d:${i + 4}"><b>${c[0]}</b><span>${c[1]}</span></li>`).join('')}</ul>
      <p class="concl a-up" style="--d:7">${e.despues}</p></div>`,

    metodo: e => `<div class="in">${eye(e)}<div class="me-h"><h2 class="tit grande pal">${pal(e.titulo)}</h2><p class="lead a-up" style="--d:2">${e.lead}</p></div>
      <ol class="me-p">${e.pasos.map((p, k) => `<li class="a-up" style="--d:${3 + k}"><strong>${k + 1} · ${p[0]}</strong><b>${p[2]}</b><p>${p[1]}</p></li>`).join('')}</ol>
      <div class="me2 a-up" style="--d:7"><b class="me-n">${e.pct}</b><strong>${e.pctt}</strong></div></div>`,
    inversion: e => { const o = e.filas.map((f, k) => ({ f, k })).sort((x, y) => y.f[2] - x.f[2]);
      const caja = (x, n) => `<div role="button" tabindex="0" class="mo-c c${n % 3}${x.f[2] < 4 ? ' mini' : x.f[2] < 10 ? ' chi' : ''}" data-k="${x.k}" style="flex:${x.f[2]};--d:${n}"><b>${fmt(x.f[2], 1)}%</b><strong>${x.f[0]}</strong><span>${x.f[3]}</span><em>${x.f[1]}</em></div>`;
      const izq = o.slice(0, 2), der = o.slice(2), filas = []; for (let n = 0; n < der.length; n += 2) filas.push(der.slice(n, n + 2));
      const suma = l => l.reduce((s, x) => s + x.f[2], 0);
      return `<div class="in"><div class="mo-i"><div>${eye(e)}<p class="iv-n a-pop">$${cnt(e.total, 0)}<small>M</small></p></div>
        <div class="iv-s a-up" style="--d:2"><p class="iv-d">${e.totald}</p><p class="iv-f">${e.frase}</p><p class="iv-a">${e.aclara}</p></div></div>
      <div class="mo" role="group" aria-label="Reparto del presupuesto por medio">
        <div class="mo-col" style="flex:${suma(izq)}">${izq.map((x, n) => caja(x, n)).join('')}</div>
        <div class="mo-col" style="flex:${suma(der)}">${filas.map((l, r) => `<div class="mo-row" style="flex:${suma(l)}">${l.map((x, n) => caja(x, 2 + r * 2 + n + (r % 2))).join('')}</div>`).join('')}</div>
      </div></div>`; },

    pago2: e => `<div class="in">${eye(e)}<div class="p2-h"><h2 class="tit grande a-up">${e.titulo}</h2>
        <p class="p2-n a-pop" style="--d:2"><b>${e.num}</b><span>${e.unidad}</span></p></div>
      <div class="p2-t a-up" style="--d:3;--meta:${e.meta / e.total}">
        ${e.marcas.map((m, k) => `<p class="p2-m m${k}" style="--x:${m[0] / e.total}"><b>${m[1]}</b><span>${m[2]}</span></p>`).join('')}
        <div class="p2-b"><i></i><em><b>${e.despues[0]}</b> ${e.despues[1]}</em></div>
        <div class="p2-e">${e.escala.map(v => `<span style="--x:${v / e.total}">${v}</span>`).join('')}<small>${e.escalat}</small></div></div>
      <ul class="p2-c">${e.cuenta.map((c, i) => `<li class="a-up" style="--d:${i + 5}"><b>${c[0]}</b><span>${c[1]}</span></li>`).join('')}</ul></div>`,
    pago: e => `<div class="in"><h2 class="pg-q a-up">${e.titulo}</h2>
      <div class="pg-top"><p class="pg-r a-pop">${e.resp[0]} <b>${e.resp[1]}</b> ${e.resp[2]}</p>
        <div class="pg-c a-up" style="--d:2"><span>Recuperado</span><b id="pg-m">$${e.total} M</b><small>de $${e.total} M</small></div>
        <p class="pg-s" aria-hidden="true">${e.sello}</p></div>
      <div class="pg-g a-up" style="--d:3" role="group" aria-label="24 meses: la campaña se paga en el mes ${e.resp[1]}">${Array.from({ length: 24 }, (_, i) => `<button type="button" class="pg-b${i + 1 === e.resp[1] ? ' meta' : ''}" data-m="${i + 1}" aria-label="Mes ${i + 1}">${i + 1}</button>`).join('')}</div>
      <div class="pg-d a-up" style="--d:4"><button type="button" class="btn pg-v"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><span>${e.ver}</span></button><label for="mes2">${e.mueve}</label><input id="mes2" type="range" min="0" max="24" step="1" value="${e.resp[1]}"><output for="mes2" id="mes2-o"></output></div>
      <ul class="cifras fila cuenta">${e.cuenta.map((c, i) => `<li class="a-up" style="--d:${i + 5}"><b>${c[0]}</b><span>${c[1]}</span></li>`).join('')}</ul>
      ${e.despues ? `<p class="concl a-up" style="--d:8">${e.despues}</p>` : ''}</div>`,

    final: e => { const [l1, l2] = e.lead.split('|');
      return `<div class="in"><img class="fz-logo a-up" src="img/logo-blanco.png" alt="Yerba Mate Romance">
      ${e.pregunta ? `<p class="fi-q a-up" style="--d:1">${e.pregunta}</p>` : ''}
      <h2 class="mega pal fi-t">${pal(e.titulo)}</h2>
      <div class="fz-trio a-up" style="--d:8"><span>${l1}</span><strong>${e.campana}</strong><span>${l2 || ''}</span></div>
      <p class="fz-g a-up" style="--d:10">${e.gracias}</p></div>`; },

    cierre: e => `<img class="bg" src="img/sillon-vacio.jpg" alt="Set de la campaña con el sillón de cuero vacío"><img class="bg f" src="img/sillon-amigas.jpg" alt="">
      <div class="in">${eye(e)}<h2 class="mega pal">${pal(e.titulo)}</h2>
      <div class="inv a-up" style="--d:5"><label for="nombre">${e.etiqueta}</label>
        <p class="invl"><input id="nombre" type="text" maxlength="24" autocomplete="off" spellcheck="false" placeholder="…"><span>${e.frase}</span></p></div>
      <div class="kv mini a-up" style="--d:7"><img class="logo" src="img/logo-verde.png" alt="Yerba Mate Romance"><div class="trio"><strong>${e.campana}</strong></div><p class="firma">${e.bajada} ${e.firma}</p></div>
      <aside class="tk" aria-live="polite"><p class="tk-h">${e.ticket.titulo}</p><p class="tk-r"><span>A nombre de</span><b class="tk-n"></b></p><p class="tk-r tk-e" hidden><span>Excusa usada</span><b></b></p>
        ${e.ticket.filas.map(f => `<p class="tk-r"><span>${f[0]}</span><b>${f[1]}</b></p>`).join('')}<p class="tk-t"><span>${e.ticket.total[0]}</span><b>${e.ticket.total[1]}</b></p><p class="tk-f">${e.ticket.pie}</p></aside>
      <p class="gracias a-up" style="--d:9">${e.gracias}</p></div>`
  };

  /* ---------- armado ---------- */
  const deck = $('#deck');
  deck.innerHTML = E.map((e, i) => `<section class="sc f-${e.fondo || 'tinta'} t-${e.tipo}" id="e${i + 1}" data-i="${i}" aria-label="${esc(e.cap)}: ${esc((e.nombre || e.titulo || e.eye || '').replace(/<[^>]+>/g, ''))}">${R[e.tipo](e, i)}${dibs(e)}</section>`).join('');
  const SC = $$('.sc', deck);
  document.documentElement.classList.add('js');

  /* índice por capítulos */
  const caps = []; E.forEach((e, i) => { const u = caps[caps.length - 1]; if (!u || u.nombre !== e.cap) caps.push({ nombre: e.cap, i, quien: e.quien || '', n: 1 }); else u.n++; });
  $('#indice-lista').innerHTML = caps.map((c, k) => `<li><button type="button" data-ir="${c.i}"><span>${String(k).padStart(2, '0')}</span><strong>${c.nombre}</strong><em>${c.quien}</em></button></li>`).join('');

  /* ---------- navegación ---------- */
  let cur = 0;
  const bar = $('#barra i'), capEl = $('#cap'), cont = $('#cont'), notasEl = $('#notas-txt');
  function pintar() {
    const e = E[cur];
    bar.style.transform = `scaleX(${(cur + 1) / E.length})`;
    capEl.textContent = e.cap; cont.textContent = `${cur + 1} / ${E.length}`;
    notasEl.innerHTML = `<b>${e.quien ? 'Expone: ' + e.quien : 'Solo se muestra'}</b>${e.notas || 'Sin notas.'}`;
    document.body.dataset.fondo = e.fondo || 'tinta'; document.body.dataset.tipo = e.tipo;
    SC.forEach((sc, i) => { if (i !== cur) $$('video', sc).forEach(v => { if (!v.paused) v.pause(); }); });
    $('#ant').disabled = cur === 0; $('#sig').disabled = cur === E.length - 1;
    $$('#indice-lista button').forEach(b => b.classList.toggle('on', E[+b.dataset.ir].cap === e.cap));
  }
  function ir(i, salto) {
    cur = Math.max(0, Math.min(E.length - 1, i));
    SC[cur].scrollIntoView({ behavior: calmo || salto ? 'auto' : 'smooth', block: 'start' });
    pintar();
  }
  function avanzar() {
    const st = $('.step:not(.shown)', SC[cur]);
    if (st) return mostrar(st);
    if (cur < E.length - 1) ir(cur + 1);
  }
  function mostrar(st) { st.classList.add('shown'); st.closest('.sc').classList.add('abierta'); }
  $('#sig').onclick = avanzar; $('#ant').onclick = () => ir(cur - 1);

  function contar(sc) {
    $$('.cnt', sc).forEach(c => { const n = +c.dataset.n, d = +c.dataset.d, b = $('b', c); if (calmo) return; const t0 = performance.now();
      (function f(t) { const p = Math.min(1, (t - t0) / 900), k = 1 - Math.pow(1 - p, 3); b.textContent = fmt(n * k, d); if (p < 1) requestAnimationFrame(f); else b.textContent = fmt(n, d); })(t0); });
  }
  const io = new IntersectionObserver(es => es.forEach(x => {
    const sc = x.target;
    if (x.isIntersecting && x.intersectionRatio > .5) {
      if (!sc.classList.contains('on')) { sc.classList.add('on'); contar(sc); }
      const i = +sc.dataset.i; if (i !== cur && !moviendo) { cur = i; pintar(); }
    } else if (!x.isIntersecting) { sc.classList.remove('on'); $$('video', sc).forEach(v => v.pause()); }
  }), { threshold: [0, .51] });
  SC.forEach(s => io.observe(s));
  let moviendo = false, tm;
  const _ir = ir; ir = function (i, s) { moviendo = true; clearTimeout(tm); tm = setTimeout(() => moviendo = false, 900); _ir(i, s); };

  /* ---------- clics ---------- */
  const visor = $('#visor'), vimg = $('#visor img'), vcap = $('#visor figcaption');
  const IMGS = E.map((e, i) => i).filter(i => E[i].tipo === 'pieza' && !E[i].video); let vi = 0;
  function ver(i) { vi = (i + IMGS.length) % IMGS.length; const e = E[IMGS[vi]]; vimg.src = e.img; vimg.alt = e.alt; vcap.textContent = `${String(e.n).padStart(2, '0')} · ${e.nombre}`; if (!visor.open) visor.showModal(); }
  document.addEventListener('click', ev => {
    const t = ev.target.closest('button,[data-ir]'); if (!t) return;
    if (t.dataset.ir) { $$('dialog[open]').forEach(d => d.close()); ir(+t.dataset.ir, true); }
    else if (t.classList.contains('paso')) avanzar();
    else if (t.classList.contains('amp')) ver(IMGS.indexOf(+t.closest('.sc').dataset.i));
    else if (t.classList.contains('play')) { const v = t.previousElementSibling; t.hidden = true; v.play().catch(() => { t.hidden = false; }); }
    else if (t.dataset.abre) { const d = $('#' + t.dataset.abre); d.open ? d.close() : d.showModal(); }
    else if (t.dataset.cierra !== undefined) t.closest('dialog').close();
    else if (t.id === 'v-ant') ver(vi - 1); else if (t.id === 'v-sig') ver(vi + 1);
    else if (t.id === 'b-notas') notas();
    else if (t.id === 'b-full') pantalla();
  });
  $$('dialog').forEach(d => d.addEventListener('click', ev => { if (ev.target === d) d.close(); }));
  $$('.pz video', deck).forEach(v => { const b = v.nextElementSibling; v.addEventListener('play', () => b.hidden = true); v.addEventListener('ended', () => { b.hidden = false; }); });

  function notas() { const on = document.body.classList.toggle('con-notas'); $('#b-notas').setAttribute('aria-pressed', on); }
  function pantalla() { if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {}); }
  document.addEventListener('fullscreenchange', () => $('#b-full').setAttribute('aria-pressed', !!document.fullscreenElement));

  /* ---------- teclado ---------- */
  document.addEventListener('keydown', ev => {
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const k = ev.key, enCampo = /INPUT|TEXTAREA/.test(ev.target.tagName);
    if (visor.open) { if (k === 'ArrowRight') ver(vi + 1); else if (k === 'ArrowLeft') ver(vi - 1); return; }
    if ($('dialog[open]')) return;
    if (enCampo) { if (k === 'Escape' || k === 'Enter') ev.target.blur(); return; }
    const enVideo = ev.target.tagName === 'VIDEO';
    if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown' || (k === ' ' && !enVideo && ev.target.tagName !== 'BUTTON')) { if (enVideo && (k === 'ArrowRight')) return; ev.preventDefault(); avanzar(); }
    else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp') { if (enVideo && k === 'ArrowLeft') return; ev.preventDefault(); ir(cur - 1); }
    else if (k === 'Home') { ev.preventDefault(); ir(0); } else if (k === 'End') { ev.preventDefault(); ir(E.length - 1); }
    else if (k === 'n' || k === 'N') notas();
    else if (k === 'i' || k === 'I') $('#indice').showModal();
    else if (k === 'f' || k === 'F') $('#fuentes').showModal();
    else if (k === 'p' || k === 'P') pantalla();
    else if (k === 'm' || k === 'M') $('#b-mov').click();
  });

  /* ----- apertura: animación del sobre ----- */
  const ap = $('.ap');
  const apFin = () => ap && ap.classList.add('fin');
  let gl = false;
  if (ap) {
    const apSc = ap.closest('.sc');
    if (calmo) apFin();
    $('.cover', ap).addEventListener('animationend', apFin);
    $('.ap-skip', ap).onclick = () => { if (gl) Sobre3D.detener(); apFin(); };
    $('.ap-re', ap).onclick = () => { ap.classList.remove('fin'); if (gl) return Sobre3D.reproducir(); ap.classList.add('pausa'); void ap.offsetWidth; ap.classList.remove('pausa'); };
    /* versión 3D real si hay WebGL; si no, queda la dibujada en CSS */
    if (!calmo && window.Sobre3D) { ap.classList.add('espera');
      Sobre3D.iniciar(ap, E[+apSc.dataset.i].lema, apFin, E[+apSc.dataset.i].para).then(() => { gl = true; ap.addEventListener('click', ev => { if (!ev.target.closest('button') && !ap.classList.contains('fin')) Sobre3D.siguiente(); }); ap.classList.add('gl'); ap.classList.remove('espera'); if (!ap.classList.contains('fin')) Sobre3D.reproducir(); },
        () => ap.classList.remove('espera')); }
    new IntersectionObserver(es => es.forEach(x => { if (!x.isIntersecting && gl) { Sobre3D.detener(); apFin(); } })).observe(apSc);
  }
  const _av = avanzar; avanzar = function () { if (ap && cur === +ap.closest('.sc').dataset.i && !ap.classList.contains('fin')) { if (gl && Sobre3D.siguiente()) return; if (gl) Sobre3D.detener(); return apFin(); } _av(); };
  $('#sig').onclick = () => avanzar();

  /* ----- escalera: tocar una etapa la destaca ----- */
  $$('.esc li').forEach(li => { const f = () => { const on = !li.classList.contains('sel'); $$('.esc li').forEach(x => { x.classList.remove('sel'); x.setAttribute('aria-pressed', 'false'); }); li.classList.toggle('sel', on); li.setAttribute('aria-pressed', on); li.parentNode.classList.toggle('foco', on); };
    li.addEventListener('click', f); li.addEventListener('keydown', ev => { if (ev.key === 'Enter') f(); }); });

  /* ----- flowchart: tocar un mes aísla esa etapa ----- */
  $$('.vermes').forEach(b => b.addEventListener('click', () => { const t = b.closest('table'), sc = b.closest('.sc'), e = E[+sc.dataset.i], m = +b.dataset.m, on = t.dataset.solo !== String(m);
    $$('.vermes', t).forEach(x => x.setAttribute('aria-pressed', 'false')); if (on) { t.dataset.solo = m; b.setAttribute('aria-pressed', 'true'); } else delete t.dataset.solo;
    const d = $('.mesd', sc); d.textContent = on ? e.meses[m].d : d.dataset.base; d.classList.toggle('on', on); }));

  $$('.t-inversion').forEach(sc => { const e = E[+sc.dataset.i], n = $('.iv-n', sc), d = $('.iv-d', sc), f = $('.iv-f', sc), a = $('.iv-a', sc), o = [n.innerHTML, d.innerHTML, f.innerHTML, a.innerHTML];
    const set = k => { sc.classList.toggle('foco', k !== null); $$('[data-k]', sc).forEach(x => x.classList.toggle('hit', x.dataset.k === k));
      if (k === null) { n.innerHTML = o[0]; d.innerHTML = o[1]; f.innerHTML = o[2]; a.innerHTML = o[3]; return; }
      const r = e.filas[+k]; n.innerHTML = r[3].replace(/\s*M$/, '<small>M</small>'); d.textContent = r[0]; f.textContent = r[1]; a.textContent = fmt(r[2], 1) + '% del presupuesto'; };
    const base = () => set(sc.dataset.fijo || null);
    $$('[data-k]', sc).forEach(x => { x.addEventListener('pointerenter', ev => { if (ev.pointerType === 'mouse') set(x.dataset.k); }); x.addEventListener('pointerleave', ev => { if (ev.pointerType === 'mouse') base(); });
      x.addEventListener('focus', () => set(x.dataset.k)); x.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); x.click(); } }); x.addEventListener('blur', base);
      x.addEventListener('click', () => { if (sc.dataset.fijo === x.dataset.k) delete sc.dataset.fijo; else sc.dataset.fijo = x.dataset.k; base(); }); }); });

  /* ----- recupero: control deslizante (proyección lineal de la tesis) ----- */
  const mes = $('#mes');
  if (mes) { const sc = mes.closest('.sc'), e = E[+sc.dataset.i], out = $('#mes-o'), fill = $('.linea i', sc);
    const up = () => { const m = +mes.value, pct = Math.floor(m * 193.7 / 12 / 315 * 100); fill.style.transform = `scaleX(${m / 24})`;
      out.textContent = m === 0 ? 'Mes 0 · lanzamiento' : pct < 100 ? `Mes ${m} · ${pct}% recuperado` : `Mes ${m} · campaña paga`; sc.classList.toggle('paga', pct >= 100); };
    mes.addEventListener('input', up); out.textContent = `Mes ${e.num} · campaña paga`; }

  /* ----- profundidad: las tarjetas se inclinan y los dibujos siguen al puntero ----- */
  if (!calmo && matchMedia('(hover:hover)').matches) {
    const SEL = '.tarj,.clu,.tres li,.ind,.pz,.hitos li,.duras div,.remate,.inv';
    let act = null;
    document.addEventListener('pointermove', ev => {
      document.body.style.setProperty('--px', (ev.clientX / innerWidth * 2 - 1).toFixed(3)); document.body.style.setProperty('--py', (ev.clientY / innerHeight * 2 - 1).toFixed(3));
      const t = ev.target.closest && ev.target.closest(SEL);
      if (act && act !== t) { act.style.transform = ''; const a = act; setTimeout(() => { if (a !== act) a.style.transition = ''; }, 400); act = null; }
      if (t && t.closest('.sc.on')) { act = t; const r = t.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width - .5, y = (ev.clientY - r.top) / r.height - .5, k = t.classList.contains('pz') ? 7 : 14;
        t.style.transition = 'transform .18s ease-out'; t.style.transform = `perspective(900px) rotateY(${(x * k).toFixed(2)}deg) rotateX(${(-y * k).toFixed(2)}deg) translateZ(28px) scale(1.02)`; }
    }, { passive: true });
  }

  /* ----- transición 3D entre pantallas: cada escena gira y se aleja según el scroll ----- */
  if (!calmo && matchMedia('(min-width:900px)').matches) {
    document.documentElement.classList.add('d3');
    let tick = false;
    const giro = () => { tick = false; const H = innerHeight;
      SC.forEach(sc => { const r = sc.getBoundingClientRect(); if (r.bottom < -H || r.top > 2 * H) return;
        const p = Math.max(-1, Math.min(1, r.top / H)); sc.style.setProperty('--p', p.toFixed(3)); sc.style.setProperty('--a', Math.abs(p).toFixed(3)); }); };
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(giro); } }, { passive: true }); addEventListener('resize', giro); giro();
  }

  /* cierre: el nombre vive solo en esta pantalla (no se guarda ni se envía) */
  const nom = $('#nombre');
  if (nom) nom.addEventListener('input', () => { nom.size = Math.max(3, nom.value.length + 1); nom.closest('.inv').classList.toggle('lleno', !!nom.value.trim()); });

  /* ----- presupuesto: barra y tabla se iluminan juntas ----- */
  $$('.t-inversion').forEach(sc => { const set = k => { sc.classList.toggle('foco', k !== null); $$('[data-k]', sc).forEach(x => x.classList.toggle('hit', x.dataset.k === k)); };
    $$('[data-k]', sc).forEach(x => { x.addEventListener('pointerenter', () => set(x.dataset.k)); x.addEventListener('pointerleave', () => set(null)); x.addEventListener('click', () => set(x.classList.contains('hit') && sc.dataset.fijo === x.dataset.k ? (delete sc.dataset.fijo, null) : (sc.dataset.fijo = x.dataset.k))); }); });

  /* ----- recupero: los meses se llenan hasta que la campaña se paga (proyección lineal de la tesis) ----- */
  const m2 = $('#mes2');
  if (m2) { const sc = m2.closest('.sc'), e = E[+sc.dataset.i], out = $('#mes2-o'), rb = $('#pg-m'), cel = $$('.pg-b', sc), meta = e.resp[1], xm = e.anual / 12; let tm = 0, ya = false;
    const up = () => { const m = +m2.value, paga = m >= meta;
      cel.forEach((c, i) => { c.classList.toggle('on', i < m && i < meta); c.classList.toggle('mas', i < m && i >= meta); });
      rb.textContent = paga ? `$${e.total} M` : `$${fmt(m * xm, 0)} M`;
      out.textContent = m === 0 ? 'Mes 0 · lanzamiento' : paga ? (m > meta ? `Mes ${m} · +$${fmt((m - meta) * xm, 0)} M a favor` : `Mes ${m} · campaña paga`) : `Mes ${m} · ${Math.floor(m * xm / e.total * 100)}% recuperado`;
      sc.classList.toggle('paga', paga); };
    const parar = () => { clearInterval(tm); tm = 0; };
    const correr = () => { parar(); m2.value = 0; up(); tm = setInterval(() => { if (!sc.classList.contains('on') || +m2.value >= meta) return parar(); m2.value = +m2.value + 1; up(); }, 170); };
    m2.addEventListener('input', () => { parar(); up(); });
    cel.forEach(c => c.addEventListener('click', () => { parar(); m2.value = c.dataset.m; up(); }));
    $('.pg-v', sc).addEventListener('click', correr); up();
    if (!calmo) new MutationObserver(() => { if (ya || !sc.classList.contains('on')) return; ya = true; setTimeout(() => { if (sc.classList.contains('on') && !document.documentElement.classList.contains('quieto')) correr(); }, 900); }).observe(sc, { attributes: true, attributeFilter: ['class'] }); }

  /* ----- marca: la línea de tiempo se dibuja sola, con el año corriendo en la punta ----- */
  $$('.lt').forEach(lt => { const sc = lt.closest('.sc'), e = E[+sc.dataset.i], y = $('.lt-y', lt), D = 3200; let raf = 0;
    const pon = p => { lt.style.setProperty('--p', p.toFixed(4)); lt.classList.toggle('va', p > .01); lt.classList.toggle('fin', p >= 1); y.textContent = p >= 1 ? 'Hoy' : Math.round(e.desde + (e.hasta - e.desde) * p); };
    const correr = () => { cancelAnimationFrame(raf); const t0 = performance.now(); const paso = t => { const q = Math.min(1, (t - t0) / D), p = q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2; pon(p); if (q < 1) raf = requestAnimationFrame(paso); }; raf = requestAnimationFrame(paso); };
    if (calmo) return pon(1); pon(0);
    $('.lt-r', lt).style.cursor = 'pointer'; lt.addEventListener('click', correr);
    new MutationObserver(() => { if (sc.classList.contains('on')) { if (!lt.dataset.ya) { lt.dataset.ya = 1; setTimeout(correr, 700); } } else { delete lt.dataset.ya; cancelAnimationFrame(raf); pon(0); } }).observe(sc, { attributes: true, attributeFilter: ['class'] });
    if (sc.classList.contains('on')) { lt.dataset.ya = 1; setTimeout(correr, 700); } });

  window.TESIS.motor = { $, $$, E, SC, calmo };
  /* precarga liviana de la imagen siguiente */
  pintar();
  if (location.hash && /^#e\d+$/.test(location.hash)) { const i = +location.hash.slice(2) - 1; if (SC[i]) ir(i, true); }
})();
