/* ============================================================
   CONTENIDO DE LA PRESENTACIÓN — se edita solo este archivo.
   · escenas: una por pantalla, en el orden en que aparecen.
     Para reordenar, mover el bloque. Para quitar una, borrarlo.
   · cap: nombre del capítulo (arma el índice).
   · quien: quién expone (se ve en el índice y en las notas).
   · notas: notas del expositor (ocultas; tecla N).
   · dib: dibujos lineales [nombre, x%, y%, tamaño, giro].
     Nombres: mate, sobre, buzon, sillon, pava, corazon, estampilla,
     avion, paquete, reloj, trazo.
   · En los títulos, <em>…</em> pinta en verde y <i>…</i> afina la letra.
   Cifras: versión final de la tesis (caps. 3 a 8).
   ============================================================ */
window.TESIS = {
  escenas: [
    { tipo: 'apertura', cap: 'Inicio', quien: 'Andy y Guni', fondo: 'papel',
      eye: 'Trabajo Integrador Final · Licenciatura en Publicidad · UADE',
      lema: 'El mate que te debo', autoras: ['Andrea Gutiérrez Pinzón', 'Agustina Lattanzi'], pistas: ['Tocá el sobre para abrirlo', 'Tocá la carta'],
      notas: 'El sobre espera cerrado y sigue el mouse. Primer toque (o flecha): se abre y sale la carta. Segundo toque: la carta se da vuelta y queda la portada. “Saltar” va directo al final; “Ver de nuevo” lo repite. Presentarnos cuando queda la portada.' },

    { tipo: 'pregunta', cap: 'La pregunta', quien: 'Andy', fondo: 'tinta',
      eye: 'Antes de empezar',
      titulo: '¿Cuántas veces le dijiste a alguien <em>"tenemos que vernos"</em> en el último tiempo?',
      visto: 'Visto',
      notas: 'El mensaje se escribe solo y queda en visto; del otro lado alguien empieza a contestar y nunca contesta. Mirar al jurado y dejar un silencio. No explicar nada: la pregunta vuelve al final.' },

    { tipo: 'marca', cap: 'La marca', quien: 'Andy', fondo: 'set',
      eye: 'Contexto de la marca', titulo: 'La yerba que <em>nació de una historia de amor.</em>',
      packs: ['tradicional', 'suave', 'original', 'especial', 'terere'],
      desde: 1978, hasta: 2026,
      hitos: [
        { n: '1978', t: 'Nace Romance', d: '“del amor de un hombre por una mujer”: la categoría se nombra por lugares o apellidos; Romance, por un vínculo.' },
        { n: '126', t: 'años después', d: 'Gerula S.A. sigue siendo familiar y vendió 5,7 millones de kilos en 2025.' }],
      dib: [['corazon', 90, 16, 10, 12], ['paquete', 93, 80, 10, -6]],
      fuente: 'Gerula S.A. (s.f.); INYM (2026).',
      notas: 'Tres datos y seguir: quién, para quién y hace cuánto. El nombre es el activo: el vínculo ya está en el paquete.' },

    { tipo: 'problema', cap: 'El problema', quien: 'Guni', fondo: 'papel',
      eye: 'La problemática de Romance', num: 69, dec: 0, suf: '%',
      titulo: 'no conoce Romance. <i>Está en la góndola y no la registran.</i>',
      diez: ['7 de cada 10', 'no saben que existe', '3 sí la conocen'],
      cifras: [['15,6%', 'la reconoce entre catorce marcas'], ['3,0%', 'declara consumirla']],
      asoc: { titulo: 'Y sin embargo, al leer “Romance” piensan en…', filas: [['Amor o pareja', 66.7], ['Cercanía y calidez', 38.0], ['Familia', 22.8], ['Compartir', 21.1]] },
      conclusion: 'No es un problema de imagen. <b>Es de notoriedad:</b> la marca tiene un significado que nadie ve.',
      fuente: 'Encuesta propia, 25/8 al 6/9 de 2026 (n = 403). Asociaciones: respuesta múltiple.',
      dib: [['paquete', 93, 78, 10, 8]],
      notas: 'La problemática es de Romance, no del mate: una marca con distribución nacional que el público joven no registra.' },

    { tipo: 'obj2', cap: 'El problema', quien: 'Guni', fondo: 'rojo',
      eye: 'Objetivo de marketing', pack: 'tradicional', num: 4, dec: 0, pre: '+', suf: '%',
      titulo: 'de consumo de Romance <i>en un año.</i>',
      lead: 'Aumentar el consumo de la yerba Romance <em>un 4%</em> entre personas de 21 a 32 años del AMBA, en el plazo de un año desde el lanzamiento.',
      datos: [['3,0% → 7,0%', 'consumo declarado: hoy y proyección'], ['228.000 kg', 'adicionales por año']],
      equiv: { titulo: '228.000 kilos es como…', items: [
        { n: '8', t: 'camiones completos', d: 'de 28 toneladas cada uno', camiones: 8 },
        { n: '625', t: 'kilos más por día', d: 'todos los días del año' },
        { n: '4,5 M', t: 'de mates preparados', d: 'a 50 g de yerba por mate' }] },
      dib: [['mate', 90, 22, 13, 10]],
      notas: 'Es una meta, no un resultado. Las bases salen de la encuesta propia. Las equivalencias son cuentas propias para dar magnitud: 228 t ÷ 28 t por camión ≈ 8; 228.000 kg ÷ 365 ≈ 625 kg por día; 228.000 kg ÷ 50 g ≈ 4,5 millones de mates.' },

    { tipo: 'solucion', cap: 'La solución', quien: 'Guni', fondo: 'papel',
      eye: 'Cómo se resuelve', titulo: 'Que la conozcan <em>por lo que ya significa.</em>',
      lead: 'Romance ya se asocia con el vínculo. Falta que el target la vea, la pruebe y la encuentre.',
      pasos: [
        ['Que la vean', 'Una campaña de posicionamiento que une el nombre Romance con el mate como excusa para encontrarse.', 'img/sillon-padre-hijo.jpg'],
        ['Que la prueben', '12.000 muestras de 100 g.', 'img/c-pack.jpg'],
        ['Que la encuentren', 'Presencia donde el público ya está: streaming, creadores, góndola y delivery.', 'img/kiosco.jpg']],
      notas: 'Puente entre el problema y el objetivo de comunicación: el 69% no la conoce (que la vean), solo el 3% la consume (que la prueben) y por eso la meta es llegar al 60% del target. Posicionamiento y no reconocimiento: no es “acá estoy”, es “soy esto”. Notoriedad y significado se construyen juntos.' },

    { tipo: 'objetivo', cap: 'La solución', quien: 'Guni', fondo: 'verde',
      eye: 'Objetivo de comunicación', num: 60, dec: 0, suf: '%',
      titulo: 'del target <i>en tres meses.</i>',
      lead: 'Dar a conocer Romance como una herramienta de relacionamiento social ("lubricante social") al 60% del target, entre el 5 de abril y el 27 de junio de 2027.',
      datos: [['868.506', 'personas a alcanzar']],
      equiv: { titulo: '868.506 personas es como…', items: [
        { n: '9', t: 'días de Lollapalooza agotados', d: 'a unas 100.000 personas por día' },
        { n: '58', t: 'Movistar Arena llenos', d: 'a unas 15.000 personas cada uno' },
        { n: '434.253', t: 'mates de a dos', d: 'si cada uno se sienta con alguien' }] },
      notas: 'Marketing es consumo en doce meses; comunicación es conocimiento y significado en doce semanas. Las equivalencias son cuentas propias para dar magnitud: 868.506 ÷ 100.000 (asistencia aproximada por día de Lollapalooza Argentina) ≈ 9; ÷ 15.000 (capacidad aproximada del Movistar Arena) ≈ 58; ÷ 2 = 434.253 mates compartidos.' },

    { tipo: 'target', cap: 'El target', quien: 'Guni', fondo: 'set',
      eye: 'A quién le hablamos', titulo: 'Jóvenes que ya <em>eligen su yerba.</em>',
      edad: { min: 16, max: 40, tramos: [[16, 20, 'De contacto'], [21, 32, 'Target'], [33, 40, 'Secundaria']] },
      nse: [['ABC1', 0], ['C2', 1], ['C3', 1], ['D1', 1], ['D2 · E', 0]],
      zona: 'CABA y GBA', momento: 'Estudian o trabajan',
      universo: { n: '1.447.510' },
      clustersEye: 'Dos clústeres',
      clusters: [
        { n: '01', nombre: '"Ceba solo en la facultad"', edad: '21 a 27 años', de: 21, a: 27,
          rasgos: ['Termina la carrera o arranca su primer trabajo', 'El mate es su compañía: lo toma solo, con un stream de fondo', 'Todavía no tiene "su" yerba'], rol: 'Lograr la prueba' },
        { n: '02', nombre: '"Recién independizado"', edad: '28 a 32 años', de: 28, a: 32,
          rasgos: ['Vive solo y tiene trabajo estable', 'Extraña la ronda, pero si nadie la propone, no pasa', 'Las compras de la casa ya las hace él: la yerba también'], rol: 'Ser la yerba habitual del hogar' }],
      comun: 'En común: toman mate solos frente a una pantalla. Y cuando alguien les ofrece uno, siempre dicen que sí.',

      rasgo: 'Deciden y pagan su propia yerba.',
      notas: 'Fuente: brief, apartados 6.3.5 y 6.3.6. Las audiencias secundaria y de contacto no se cuantifican. ABC1 queda afuera porque elige premium; D2/E, porque elige por precio mínimo (ya lo cubren El Chasqui y Don Carlos). Viven solos, con amigos o en pareja.' },

    { tipo: 'indicadores', cap: 'El insight', quien: 'Andy', fondo: 'verde',
      eye: 'Lo que encontramos', titulo: 'El mate se toma de manera cada vez más individual. <i>Pero se sigue relacionando con "compartir".</i>',
      a: { k: 'La práctica', num: 59.7, dec: 1, suf: '%', t: 'toma mate más veces solo que acompañado.' },
      b: { k: 'El significado', num: 81.6, dec: 1, suf: '%', t: 'cree que compartir mate genera cercanía y confianza.' },
      aviso: '', conclusion: 'La práctica cambió. <em>El significado, no.</em>',
      notas: 'Bases: Conducta habitual · consumidores semanales (n = 315) / Acuerdo con la frase, escala 1 a 5 (M = 4,25) · n = 403. Para el docente de investigación: muestra no probabilística por conveniencia, 403 casos, más una entrevista en profundidad. El detalle está en Fuentes (tecla F).' },

    { tipo: 'insight', cap: 'El insight', quien: 'Andy', fondo: 'rojo',
      eye: 'Insight',
      titulo: 'Nadie rechaza un mate cuando se lo ofrecen. <i>El problema es que la juntada cada vez ocurre menos.</i>',
      remate: 'El mate no perdió deseo: perdió ocasiones.',
      datos: [],
      fuente: 'Encuesta propia. Los dos primeros datos: consumo esporádico (n = 88).',
      dib: [['mate', 92, 16, 12, 14]],
      notas: 'Datos de apoyo (encuesta propia): 40,9% de quienes casi no toman mate lo tomaría si alguien se lo ofreciera; 31,8% no prepara mate si nadie más lo hace (consumo esporádico, n = 88); 81,6% cree que compartirlo genera cercanía y confianza. Textual de la tesis: “Nadie rechaza un mate cuando se lo ofrecen y todos dicen que sí a la juntada; el problema es que la juntada cada vez ocurre menos. El mate no perdió deseo, perdió ocasiones”.' },

    { tipo: 'concepto', cap: 'El concepto', quien: 'Andy', fondo: 'set',
      eye: 'Concepto',
      antes: '“Te debo unos mates.”', antes2: 'La frase ya existía. Le faltaba una marca.', boton: 'Abrir',
      titular: 'Te debía mucho más que un mate.', campana: 'El mate que te debo', izq: 'La deuda más linda', der: 'de pagar',
      firma: 'Siempre hay tiempo para un mate.',
      fotos: [
        { img: 'img/sillon-padre-hijo.jpg', titular: 'Te debía mucho más que un mate.', alt: 'Padre e hijo comparten un mate en el sillón' },
        { img: 'img/sillon-amigas.jpg', titular: 'Siempre hay tiempo para un mate.', alt: 'Dos amigas comparten un mate en el sillón' },
        { img: 'img/sillon-madre-hija.jpg', titular: 'Te debía mucho más que un mate.', alt: 'Abuela y nieta comparten un mate en el sillón' }],
      dib: [['sobre', 10, 24, 12, -12], ['corazon', 90, 22, 9, 10], ['mate', 88, 74, 12, 8], ['estampilla', 9, 76, 10, 8]],
      notas: 'El concepto es “El mate que te debo”. Va solo, sin imagen, con la distribución de textos del key visual. El concepto convierte cada encuentro pendiente en una deuda y a Romance en la forma de saldarla.' },

    { tipo: 'razones', cap: 'Reason why', quien: 'Andy', fondo: 'papel',
      eye: 'Reason why del concepto', titulo: 'No lo inventamos. <em>Lo encontramos.</em>',
      items: [
        ['Cómo llegamos', '"Te debo unos mates" ya lo decía todo el mundo.', 'corazon'],
        ['Por qué funciona', 'El 81,6% ya cree que compartir un mate acerca. Solo faltaba la excusa.', 'mate'],
        ['Cómo responde al objetivo', 'Une el nombre Romance con el gesto de compartir.', 'paquete']],
      tono: '',
      notas: 'Corrección de la segunda entrega: no confundir reason to believe con reason why de concepto. El reason why es cómo llegamos al concepto, por qué funciona y cómo responde al objetivo de comunicación. Cómo llegamos: de la investigación, el mate se toma cada vez más solo pero nadie lo rechaza si se lo ofrecen, y la frase ya estaba en la calle. Por qué funciona: no hay que convencer a nadie, convierte lo pendiente en una acción concreta. Objetivo: el público no escucha que Romance acerca a las personas, lo ve. Si preguntan por los reasons to believe (aparte): el nombre y el isotipo de las dos manos; sabor suave y 12.000 muestras de 100 g; 7,6% más barata que el promedio ($4.800 el kilo). Tono: humor de observación para instalar el problema; emoción contenida para resolverlo.' },

    /* ---------------- PIEZAS: solo se muestran ---------------- */
    { tipo: 'ronda', cap: 'Las piezas', fondo: 'tinta',
      eye: 'Las piezas', titulo: 'Piezas <em>creativas.</em>', pista: 'Arrastrá para girar',
      cinta: ['El mate que te debo', 'Siempre hay tiempo para un mate', 'Te debía mucho más que un mate'],
      notas: 'Las piezas giran borrosas para no adelantar nada: cada una se desbloquea cuando ya se mostró. Girar una vuelta y arrancar por el grupo 01.' },

    { tipo: 'divisor', cap: 'Las piezas', loop: 'c-buzon', fondo: 'rojo', n: '01', titulo: 'Se presenta <i>la idea.</i>',
      lead: 'La campaña sale al aire y pone nombre a algo que todos decimos: primero instala la deuda, después muestra cómo se paga.', cuantas: 3 },
    { tipo: 'pieza', cap: 'Las piezas', n: 1, nombre: 'Video de lanzamiento', medio: 'Instagram · TikTok · YouTube · 49 s', video: 'video/lanzamiento.mp4', img: 'img/p-lanzamiento.jpg', alt: 'Una joven sentada en un sillón de cuero, en un set rosado, con un mate al lado' },
    { tipo: 'pieza', cap: 'Las piezas', n: 2, nombre: 'Gráfica: el sillón solo', medio: 'Gráfica de lanzamiento', img: 'img/sillon.png', alt: 'Gráfica con el sillón de cuero vacío' },
    { tipo: 'pieza', cap: 'Las piezas', n: 3, nombre: 'Dinámica en Nadie Dice Nada', medio: 'Luzu TV · semana del 12 de abril', img: 'img/ndn.png', alt: 'Acción en Nadie Dice Nada: el buzón llega a la mesa' },

    { tipo: 'divisor', cap: 'Las piezas', loop: 'c-buzon', fondo: 'tinta', n: '02', titulo: 'Refuerzo <i>de la idea.</i>',
      lead: 'El propósito de estas acciones es reforzar el mensaje publicitario: el buzón, Creevy, el kiosco y el cine repiten "El mate que te debo" fuera de las redes y lo convierten en algo que se vive.', cuantas: 4 },
    { tipo: 'pieza', cap: 'Las piezas', n: 4, nombre: 'Video BTL: el Buzón Romance', medio: 'Isla en Coto y Jumbo · 37 s', video: 'video/buzon.mp4', img: 'img/p-buzon.jpg', alt: 'Isla de Romance en un supermercado, con un buzón rojo y una promotora' },
    { tipo: 'pieza', cap: 'Las piezas', n: 5, nombre: 'Acción con Agustín Creevy', medio: 'YouTube e Instagram · 22/4, 20/5 y 10/6', img: 'img/creevy.png', alt: 'Colaboración con Agustín Creevy' },
    { tipo: 'pieza', cap: 'Las piezas', n: 6, nombre: 'Kiosco itinerante', medio: 'Plazas y universidades · 10 jornadas', img: 'img/kiosco.jpg', alt: 'Camión color crema de Romance con un kiosco abierto y gente haciendo fila' },

    { tipo: 'pieza', cap: 'Las piezas', n: 7, nombre: 'Spot de cine: “Apagá tu celular”', medio: 'Cinemark y Cinépolis · junio · 26 s', video: 'video/cine.mp4', img: 'img/p-cine.jpg', alt: 'Sala de cine con el spot de Romance en pantalla' },

    { tipo: 'divisor', cap: 'Las piezas', loop: 'c-buzon', fondo: 'rojo', n: '03', titulo: 'El momento <i>de compra.</i>',
      lead: 'La idea de estos formatos es estar presentes e impactar al usuario en el momento justo de la intención de compra.', cuantas: 2 },
    { tipo: 'pieza', cap: 'Las piezas', n: 8, nombre: 'Rappi: push y sampling', medio: 'Rappi Turbo · muestra de 100 g y postal', img: 'img/rappi.png', alt: 'Notificaciones de Rappi y bolsa con una muestra de Romance' },
    { tipo: 'pieza', cap: 'Las piezas', n: 9, nombre: 'Mercado Ads', medio: 'Brand Ads y keywords', img: 'img/mercado.png', alt: 'Anuncio de marca de Romance en Mercado Libre' },

    { tipo: 'divisor', cap: 'Las piezas', loop: 'c-buzon', fondo: 'tinta', n: '04', titulo: 'Cierre <i>de campaña.</i>',
      lead: 'La etapa final muestra cómo se desenvolvió la campaña: cómo fluyó el BTL y qué resultados dejó, contado con una impronta emotiva.', cuantas: 8 },
    { tipo: 'pieza', cap: 'Las piezas', n: 10, nombre: 'Entrevista 1: Andy y Juli', medio: 'Testimonial · 1:10', video: 'video/amigas.mp4', img: 'img/p-amigas.jpg', alt: 'Dos amigas se abrazan junto al sillón' },
    { tipo: 'pieza', cap: 'Las piezas', n: 11, nombre: 'Entrevista 2: Facu y Guillermo', medio: 'Testimonial · 1:38', video: 'video/padre.mp4', img: 'img/p-padre.jpg', alt: 'Un padre y su hijo comparten un mate' },
    { tipo: 'pieza', cap: 'Las piezas', n: 12, nombre: 'Entrevista 3: Lili y Mika', medio: 'Testimonial · 1:40', video: 'video/abuela.mp4', img: 'img/p-abuela.jpg', alt: 'Una abuela y su nieta ríen con un mate en la mano' },
    { tipo: 'pieza', cap: 'Las piezas', n: 13, nombre: 'Gráfica 1', medio: 'Gráfica', img: 'img/amigas.png', alt: 'Gráfica con dos amigas en el sillón' },
    { tipo: 'pieza', cap: 'Las piezas', n: 14, nombre: 'Gráfica 2', medio: 'Gráfica · key visual', img: 'img/padre.jpg', alt: 'Gráfica con un padre y su hijo en el sillón' },
    { tipo: 'pieza', cap: 'Las piezas', n: 15, nombre: 'Gráfica 3', medio: 'Gráfica', img: 'img/abuela.jpg', alt: 'Gráfica con una abuela y su nieta en el sillón' },
    { tipo: 'pieza', cap: 'Las piezas', n: 16, nombre: 'Adaptaciones Instagram: feed', medio: 'Posteos', img: 'img/posteos.png', alt: 'Cuatro posteos de Instagram con las gráficas' },
    { tipo: 'pieza', cap: 'Las piezas', n: 17, nombre: 'Adaptaciones Instagram: historias', medio: 'Historias', img: 'img/historias.png', alt: 'Cuatro historias de Instagram en formato vertical' },

    /* ---------------- MEDIOS ---------------- */
    { tipo: 'escalera', cap: 'Reparto de medios', quien: 'Guni', fondo: 'papel',
      eye: 'Reparto de medios', titulo: 'Cada medio tiene <em>un propósito.</em>',
      pasos: [
        { n: '01', nombre: 'Conocer', meta: '63,2%', metad: 'del target va a ver la campaña', obj: 'Alcance y frecuencia', sop: 'Redes, streaming, cine y Kiosco Romance', kpi: '' },
        { n: '02', nombre: 'Significar', meta: '40%', metad: 'va a asociar Romance con compartir', obj: 'Romance = compartir', sop: 'Streaming, creadores y cine', kpi: '' },
        { n: '03', nombre: 'Probar', meta: '12.000', metad: 'personas van a probar la yerba', obj: 'El producto en mano', sop: 'Buzón en el súper y sampling de Rappi', kpi: '' },
        { n: '04', nombre: 'Comprar', meta: '+4%', metad: 'de consumo de Romance en un año', obj: 'Aparecer cuando buscan', sop: 'Retail media y stoppers', kpi: '' }],
      fuente: 'Tabla 19 de la tesis. Meta de medios: 60% del target × frecuencia 3 = 180 iGRP; el plan estima 63,2% y 199,7 iGRP.',
      notas: 'La docente de medios no comparte descartar TV y radio: defender con costo por contacto en el target (cuadro en Fuentes, tecla F).' },

    { tipo: 'calendario', cap: 'Flowchart', quien: 'Andy', fondo: 'tinta',
      eye: 'Flowchart · 5 de abril al 27 de junio de 2027', titulo: 'Doce semanas, <em>tres momentos.</em>',
      pctQue: 'de la inversión', ayuda: 'Cada barra marca las semanas en que ese medio está al aire.',
      meses: [
        { nombre: 'Abril', fase: 'Lanzamiento', pct: '35%', sem: 4, corto: 'Se instala la deuda y se presenta el Buzón.', d: 'Instala la deuda y presenta el Buzón: video de lanzamiento, dinámica en Nadie Dice Nada, primera pieza de los creadores, primer push y arranque del sampling.' },
        { nombre: 'Mayo', fase: 'Sostén', pct: '22%', sem: 5, corto: 'Baja la presión y se sostiene la frecuencia.', d: 'Baja la presión y sostiene la frecuencia: redes, retail media y BTL, un PNT en Luzu y otro en Vorterix, nuevas piezas de Creevy y Sofi Martínez.' },
        { nombre: 'Junio', fase: 'Cierre', pct: '43%', sem: 3, corto: 'Se suma el cine y se cierra.', d: 'Suma cobertura con “Apagá tu celular” en cine. Última pieza de los creadores, nuevo PNT y segundo push de Rappi.' }],
      fechas: ['5/4', '12/4', '19/4', '26/4', '3/5', '10/5', '17/5', '24/5', '31/5', '7/6', '14/6', '21/6'],
      grupos: [
        { nombre: 'Redes', filas: [['Instagram, TikTok y YouTube', '1-12']] },
        { nombre: 'Streaming', filas: [['Luzu y Vorterix', '2,3,6,7,10,11']] },
        { nombre: 'Creadores', filas: [['Agustín Creevy', '3,7,10'], ['Sofi Martínez', '2,6,10'], ['El Trinche', '2,10']] },
        { nombre: 'Vía pública y cine', filas: [['Kiosco Romance', '1-7,9-11'], ['Cine', '10-12']] },
        { nombre: 'Punto de venta y prueba', filas: [['Isla del Buzón y stoppers', '1-12'], ['Sampling Rappi', '1-7']] },
        { nombre: 'Retail media', filas: [['Mercado Ads y patrocinados', '1-12'], ['Push Rappi', '1,10']] }],
      fuente: 'Tabla 27 de la tesis. Los porcentajes son el reparto mensual de la inversión en medios.',
      notas: 'Esquema pulsante: base continua y picos en abril (lanzamiento) y junio (cine). La dinámica en Nadie Dice Nada es la semana del 12 de abril.' },

    { tipo: 'metodo', cap: 'Cómo se calculó', quien: 'Guni', fondo: 'rojo',
      eye: 'Cómo se calculó el presupuesto', titulo: 'Objetivo <em>y tarea.</em>',
      lead: 'El método de Kotler y Keller: primero el objetivo, después las tareas para cumplirlo, y recién ahí cuánto cuestan.',
      pasos: [
        ['Objetivo', '60% del target, 3 veces', '180 iGRP'],
        ['Tareas', 'medios, producción y medición', '8 rubros'],
        ['Costo', 'con IVA y comisión de agencia', '$315 M']],
      barra: ['$315 M', 'la campaña', '$27.360 M', 'ventas de Romance en un año'],
      pct: '1,2%', pctt: 'de lo que Romance vende en un año.',
      pctd: '$315 M sobre $27.360 M: 5,7 millones de kilos a $4.800, precio de góndola.',
      cada: 'La campaña cuesta lo que Romance vende en <em>4 días.</em>', dias: 4, diat: 'Día', de: 'de 365',
      notas: 'Método de objetivo y tarea (Kotler y Keller, 2016; apartado 8.1.1 de la tesis). Neto $241.046.832 × 1,21 (IVA) × 1,08 (comisión) = $315.000.000. El 1,2% es cuenta propia: 315 ÷ 27.360 = 1,15%. Los 4 días: 1,15% de 365 = 4,2 días de venta. Está calculado sobre precio de góndola, no sobre la facturación de Gerula. Sobre el margen anual (5,7 M kg × $850 = $4.845 M) es el 6,5%.' },

    { tipo: 'inversion', cap: 'Presupuesto', quien: 'Guni', fondo: 'rojo',
      eye: 'Presupuesto', total: 315, totald: 'millones de pesos', frase: 'La primera campaña paga de la marca.', aclara: 'Con IVA y comisión de agencia',
      cab: ['Medio', '%', 'Monto'],
      filas: [
        ['Redes', 'Instagram, TikTok y YouTube', 8.1, '$25,5 M'],
        ['Streaming', 'Luzu y Vorterix', 15.7, '$49,4 M'],
        ['Creadores', 'Creevy, Sofi Martínez y El Trinche', 11.5, '$36,2 M'],
        ['Vía pública y cine', 'Kiosco Romance y cine', 26.1, '$82,3 M'],
        ['Punto de venta y prueba', 'Isla del Buzón, stoppers y sampling', 9.0, '$28,2 M'],
        ['Retail media', 'Mercado Ads, patrocinados y push', 7.9, '$24,9 M'],
        ['Producción', 'Piezas, stand, camión y muestras', 20.0, '$63,0 M'],
        ['Medición', 'Encuesta pre y post', 1.7, '$5,4 M']],
      notas: 'Fuente: tabla 17 de la tesis. Pesos de noviembre de 2026. Neto: $241.046.832. Mismo orden que el flowchart. Es la primera campaña paga de la marca; método de objetivo y tarea.' },

    { tipo: 'pago2', cap: 'Recupero', quien: 'Guni', fondo: 'papel',
      eye: 'Recupero de la inversión', titulo: '¿Cuándo se paga <em>la campaña?</em>',
      num: '20', unidad: 'meses', meta: 20, total: 24,
      marcas: [[12, 'Mes 12', '61% recuperado'], [20, 'Mes 20', 'campaña paga']],
      despues: ['Después', '+$16 M por mes'], escala: [0, 6, 12, 18, 24], escalat: 'meses',
      cuenta: [['228.000 kg', 'más por año (+4%)'], ['× $850', 'de margen por kilo'], ['= $193,7 M', 'por año']],
      notas: 'Es una proyección que depende de cumplir el +4%. No es un resultado. 228.000 kg × $850 de margen = $193,7 M por año, unos $16,1 M por mes. Al primer año se recupera el 61% de los $315 M; en el mes 20 la campaña está paga y desde ahí suma unos $16 M de ganancia por mes (apartado 8.1.2 de la tesis).' },

    { tipo: 'final', cap: 'Cierre', quien: 'Andy y Guni', fondo: 'tinta',
      eye: '',
      pregunta: '',
      titulo: 'Hoy pueden <em>saldar esa deuda pendiente.</em>',
      lead: 'Se llevan una carta y una yerba Romance.|Escríbanle a esa persona y devuelvan el tiempo que le deben.',
      campana: 'El mate que te debo', gracias: 'Gracias.',
      notas: 'Vuelve la pregunta del principio y ahora tiene respuesta. Entregar las cartas y las yerbas al jurado en este momento. Agradecer.' }
  ]
};
