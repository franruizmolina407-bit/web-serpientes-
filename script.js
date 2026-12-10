// =====================================================
//  DATOS DE LAS ESPECIES
//  "wiki" es el título del artículo en Wikipedia (inglés),
//  de ahí sacamos la foto automáticamente.
// =====================================================
const especies = [
  { nombre: "Cobra real", cientifico: "Ophiophagus hannah", tipo: "venenosa", emoji: "🐍", wiki: "King_cobra",
    resumen: "La serpiente venenosa más larga del mundo.",
    desc: "Puede levantar un tercio de su cuerpo del suelo y mirar a un humano a los ojos. Se alimenta casi solo de otras serpientes, y es la única que construye un nido para sus huevos.",
    largo: 5.5, zona: "Sudeste asiático e India", dieta: "Otras serpientes", peligro: 5 },
  { nombre: "Mamba negra", cientifico: "Dendroaspis polylepis", tipo: "venenosa", emoji: "⚡", wiki: "Black_mamba",
    resumen: "Una de las serpientes más rápidas del planeta.",
    desc: "Su nombre no viene del color de su piel (que es gris oliva), sino del interior de su boca, completamente negro. Puede moverse a unos 20 km/h en distancias cortas.",
    largo: 4.3, zona: "África subsahariana", dieta: "Roedores y aves", peligro: 5 },
  { nombre: "Taipán del interior", cientifico: "Oxyuranus microlepidotus", tipo: "venenosa", emoji: "☠️", wiki: "Inland_taipan",
    resumen: "El veneno más potente de todas las serpientes terrestres.",
    desc: "A pesar de su veneno extremo es muy tímida y vive en zonas remotas de Australia, así que casi no hay mordeduras registradas. Cambia de color con las estaciones.",
    largo: 2.5, zona: "Centro de Australia", dieta: "Pequeños mamíferos", peligro: 5 },
  { nombre: "Víbora de Gabón", cientifico: "Bitis gabonica", tipo: "venenosa", emoji: "🍂", wiki: "Gaboon_viper",
    resumen: "Los colmillos más largos de cualquier serpiente.",
    desc: "Sus colmillos pueden medir hasta 5 cm. Su patrón geométrico la camufla perfectamente entre las hojas secas del suelo de la selva.",
    largo: 2, zona: "Selvas de África", dieta: "Roedores y aves", peligro: 4 },
  { nombre: "Cascabel diamante", cientifico: "Crotalus atrox", tipo: "venenosa", emoji: "🎵", wiki: "Western_diamondback_rattlesnake",
    resumen: "Avisa con su famoso cascabel antes de atacar.",
    desc: "El cascabel está hecho de segmentos de queratina que se añaden con cada muda. Lo hace vibrar unas 60 veces por segundo como advertencia.",
    largo: 2.1, zona: "EE. UU. y México", dieta: "Roedores y conejos", peligro: 4 },
  { nombre: "Anaconda verde", cientifico: "Eunectes murinus", tipo: "constrictora", emoji: "🌊", wiki: "Green_anaconda",
    resumen: "La serpiente más pesada del mundo.",
    desc: "Puede superar los 200 kg. Pasa la mayor parte del tiempo en ríos y pantanos, con los ojos y la nariz en lo alto de la cabeza para respirar y ver sin salir del agua.",
    largo: 6, zona: "Amazonía y Orinoco", dieta: "Capibaras, caimanes y peces", peligro: 3 },
  { nombre: "Pitón reticulada", cientifico: "Malayopython reticulatus", tipo: "constrictora", emoji: "🧩", wiki: "Reticulated_python",
    resumen: "La serpiente más larga del planeta.",
    desc: "Su patrón de escamas parece una red (de ahí su nombre). Es una excelente nadadora y ha llegado a colonizar islas pequeñas nadando por el mar.",
    largo: 7, zona: "Sudeste asiático", dieta: "Mamíferos y aves", peligro: 3 },
  { nombre: "Boa esmeralda", cientifico: "Corallus caninus", tipo: "constrictora", emoji: "💚", wiki: "Emerald_tree_boa",
    resumen: "Una joya verde que vive en los árboles.",
    desc: "Descansa enrollada sobre las ramas con la cabeza en el centro. Las crías nacen rojas o naranjas y se vuelven verdes al crecer.",
    largo: 1.8, zona: "Amazonía", dieta: "Roedores y aves", peligro: 2 },
  { nombre: "Serpiente del maíz", cientifico: "Pantherophis guttatus", tipo: "inofensiva", emoji: "🌽", wiki: "Corn_snake",
    resumen: "Dócil y colorida, muy popular como mascota.",
    desc: "Su nombre viene de que se veía cerca de los graneros de maíz cazando ratones, y de que su vientre parece una mazorca de maíz indio.",
    largo: 1.5, zona: "Sureste de EE. UU.", dieta: "Ratones", peligro: 1 },
  { nombre: "Culebra de collar", cientifico: "Natrix natrix", tipo: "inofensiva", emoji: "🎭", wiki: "Grass_snake",
    resumen: "Una actriz: se hace la muerta cuando se asusta.",
    desc: "Si se siente amenazada se tumba boca arriba, abre la boca y saca la lengua. Es muy común en Europa cerca de ríos y estanques.",
    largo: 1.2, zona: "Europa", dieta: "Ranas y peces", peligro: 1 },
  { nombre: "Serpiente rey de California", cientifico: "Lampropeltis californiae", tipo: "inofensiva", emoji: "👑", wiki: "California_kingsnake",
    resumen: "Se come incluso a las serpientes de cascabel.",
    desc: "Es inmune al veneno de las cascabel y las caza. Sus bandas blancas y negras la hacen una de las más reconocibles.",
    largo: 1.2, zona: "Oeste de EE. UU.", dieta: "Roedores, lagartos y serpientes", peligro: 1 },
  { nombre: "Serpiente voladora", cientifico: "Chrysopelea paradisi", tipo: "inofensiva", emoji: "🪂", wiki: "Chrysopelea_paradisi",
    resumen: "Planea de árbol en árbol aplanando su cuerpo.",
    desc: "Se lanza desde las ramas, aplana el cuerpo y ondula en el aire para planear hasta 100 metros. Tiene un veneno muy suave, inofensivo para las personas.",
    largo: 1.2, zona: "Sudeste asiático", dieta: "Lagartijas", peligro: 1 },
];

