// =====================================================
//  MINIJUEGO: CAZA RATONES
// =====================================================
(() => {
  const lienzo = document.getElementById("lienzo");
  const ctx = lienzo.getContext("2d");
  const overlay = document.getElementById("juego-overlay");
  const mensaje = document.getElementById("juego-mensaje");
  const btnJugar = document.getElementById("btn-jugar");
  const txtPuntos = document.getElementById("puntos");
  const txtRecord = document.getElementById("record");

  const CELDAS = 20;
  const TAM = lienzo.width / CELDAS;
  const DIRECCIONES = {
    arriba: { x: 0, y: -1 }, abajo: { x: 0, y: 1 },
    izquierda: { x: -1, y: 0 }, derecha: { x: 1, y: 0 },
  };

  let serpiente, direccion, siguienteDir, raton, puntos, velocidad, temporizador, jugando = false;

  // récord guardado en el navegador (si se puede)
  let record = 0;
  try { record = Number(localStorage.getItem("recordSerpiente")) || 0; } catch (e) {}
  txtRecord.textContent = record;

  function iniciar() {
    serpiente = [{ x: 8, y: 10 }, { x: 7, y: 10 }, { x: 6, y: 10 }];
    direccion = siguienteDir = DIRECCIONES.derecha;
    puntos = 0;
    velocidad = 140;
    txtPuntos.textContent = 0;
    nuevoRaton();
    overlay.classList.add("oculta");
    jugando = true;
    clearTimeout(temporizador);
    bucle();
  }

  function nuevoRaton() {
    do {
      raton = { x: Math.floor(Math.random() * CELDAS), y: Math.floor(Math.random() * CELDAS) };
    } while (serpiente.some(s => s.x === raton.x && s.y === raton.y));
  }

  function bucle() {
    actualizar();
    dibujar();
    if (jugando) temporizador = setTimeout(bucle, velocidad);
  }

  function actualizar() {
    direccion = siguienteDir;
    const cabeza = { x: serpiente[0].x + direccion.x, y: serpiente[0].y + direccion.y };

    const choca = cabeza.x < 0 || cabeza.y < 0 || cabeza.x >= CELDAS || cabeza.y >= CELDAS ||
      serpiente.some(s => s.x === cabeza.x && s.y === cabeza.y);
    if (choca) return finJuego();

    serpiente.unshift(cabeza);
    if (cabeza.x === raton.x && cabeza.y === raton.y) {
      puntos++;
      txtPuntos.textContent = puntos;
      velocidad = Math.max(60, velocidad - 4);
      nuevoRaton();
    } else {
      serpiente.pop();
    }
  }

  function dibujar() {
    // fondo a cuadros
    for (let x = 0; x < CELDAS; x++) {
      for (let y = 0; y < CELDAS; y++) {
        ctx.fillStyle = (x + y) % 2 ? "#0e1a12" : "#0c150f";
        ctx.fillRect(x * TAM, y * TAM, TAM, TAM);
      }
    }

    // ratón
    ctx.font = `${TAM * 0.9}px serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("🐭", raton.x * TAM + TAM / 2, raton.y * TAM + TAM / 2 + 1);

    // cuerpo (de la cola a la cabeza, cada vez más claro)
    for (let i = serpiente.length - 1; i >= 0; i--) {
      const s = serpiente[i];
      const t = 1 - i / serpiente.length;
      ctx.fillStyle = `hsl(${95 + t * 10}, ${45 + t * 15}%, ${25 + t * 25}%)`;
      const margen = i === 0 ? 0 : 2;
      redondeado(s.x * TAM + margen, s.y * TAM + margen, TAM - margen * 2, TAM - margen * 2, 6);
    }

    // ojos y lengua de la cabeza
    const c = serpiente[0];
    const cx = c.x * TAM + TAM / 2, cy = c.y * TAM + TAM / 2;
    const px = -direccion.y, py = direccion.x; // perpendicular a la dirección
    ctx.fillStyle = "#ffe680";
    [-1, 1].forEach(lado => {
      ctx.beginPath();
      ctx.arc(cx + direccion.x * 3 + px * 5 * lado, cy + direccion.y * 3 + py * 5 * lado, 2.6, 0, Math.PI * 2);
      ctx.fill();
    });
    if (Date.now() % 600 < 300) {
      ctx.strokeStyle = "#e0445a";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx + direccion.x * 10, cy + direccion.y * 10);
      ctx.lineTo(cx + direccion.x * 16, cy + direccion.y * 16);
      ctx.stroke();
    }
  }

  function redondeado(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.fill();
  }

  function finJuego() {
    jugando = false;
    if (puntos > record) {
      record = puntos;
      txtRecord.textContent = record;
      try { localStorage.setItem("recordSerpiente", record); } catch (e) {}
      mensaje.textContent = `¡Nuevo récord: ${puntos}! 🏆`;
    } else {
      mensaje.textContent = `¡Te mordiste! Puntos: ${puntos}`;
    }
    btnJugar.textContent = "Otra vez ↻";
    overlay.classList.remove("oculta");
  }

  function cambiarDireccion(nombre) {
    const nueva = DIRECCIONES[nombre];
    // no puede darse la vuelta sobre sí misma
    if (nueva && !(nueva.x === -direccion.x && nueva.y === -direccion.y)) siguienteDir = nueva;
  }

  // ----- Controles -----
  const TECLAS = {
    ArrowUp: "arriba", ArrowDown: "abajo", ArrowLeft: "izquierda", ArrowRight: "derecha",
    w: "arriba", s: "abajo", a: "izquierda", d: "derecha",
  };
  document.addEventListener("keydown", ev => {
    if (!jugando) return;
    const nombre = TECLAS[ev.key];
    if (nombre) { ev.preventDefault(); cambiarDireccion(nombre); }
  });

  document.querySelectorAll(".juego-flechas button").forEach(b =>
    b.addEventListener("click", () => cambiarDireccion(b.dataset.dir))
  );

  // deslizar el dedo sobre el tablero
  let toqueX, toqueY;
  lienzo.addEventListener("touchstart", ev => { toqueX = ev.touches[0].clientX; toqueY = ev.touches[0].clientY; }, { passive: true });
  lienzo.addEventListener("touchend", ev => {
    const dx = ev.changedTouches[0].clientX - toqueX;
    const dy = ev.changedTouches[0].clientY - toqueY;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
    if (Math.abs(dx) > Math.abs(dy)) cambiarDireccion(dx > 0 ? "derecha" : "izquierda");
    else cambiarDireccion(dy > 0 ? "abajo" : "arriba");
  });

  btnJugar.addEventListener("click", iniciar);

  // pantalla inicial
  serpiente = [{ x: 8, y: 10 }, { x: 7, y: 10 }, { x: 6, y: 10 }];
  direccion = DIRECCIONES.derecha;
  raton = { x: 14, y: 10 };
  dibujar();
})();
