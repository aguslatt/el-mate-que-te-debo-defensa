/* Apertura en 3D real (WebGL, three.js): sobre y carta como objetos con luz, sombras y cámara.
   Si el navegador no tiene WebGL, app.js usa la versión dibujada en CSS. */
window.Sobre3D = (function () {
  'use strict';
  const T = 13.5; /* duración total en segundos */
  let R, scene, cam, G, env, flapPivot, letter, mats = [], raf = 0, host, onEnd, shadowMat, key, tt = 0, meta = 0, paso = 0, ult = 0, reloj = 0, mx = 0, my = 0, sx = 0, sy = 0, para = '';
  const PAR = [1.4, 8.4, T], qP = new THREE.Quaternion(), eP = new THREE.Euler();
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const seg = (t, a, b) => ease(Math.max(0, Math.min(1, (t - a) / (b - a))));
  const lerp = (a, b, k) => a + (b - a) * k;

  function grano(ctx, w, h, fuerza) {
    const d = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height), p = d.data;
    for (let i = 0; i < p.length; i += 4) { const n = (Math.random() - .5) * fuerza; p[i] += n; p[i + 1] += n; p[i + 2] += n; }
    ctx.putImageData(d, 0, 0);
  }
  const SS = matchMedia('(max-width:899px)').matches ? 1 : 2; /* supermuestreo: texto nítido */
  function lienzo(w, h, pintar, ss) { ss = ss || 1; const c = document.createElement('canvas'); c.width = w * ss; c.height = h * ss; const g = c.getContext('2d'); g.scale(ss, ss); g.imageSmoothingQuality = 'high'; pintar(g, w, h); const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 16; return t; }
  const ROJO = '#a91515';
  function texCarta(logo, lema) {
    return lienzo(2048, 1413, (x, w, h) => {
      x.fillStyle = '#f4ead9'; x.fillRect(0, 0, w, h); grano(x, w, h, 5);
      const lw = w * .22, lh = lw * logo.height / logo.width; x.drawImage(logo, w * .07, h * .09, lw, lh);
      x.fillStyle = ROJO; x.strokeStyle = ROJO; x.textBaseline = 'alphabetic';
      x.font = '800 31px Montserrat'; if (x.letterSpacing !== undefined) x.letterSpacing = '8px'; x.fillText(lema.toUpperCase(), w * .07, h * .345);
      x.font = '800 36px Montserrat'; if (x.letterSpacing !== undefined) x.letterSpacing = '7px';
      x.fillText('PARA', w * .40, h * .335); x.lineWidth = 2.2; x.globalAlpha = .75; x.beginPath(); x.moveTo(w * .49, h * .337); x.lineTo(w * .75, h * .337); x.stroke();
      x.globalAlpha = 1; x.fillText('DE', w * .46, h * .905); x.globalAlpha = .75; x.beginPath(); x.moveTo(w * .52, h * .907); x.lineTo(w * .88, h * .907); x.stroke();
      x.globalAlpha = .5; x.lineWidth = 1.8; for (let i = 0; i < 6; i++) { const y = h * (.44 + i * .068); x.beginPath(); x.moveTo(w * .07, y); x.lineTo(w * .93, y); x.stroke(); }
      x.globalAlpha = 1; const cx = w * .795, cy = h * .13, cw = w * .135, ch = cw * 1.06;
      x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + cw, cy); x.lineTo(cx + cw, cy + ch); x.lineTo(cx + cw / 2, cy + ch * .86); x.lineTo(cx, cy + ch); x.closePath(); x.fill();
      x.fillStyle = '#f4ead9'; x.font = '800 27px Montserrat'; if (x.letterSpacing !== undefined) x.letterSpacing = '4px'; x.textAlign = 'center';
      ['EL MATE', 'QUE TE', 'DEBO'].forEach((l, i) => x.fillText(l, cx + cw / 2 + 2, cy + ch * .34 + i * 37));
    }, SS);
  }
  function texSobre(logo) {
    return lienzo(2048, 1350, (x, w, h) => {
      x.fillStyle = '#fbfaf8'; x.fillRect(0, 0, w, h); grano(x, w, h, 4);
      const lw = w * .21, lh = lw * logo.height / logo.width; x.drawImage(logo, w * .08, h * .12, lw, lh);
      x.fillStyle = ROJO; x.strokeStyle = ROJO; x.font = '800 36px Montserrat'; if (x.letterSpacing !== undefined) x.letterSpacing = '7px';
      x.fillText('PARA', w * .3, h * .475); x.lineWidth = 2.2; x.globalAlpha = .7;
      [[.39, .478, .74], [.3, .6, .74], [.3, .72, .74]].forEach(l => { x.beginPath(); x.moveTo(w * l[0], h * l[1]); x.lineTo(w * l[2], h * l[1]); x.stroke(); });
      if (para) { x.globalAlpha = 1; x.font = 'italic 600 54px Montserrat'; if (x.letterSpacing !== undefined) x.letterSpacing = '1px'; x.fillText(para, w * .39, h * .462); }
    }, SS);
  }
  function texRelieve() { const t = lienzo(512, 512, (x, w, h) => { x.fillStyle = '#808080'; x.fillRect(0, 0, w, h); grano(x, w, h, 70); }); t.encoding = THREE.LinearEncoding; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 2); return t; }

  function papel(color, map, bump) { const m = new THREE.MeshStandardMaterial({ color, map: map || null, bumpMap: bump, bumpScale: .002, roughness: .93, metalness: 0 }); mats.push(m); return m; }

  function armar(logo, lema) {
    const w = host.clientWidth, h = host.clientHeight;
    R = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.setSize(w, h); R.setClearColor(0xffffff, 1);
    R.outputEncoding = THREE.sRGBEncoding; R.shadowMap.enabled = true; R.shadowMap.type = THREE.VSMShadowMap;
    R.domElement.className = 'gl-lienzo'; R.domElement.setAttribute('aria-hidden', 'true'); host.prepend(R.domElement);
    scene = new THREE.Scene();
    cam = new THREE.PerspectiveCamera(28, w / h, .1, 100);
    scene.add(new THREE.HemisphereLight(0xffffff, 0xc9b9aa, .52));
    key = new THREE.DirectionalLight(0xfff1e2, .5); key.position.set(-5, 8, 3.5); key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 12; key.shadow.bias = -.0006;
    Object.assign(key.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 1, far: 40 }); scene.add(key);
    const fill = new THREE.DirectionalLight(0xffffff, .1); fill.position.set(5, 4, 6); scene.add(fill);
    shadowMat = new THREE.ShadowMaterial({ opacity: .3, color: 0x5a3626, depthWrite: false });
    const piso = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), shadowMat); piso.rotation.x = -Math.PI / 2; piso.receiveShadow = true; scene.add(piso);

    const bump = texRelieve();
    G = new THREE.Group(); scene.add(G);
    env = new THREE.Group(); G.add(env);
    const W = 4.4, H = 2.9;
    const blanco = papel(0xfbfaf8, null, bump);
    const dorso = new THREE.Mesh(new THREE.BoxGeometry(W, H, .012), blanco); dorso.position.z = -.02; env.add(dorso);
    const frenteM = papel(0xffffff, texSobre(logo), bump);
    const frente = new THREE.Mesh(new THREE.BoxGeometry(W, H, .012), [blanco, blanco, blanco, blanco, frenteM, blanco]); frente.position.z = .03; env.add(frente);
    const s = new THREE.Shape(); s.moveTo(-W / 2, 0); s.lineTo(W / 2, 0); s.lineTo(0, -H * .56); s.closePath();
    const solapaM = papel(0xe9e4de, null, bump); solapaM.side = THREE.DoubleSide;
    const solapa = new THREE.Mesh(new THREE.ShapeGeometry(s), solapaM);
    flapPivot = new THREE.Group(); flapPivot.position.set(0, H / 2, -.03); flapPivot.add(solapa); env.add(flapPivot);
    const cartaM = papel(0xffffff, texCarta(logo, lema), bump), canto = papel(0xefe3cf, null, bump);
    letter = new THREE.Mesh(new THREE.BoxGeometry(4.0, 2.76, .014), [canto, canto, canto, canto, cartaM, canto]); G.add(letter);
    G.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  }

  const qA = new THREE.Quaternion(), qB = new THREE.Quaternion(), qC = new THREE.Quaternion(), qT = new THREE.Quaternion(), v = new THREE.Vector3(), pA = new THREE.Vector3(0, .95, 0), pB = new THREE.Vector3(0, 1.5, .4), pC = new THREE.Vector3();
  function cuadro(t) {
    const k = t / T;
    /* cámara: travelling lento hacia adelante */
    const c = seg(t, 0, T * .7); const ac = cam.aspect > 1.3 ? .8 : 1; cam.position.set(lerp(1.1, 0, c) * ac, 1 + (lerp(6.6, 6.0, c) - 1) * ac, lerp(9.6, 8.6, c) * ac); cam.lookAt(0, 1.0, 0); cam.updateMatrixWorld();
    qA.setFromEuler(new THREE.Euler(-1.02, 0, .2, 'XYZ'));               /* sobre apoyado, tres cuartos */
    qB.setFromEuler(new THREE.Euler(-.82, -.32, -.3, 'XYZ'));            /* carta en diagonal, una punta más cerca */
    qC.copy(cam.quaternion);                                            /* de frente a cámara */
    const alto = Math.max(2.76 / .8, 4.0 / (.86 * cam.aspect)), /* la carta entra entera en pantalla */ d = alto / (2 * Math.tan(cam.fov * Math.PI / 360));
    cam.getWorldDirection(v); pC.copy(cam.position).addScaledVector(v, d);
    const entra = seg(t, 0, 1.4), abre = seg(t, 1.6, 3.6), sale = seg(t, 3.4, 6.2), suelta = seg(t, 6.0, 7.6), diag = seg(t, 6.2, 8.4), frente = seg(t, 8.8, 11.9);
    qT.copy(qA).slerp(qB, diag).slerp(qC, frente); G.quaternion.copy(qT);
    G.position.copy(pA).lerp(pB, diag).lerp(pC, frente); G.position.y += (1 - entra) * -.5 + Math.sin(reloj * 1.3) * .07 * (1 - frente);
    eP.set(sy * .22 * (1 - frente), sx * .34 * (1 - frente), Math.sin(reloj * .8) * .025 * (1 - frente)); qP.setFromEuler(eP); G.quaternion.multiply(qP);
    flapPivot.rotation.x = abre * Math.PI * .97;
    letter.position.set(0, sale * 1.95 * (1 - diag), .005);
    env.position.set(0, -suelta * 3.2, -suelta * .9); env.rotation.x = suelta * .5;
    const op = (1 - suelta) * entra; mats.forEach(m => { m.opacity = 1; m.transparent = false; });
    env.traverse(o => { if (o.isMesh) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { m.opacity = op; m.transparent = op < 1; }); });
    letter.material.forEach(m => { m.opacity = Math.max(entra, 0.001); m.transparent = entra < 1; }); env.visible = suelta < 1;
    shadowMat.opacity = .3 * entra * (1 - seg(t, 9.6, 11.4));
    R.render(scene, cam);
    return k;
  }
  function bucle(now) {
    const dt = Math.min(.12, (now - ult) / 1000); ult = now; reloj += dt;
    sx += (mx - sx) * Math.min(1, dt * 5); sy += (my - sy) * Math.min(1, dt * 5);
    tt = Math.min(meta, tt + dt * 2.5);
    if (tt >= T) { cuadro(T); raf = 0; onEnd && onEnd(); return; }
    cuadro(tt); if (tt > T - 1.9) host.classList.add('gl-funde');
    host.dataset.paso = tt >= meta - .01 ? paso : '';
    raf = requestAnimationFrame(bucle);
  }
  function medida() { if (!R) return; const w = host.clientWidth, h = host.clientHeight; R.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); if (!raf) R.render(scene, cam); }

  return {
    listo: false,
    iniciar(el, lema, alFinal, paraQuien) {
      host = el; onEnd = alFinal; para = paraQuien || '';
      return new Promise((ok, no) => {
        if (!window.THREE) return no('sin three');
        try { const c = document.createElement('canvas'); if (!(c.getContext('webgl2') || c.getContext('webgl'))) return no('sin webgl'); } catch (e) { return no(e); }
        const logo = new Image(); logo.onerror = () => no('sin logo');
        logo.onload = () => (document.fonts && document.fonts.load ? Promise.all([document.fonts.load('800 30px Montserrat'), document.fonts.load('italic 600 54px Montserrat'), document.fonts.ready]) : Promise.resolve()).then(() => {
          try { armar(logo, lema); addEventListener('resize', medida);
            host.addEventListener('pointermove', ev => { const r = host.getBoundingClientRect(); mx = (ev.clientX - r.left) / r.width * 2 - 1; my = (ev.clientY - r.top) / r.height * 2 - 1; });
            host.addEventListener('pointerleave', () => { mx = my = 0; });
            this.listo = true; ok(); } catch (e) { no(e); } }, no);
        logo.src = 'img/logo-verde.png';
      });
    },
    reproducir() { if (!this.listo) return; cancelAnimationFrame(raf); host.classList.remove('gl-funde'); tt = 0; paso = 0; meta = PAR[0]; ult = performance.now(); raf = requestAnimationFrame(bucle); },
    /* avanza al paso siguiente; devuelve false si ya no quedan pasos */
    siguiente() { if (!this.listo || !raf || paso >= PAR.length - 1) return false; paso++; meta = PAR[paso]; host.dataset.paso = ''; return true; },
    detener() { cancelAnimationFrame(raf); raf = 0; },
    cuadroEn(t) { if (this.listo) cuadro(t); }
  };
})();