// =====================================================
//  FOTOS DESDE WIKIPEDIA
// =====================================================
const cacheFotos = {};

function obtenerFoto(titulo) {
  if (!cacheFotos[titulo]) {
    cacheFotos[titulo] = fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${titulo}`)
      .then(r => (r.ok ? r.json() : null))
      .then(datos => {
        if (!datos || !datos.thumbnail) return null;
        const pequena = datos.thumbnail.source;
        // pedimos una versión más grande cambiando el ancho de la miniatura
        // (Wikimedia solo acepta ciertos anchos: 500, 960, 1280…)
        return { pequena, grande: pequena.replace(/\/\d+px-/, "/960px-"), url: datos.content_urls.desktop.page };
      })
      .catch(() => null);
  }
  return cacheFotos[titulo];
}

function ponerFoto(img, contenedor, especie, grande = false) {
  contenedor.classList.add("cargando");
  obtenerFoto(especie.wiki).then(foto => {
    if (!foto) {
      contenedor.classList.remove("cargando");
      contenedor.insertAdjacentHTML("beforeend", `<span class="emoji-reserva">${especie.emoji}</span>`);
      return;
    }
    img.onload = () => { img.classList.add("lista"); contenedor.classList.remove("cargando"); };
    // si la versión grande no existe, usamos la pequeña
    img.onerror = () => { img.onerror = null; img.src = foto.pequena; };
    img.src = grande ? foto.grande : foto.pequena.replace(/\/\d+px-/, "/500px-");
    img.alt = `Foto de ${especie.nombre}`;
  });
}

// =====================================================
//  TARJETAS DE ESPECIES (filtro + buscador)
// =====================================================
const lista = document.getElementById("lista-especies");
const buscador = document.getElementById("buscador");
const sinResultados = document.getElementById("sin-resultados");
let filtroActual = "todas";

function pintarEspecies() {
  const texto = buscador.value.trim().toLowerCase();
  const filtradas = especies.filter(e =>
    (filtroActual === "todas" || e.tipo === filtroActual) &&
    (e.nombre.toLowerCase().includes(texto) || e.cientifico.toLowerCase().includes(texto))
  );

  sinResultados.hidden = filtradas.length > 0;
  lista.innerHTML = filtradas.map((e, i) => `
    <article class="especie" style="--i:${i}" data-indice="${especies.indexOf(e)}" tabindex="0">
      <div class="foto">
        <img loading="lazy" alt="">
        <span class="etiqueta ${e.tipo}">${e.tipo}</span>
      </div>
      <div class="especie-info">
        <h3>${e.nombre}</h3>
        <p class="cientifico">${e.cientifico}</p>
        <p class="resumen">${e.resumen}</p>
        <div class="stats"><span>📏 hasta ${formatoMetros(e.largo)}</span><span>🌍 ${e.zona}</span></div>
      </div>
    </article>
  `).join("");

  lista.querySelectorAll(".especie").forEach(tarjeta => {
    const especie = especies[tarjeta.dataset.indice];
    ponerFoto(tarjeta.querySelector("img"), tarjeta.querySelector(".foto"), especie);
    tarjeta.addEventListener("click", () => abrirModal(especie));
    tarjeta.addEventListener("keydown", ev => { if (ev.key === "Enter") abrirModal(especie); });
    efectoInclinacion(tarjeta);
  });
}

function formatoMetros(m) {
  return m.toLocaleString("es-ES") + " m";
}

document.querySelectorAll(".filtro").forEach(boton => {
  boton.addEventListener("click", () => {
    document.querySelector(".filtro.activo").classList.remove("activo");
    boton.classList.add("activo");
    filtroActual = boton.dataset.filtro;
    pintarEspecies();
  });
});
buscador.addEventListener("input", pintarEspecies);
pintarEspecies();

// Efecto 3D: la tarjeta se inclina siguiendo el ratón
function efectoInclinacion(el) {
  if (!window.matchMedia("(hover: hover)").matches) return;
  el.addEventListener("mousemove", ev => {
    const r = el.getBoundingClientRect();
    const x = (ev.clientX - r.left) / r.width - 0.5;
    const y = (ev.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-6px)`;
  });
  el.addEventListener("mouseleave", () => { el.style.transform = ""; });
}

// =====================================================
//  MODAL CON DETALLES
// =====================================================
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");

function abrirModal(e) {
  modalImg.classList.remove("lista");
  modalImg.removeAttribute("src");
  ponerFoto(modalImg, modalImg.parentElement, e, true);
  document.getElementById("modal-nombre").textContent = e.nombre;
  document.getElementById("modal-cientifico").textContent = e.cientifico;
  document.getElementById("modal-desc").textContent = e.desc;
  document.getElementById("modal-largo").textContent = "hasta " + formatoMetros(e.largo);
  document.getElementById("modal-zona").textContent = e.zona;
  document.getElementById("modal-dieta").textContent = e.dieta;
  const etiqueta = document.getElementById("modal-etiqueta");
  etiqueta.className = "etiqueta " + e.tipo;
  etiqueta.textContent = e.tipo;
  document.getElementById("modal-wiki").href = "https://en.wikipedia.org/wiki/" + e.wiki;

  const barraPeligro = document.getElementById("modal-peligro");
  barraPeligro.style.width = "0";
  modal.classList.add("abierto");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("bloqueado");
  setTimeout(() => { barraPeligro.style.width = e.peligro * 20 + "%"; }, 50);
}

function cerrarModal() {
  modal.classList.remove("abierto");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("bloqueado");
}
modal.querySelectorAll("[data-cerrar]").forEach(el => el.addEventListener("click", cerrarModal));
document.addEventListener("keydown", ev => { if (ev.key === "Escape") cerrarModal(); });

// =====================================================
//  COMPARADOR DE TAMAÑOS
// =====================================================
const MAX_METROS = 7.5;
const barras = document.getElementById("barras");
const filasTamano = [...especies]
  .sort((a, b) => b.largo - a.largo)
  .slice(0, 8)
  .concat([{ nombre: "🧍 Persona", largo: 1.75, humano: true }]);

barras.style.setProperty("--humano", (1.75 / MAX_METROS) * 100 + "%");
barras.innerHTML = filasTamano.map((e, i) => `
  <div class="barra-fila">
    <span class="barra-nombre">${e.nombre}</span>
    <div class="barra-pista">
      <div class="barra ${e.humano ? "humano" : ""}" style="--w:${(e.largo / MAX_METROS) * 100}%; --i:${i}">${formatoMetros(e.largo)}</div>
    </div>
  </div>
`).join("");

// =====================================================
//  COBRA DEL INICIO
// =====================================================
const cobra = document.getElementById("cobra");
const hero = document.getElementById("inicio");
const siseo = document.getElementById("siseo");
const cobraMira = cobra.querySelector(".cobra-mira");
const pupilas = cobra.querySelectorAll(".pupila");
let atacando = false;

function atacar() {
  if (atacando) return;
  atacando = true;
  cobra.classList.add("ataca");
  hero.classList.add("temblor");
  siseo.classList.remove("mostrar");
  void siseo.offsetWidth; // reinicia la animación del bocadillo
  siseo.classList.add("mostrar");
  setTimeout(() => {
    cobra.classList.remove("ataca");
    hero.classList.remove("temblor");
    atacando = false;
  }, 900);
}

cobra.addEventListener("click", atacar);

// ataca sola de vez en cuando
setInterval(() => {
  if (document.visibilityState === "visible" && window.scrollY < window.innerHeight) atacar();
}, 6000);

// los ojos y la cabeza siguen al ratón
hero.addEventListener("mousemove", ev => {
  const r = cobra.getBoundingClientRect();
  const x = (ev.clientX - (r.left + r.width / 2)) / window.innerWidth;
  const y = (ev.clientY - (r.top + r.height * 0.25)) / window.innerHeight;
  cobraMira.style.transform = `rotate(${x * 14}deg)`;
  pupilas.forEach(p => p.setAttribute("transform", `translate(${x * 8} ${y * 5})`));
});
hero.addEventListener("mouseleave", () => {
  cobraMira.style.transform = "";
  pupilas.forEach(p => p.removeAttribute("transform"));
});

// =====================================================
//  DATOS CURIOSOS
// =====================================================
const datos = [
  "Las serpientes no tienen párpados: una escama transparente protege sus ojos.",
  "Pueden tragar presas más grandes que su cabeza porque su mandíbula inferior está dividida en dos.",
  "Mudan la piel entera varias veces al año, normalmente de una sola pieza.",
  "Algunas serpientes marinas pueden respirar parcialmente a través de la piel.",
  "Existen serpientes 'voladoras' en Asia que planean entre árboles aplanando el cuerpo.",
  "Las serpientes 'oyen' sintiendo las vibraciones del suelo a través de la mandíbula.",
  "Irlanda, Islandia y la Antártida son de los pocos lugares sin serpientes nativas.",
  "La serpiente más pequeña conocida, de Barbados, mide unos 10 cm.",
  "Una pitón puede pasar meses sin comer después de una gran presa.",
  "Algunas cobras escupen su veneno con precisión a los ojos a más de 2 metros.",
  "Las serpientes tienen un solo pulmón funcional: el otro es diminuto o no existe.",
];

const textoDato = document.getElementById("dato");
let ultimoDato = -1;

document.getElementById("btn-dato").addEventListener("click", () => {
  let i;
  do { i = Math.floor(Math.random() * datos.length); } while (i === ultimoDato);
  ultimoDato = i;
  textoDato.classList.add("cambiando");
  setTimeout(() => {
    textoDato.textContent = datos[i];
    textoDato.classList.remove("cambiando");
  }, 300);
});

// =====================================================
//  QUIZ
// =====================================================
const preguntas = [
  { q: "¿Con qué órgano 'huelen' las serpientes?", ops: ["La nariz", "La lengua", "Las escamas"], ok: 1 },
  { q: "¿Cuál es la serpiente más larga del mundo?", ops: ["Anaconda verde", "Cobra real", "Pitón reticulada"], ok: 2 },
  { q: "¿Qué hace la culebra de collar cuando se asusta?", ops: ["Se hace la muerta", "Cambia de color", "Silba"], ok: 0 },
  { q: "¿Las serpientes tienen párpados?", ops: ["Sí, dos", "No", "Solo las venenosas"], ok: 1 },
  { q: "¿De dónde viene el nombre de la mamba negra?", ops: ["Su piel negra", "El interior de su boca", "Vive de noche"], ok: 1 },
  { q: "¿Qué serpiente come otras serpientes de cascabel?", ops: ["Serpiente rey", "Boa esmeralda", "Serpiente del maíz"], ok: 0 },
];

let actual = 0, aciertos = 0;
const qProgreso = document.getElementById("quiz-progreso");
const qAvance = document.getElementById("quiz-avance");
const qPregunta = document.getElementById("quiz-pregunta");
const qOpciones = document.getElementById("quiz-opciones");
const qResultado = document.getElementById("quiz-resultado");
const qSiguiente = document.getElementById("quiz-siguiente");

function mostrarPregunta() {
  const p = preguntas[actual];
  qProgreso.textContent = `Pregunta ${actual + 1} de ${preguntas.length}`;
  qAvance.style.width = (actual / preguntas.length) * 100 + "%";
  qPregunta.textContent = p.q;
  qResultado.textContent = "";
  qSiguiente.hidden = true;
  qOpciones.innerHTML = "";
  p.ops.forEach((texto, i) => {
    const b = document.createElement("button");
    b.textContent = texto;
    b.style.setProperty("--i", i);
    b.addEventListener("click", () => responder(i, b));
    qOpciones.appendChild(b);
  });
}

function responder(i, boton) {
  const p = preguntas[actual];
  const botones = qOpciones.querySelectorAll("button");
  botones.forEach(b => (b.disabled = true));
  botones[p.ok].classList.add("correcta");
  if (i === p.ok) {
    aciertos++;
    qResultado.textContent = "¡Correcto! 🎉";
  } else {
    boton.classList.add("incorrecta");
    qResultado.textContent = "Casi… 🐍";
  }
  qSiguiente.textContent = actual < preguntas.length - 1 ? "Siguiente" : "Ver resultado";
  qSiguiente.hidden = false;
}

qSiguiente.addEventListener("click", () => {
  if (actual >= preguntas.length) { // botón "Reintentar"
    actual = 0; aciertos = 0;
    mostrarPregunta();
    return;
  }
  actual++;
  if (actual < preguntas.length) {
    mostrarPregunta();
  } else {
    qAvance.style.width = "100%";
    qProgreso.textContent = "Resultado final";
    qPregunta.textContent = `Acertaste ${aciertos} de ${preguntas.length}`;
    qOpciones.innerHTML = "";
    qResultado.textContent = aciertos === preguntas.length ? "¡Eres un experto en serpientes! 🏆" :
      aciertos >= preguntas.length / 2 ? "¡Muy bien! Casi experto 🐍" : "¡Sigue aprendiendo! 📚";
    qSiguiente.textContent = "Reintentar";
  }
});

mostrarPregunta();

// =====================================================
//  FORMULARIO (solo demo, no envía nada)
// =====================================================
document.getElementById("form-contacto").addEventListener("submit", e => {
  e.preventDefault();
  e.target.reset();
  document.getElementById("form-ok").hidden = false;
});

// =====================================================
//  NAVEGACIÓN, PROGRESO Y BOTÓN "ARRIBA"
// =====================================================
const nav = document.getElementById("nav");
const navLinks = document.querySelector(".nav-links");
const barraProgreso = document.getElementById("progreso");
const btnArriba = document.getElementById("arriba");

document.querySelector(".nav-toggle").addEventListener("click", () => navLinks.classList.toggle("abierto"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("abierto")));

function alHacerScroll() {
  const y = window.scrollY;
  const total = document.documentElement.scrollHeight - window.innerHeight;
  barraProgreso.style.width = (y / total) * 100 + "%";
  nav.classList.toggle("scrolled", y > 40);
  btnArriba.classList.toggle("visible", y > 600);
}
window.addEventListener("scroll", alHacerScroll, { passive: true });
alHacerScroll();

btnArriba.addEventListener("click", () => window.scrollTo({ top: 0 }));

// marca en el menú la sección que estás viendo
const enlaces = [...navLinks.querySelectorAll("a")];
const observadorSecciones = new IntersectionObserver(entradas => {
  entradas.forEach(en => {
    if (en.isIntersecting) {
      enlaces.forEach(a => a.classList.toggle("activo", a.getAttribute("href") === "#" + en.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("section[id]").forEach(s => observadorSecciones.observe(s));

// =====================================================
//  ANIMACIONES AL HACER SCROLL
// =====================================================
const observador = new IntersectionObserver(entradas => {
  entradas.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("visible");
    if (en.target.dataset.contar) contar(en.target);
    observador.unobserve(en.target);
  });
}, { threshold: 0.15 });

document.querySelectorAll(".revelar, #barras").forEach(el => observador.observe(el));
document.querySelectorAll("[data-contar]").forEach(el => observador.observe(el));

// contador animado de las cifras
function contar(el) {
  const fin = Number(el.dataset.contar);
  const sufijo = el.dataset.sufijo || "";
  const duracion = 1600;
  const inicio = performance.now();
  function paso(ahora) {
    const t = Math.min((ahora - inicio) / duracion, 1);
    const suave = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(fin * suave).toLocaleString("es-ES") + sufijo;
    if (t < 1) requestAnimationFrame(paso);
  }
  requestAnimationFrame(paso);
}

// luz que sigue al ratón en las tarjetas de info
document.querySelectorAll(".info-card").forEach(card => {
  card.addEventListener("mousemove", ev => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", ev.clientX - r.left + "px");
    card.style.setProperty("--my", ev.clientY - r.top + "px");
  });
});

// tarjetas de mitos que giran
document.querySelectorAll(".mito").forEach(m => m.addEventListener("click", () => m.classList.toggle("girada")));

// =====================================================
//  PANTALLA DE CARGA
// =====================================================
function quitarCargador() { document.body.classList.add("cargado"); }
window.addEventListener("load", () => setTimeout(quitarCargador, 600));
setTimeout(quitarCargador, 3000); // por si algo tarda demasiado

document.getElementById("anio").textContent = new Date().getFullYear();
