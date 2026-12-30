/* =====================================================================
   Lógica del sitio. Los datos del gym se editan en js/config.js.
   ===================================================================== */
(() => {
  "use strict";

  const C = window.GYM_CONFIG || {};
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Días ---------- */
  const SEMANA = ["lunes", "martes", "miercoles", "jueves", "viernes", "sabado", "domingo"];
  const JS_DIA = ["domingo", "lunes", "martes", "miercoles", "jueves", "viernes", "sabado"]; // orden de Date.getDay()
  const NOMBRE = { lunes: "Lunes", martes: "Martes", miercoles: "Miércoles", jueves: "Jueves", viernes: "Viernes", sabado: "Sábado", domingo: "Domingo" };
  const CORTO = { lunes: "Lun", martes: "Mar", miercoles: "Mié", jueves: "Jue", viernes: "Vie", sabado: "Sáb", domingo: "Dom" };

  /* ---------- Íconos (SVG de trazo) ---------- */
  const ICONOS = {
    pesas: '<path d="M6 7v10M18 7v10M3 9.5v5M21 9.5v5M6 12h12"/>',
    cardio:
      '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1 7.8 7.7 7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/><path d="M6.5 12h3l1.5-2.5 2.5 5 1.5-2.5h2.5"/>',
    rayo: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/>',
    persona: '<circle cx="12" cy="7" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
    hoja: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.1-6C9.5 14.5 12 13 13 12"/>',
    objetivo: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    bici: '<circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    phone:
      '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
    chat: '<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 21l1.9-5.6A8.5 8.5 0 1 1 21 11.5z"/>',
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    tiktok: '<path d="M16 3c.3 2.6 2.2 4.6 5 5M16 3v12.5a4.5 4.5 0 1 1-4.5-4.5"/>',
    youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>',
  };
  const icono = (nombre) =>
    `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONOS[nombre] || ICONOS.pesas}</svg>`;

  const esc = (valor) =>
    String(valor ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  // Acepta "miércoles", "Sábado", etc.
  const normDia = (d) => String(d).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

  /* ---------- Horario de atención ---------- */
  const aMinutos = (h, m) => Number(h) * 60 + Number(m);
  const horaAMinutos = (texto) => {
    const m = String(texto).match(/(\d{1,2})[:.](\d{2})/);
    return m ? aMinutos(m[1], m[2]) : 0;
  };
  const fmt = (min) => `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;

  function parseRangos(texto) {
    if (!texto || /cerrado/i.test(texto)) return [];
    return String(texto)
      .split(/,|;|\sy\s/)
      .map((parte) => {
        const m = parte.match(/(\d{1,2})[:.](\d{2})\s*(?:-|–|—|a|hasta)\s*(\d{1,2})[:.](\d{2})/i);
        if (!m) return null;
        const abre = aMinutos(m[1], m[2]);
        let cierra = aMinutos(m[3], m[4]);
        if (cierra <= abre) cierra = 24 * 60; // si cierra pasada la medianoche, se cuenta hasta las 24:00
        return { abre, cierra };
      })
      .filter(Boolean)
      .sort((a, b) => a.abre - b.abre);
  }

  const horario = Object.fromEntries(SEMANA.map((d) => [d, []]));
  Object.entries(C.horario || {}).forEach(([dia, texto]) => {
    const d = normDia(dia);
    if (d in horario) horario[d] = parseRangos(texto);
  });
  const textoHorario = (d) => (horario[d].length ? horario[d].map((r) => `${fmt(r.abre)} – ${fmt(r.cierra)}`).join(" · ") : "Cerrado");

  function estadoActual(fecha = new Date()) {
    const idx = fecha.getDay();
    const dia = JS_DIA[idx];
    const min = fecha.getHours() * 60 + fecha.getMinutes();
    const abierto = horario[dia].find((r) => min >= r.abre && min < r.cierra);
    if (abierto) return { abierto: true, texto: `Abierto ahora · cierra a las ${fmt(abierto.cierra)}` };
    const luego = horario[dia].find((r) => r.abre > min);
    if (luego) return { abierto: false, texto: `Cerrado ahora · abre hoy a las ${fmt(luego.abre)}` };
    for (let i = 1; i <= 7; i++) {
      const d = JS_DIA[(idx + i) % 7];
      if (horario[d].length) {
        const cuando = i === 1 ? "mañana" : `el ${NOMBRE[d].toLowerCase()}`;
        return { abierto: false, texto: `Cerrado ahora · abre ${cuando} a las ${fmt(horario[d][0].abre)}` };
      }
    }
    return { abierto: false, texto: "Consulta nuestro horario" };
  }

  // Agrupa días seguidos con el mismo horario: "Lun – Vie 06:00 – 22:00"
  function gruposHorario() {
    const grupos = [];
    SEMANA.forEach((d) => {
      const texto = textoHorario(d);
      const ultimo = grupos[grupos.length - 1];
      if (ultimo && ultimo.texto === texto) ultimo.fin = d;
      else grupos.push({ inicio: d, fin: d, texto });
    });
    return grupos.map((g) => ({
      dias: g.inicio === g.fin ? CORTO[g.inicio] : `${CORTO[g.inicio]} – ${CORTO[g.fin]}`,
      texto: g.texto,
    }));
  }

  /* ---------- Clases ---------- */
  const clases = (C.clases || [])
    .map((c) => ({ ...c, dias: (c.dias || []).map(normDia), duracion: Number(c.duracion) || 60 }))
    .sort((a, b) => horaAMinutos(a.hora) - horaAMinutos(b.hora));
  const clasesDe = (d) => clases.filter((c) => c.dias.includes(d));

  const ahora = new Date();
  const hoy = JS_DIA[ahora.getDay()];

  /* ---------- WhatsApp ---------- */
  const nombreGym = C.nombre || "el gym";
  const waNumero = String(C.whatsapp || "").replace(/\D/g, "");
  const waLink = (texto) => (waNumero ? `https://wa.me/${waNumero}?text=${encodeURIComponent(texto)}` : "");
  const saludo = (texto) => `Hola ${nombreGym}, ${texto}`;

  // Los enlaces con data-wa abren WhatsApp con un mensaje listo.
  // Si no hay número configurado, llevan a la sección de contacto.
  function conectarWhatsApp(root = document) {
    $$("[data-wa]", root).forEach((a) => {
      const url = waLink(saludo(a.dataset.wa));
      if (url) {
        a.href = url;
        a.target = "_blank";
        a.rel = "noopener";
      } else if (!a.getAttribute("href")) {
        a.href = "#contacto";
      }
    });
  }

  /* =====================================================================
     Renderizado
     ===================================================================== */
  function aplicarTextos() {
    $$("[data-gym]").forEach((el) => {
      const valor = C[el.dataset.gym];
      if (valor) el.textContent = valor;
    });

    const titulo = $("[data-eslogan]");
    if (titulo && C.eslogan) {
      const partes = C.eslogan.match(/^(.+?[.!?])\s+(.+)$/);
      titulo.innerHTML = partes ? `${esc(partes[1])}<br><span class="accent">${esc(partes[2])}</span>` : esc(C.eslogan);
    }

    if (C.nombre) {
      const tituloPagina = `${C.nombre} | Gimnasio${C.ciudad ? ` en ${C.ciudad}` : ""}`;
      document.title = tituloPagina;
      $('meta[property="og:title"]')?.setAttribute("content", tituloPagina);
    }
    if (C.colorPrincipal) document.documentElement.style.setProperty("--accent", C.colorPrincipal);
    $$("[data-year]").forEach((el) => (el.textContent = String(new Date().getFullYear())));
  }

  function renderEstado() {
    const el = $("[data-status]");
    if (!el) return;
    const estado = estadoActual(new Date());
    el.classList.toggle("is-open", estado.abierto);
    $("[data-status-text]", el).textContent = estado.texto;
  }

  function renderDatosPortada() {
    const ul = $("[data-hero-facts]");
    if (!ul) return;
    const items = gruposHorario().map((g) => `<li><strong>${esc(g.dias)}</strong><span>${esc(g.texto)}</span></li>`);
    if (C.promo) items.push(`<li class="fact-promo"><strong>Promo</strong><span>${esc(C.promo)}</span></li>`);
    ul.innerHTML = items.join("");
  }

  function renderHoy() {
    const dia = $("[data-today-day]");
    if (dia) dia.textContent = NOMBRE[hoy];
    const ul = $("[data-today-list]");
    if (!ul) return;

    const lista = clasesDe(hoy);
    if (!lista.length) {
      const texto = horario[hoy].length
        ? `Hoy no hay clases grupales. La sala de pesas y cardio está abierta: ${textoHorario(hoy)}.`
        : "Hoy el gym está cerrado. ¡Recarga energía y vuelve con todo!";
      ul.innerHTML = `<li class="today-empty">${esc(texto)}</li>`;
      return;
    }

    const min = ahora.getHours() * 60 + ahora.getMinutes();
    const terminada = (c) => horaAMinutos(c.hora) + c.duracion <= min;
    // Muestra hasta 5 clases, empezando cerca de la siguiente.
    const primeraPendiente = lista.findIndex((c) => !terminada(c));
    const desde = primeraPendiente === -1 ? Math.max(0, lista.length - 5) : Math.max(0, Math.min(primeraPendiente - 1, lista.length - 5));
    let proximaMarcada = false;

    ul.innerHTML = lista
      .slice(desde, desde + 5)
      .map((c) => {
        const inicio = horaAMinutos(c.hora);
        let estado = "";
        let etiqueta = "";
        if (terminada(c)) estado = "is-past";
        else if (inicio <= min) [estado, etiqueta] = ["is-live", "En curso"];
        else if (!proximaMarcada) {
          [estado, etiqueta] = ["is-next", "Próxima"];
          proximaMarcada = true;
        }
        return `<li class="${estado}">
          <span class="today-time">${esc(c.hora)}</span>
          <span class="today-name">${esc(c.nombre)}<small>${c.duracion} min${c.nivel ? ` · ${esc(c.nivel)}` : ""}</small></span>
          ${etiqueta ? `<span class="today-tag">${etiqueta}</span>` : ""}
        </li>`;
      })
      .join("");
  }

  function renderServicios() {
    const wrap = $("[data-servicios]");
    if (!wrap) return;
    wrap.innerHTML = (C.servicios || [])
      .map(
        (s) => `<article class="card service reveal">
          <div class="service-icon">${icono(s.icono)}</div>
          <h3>${esc(s.titulo)}</h3>
          <p>${esc(s.texto)}</p>
        </article>`
      )
      .join("");
  }

  function renderClases() {
    const tabs = $("[data-day-tabs]");
    const panel = $("[data-class-list]");
    if (!tabs || !panel) return;

    tabs.innerHTML = SEMANA.map((d) => {
      const n = clasesDe(d).length;
      const detalle = n ? `${n} ${n === 1 ? "clase" : "clases"}` : horario[d].length ? "Sin clases" : "Cerrado";
      return `<button type="button" role="tab" id="tab-${d}" aria-controls="panel-clases" aria-selected="false" tabindex="-1"
          class="${d === hoy ? "is-today" : ""}" data-dia="${d}">
          <span class="tab-day">${CORTO[d]}</span>
          <span class="tab-count">${detalle}</span>
        </button>`;
    }).join("");

    function mostrar(d) {
      const lista = clasesDe(d);
      panel.setAttribute("aria-labelledby", `tab-${d}`);
      panel.innerHTML = lista.length
        ? lista
            .map((c) => {
              const meta = [c.instructor && `Con ${c.instructor}`, c.nivel].filter(Boolean).map(esc).join(" · ");
              const mensaje = `quiero reservar ${c.nombre} el ${NOMBRE[d].toLowerCase()} a las ${c.hora}.`;
              return `<article class="class-item">
                <div class="class-time"><strong>${esc(c.hora)}</strong><span>${c.duracion} min</span></div>
                <div class="class-info"><h3>${esc(c.nombre)}</h3>${meta ? `<p>${meta}</p>` : ""}</div>
                <a class="btn btn-ghost btn-sm" data-wa="${esc(mensaje)}">Reservar</a>
              </article>`;
            })
            .join("")
        : `<p class="class-empty">${
            horario[d].length
              ? `No hay clases grupales este día. La sala de pesas y cardio está abierta: ${esc(textoHorario(d))}.`
              : "Este día el gym está cerrado."
          }</p>`;
      conectarWhatsApp(panel);
    }

    function seleccionar(d, { foco = false, desplazar = false } = {}) {
      $$("[role=tab]", tabs).forEach((b) => {
        const activo = b.dataset.dia === d;
        b.setAttribute("aria-selected", String(activo));
        b.tabIndex = activo ? 0 : -1;
        if (activo && foco) b.focus();
        if (activo && desplazar) tabs.scrollTo({ left: b.offsetLeft - tabs.clientWidth / 2 + b.clientWidth / 2, behavior: "smooth" });
      });
      mostrar(d);
    }

    tabs.addEventListener("click", (e) => {
      const b = e.target.closest("[role=tab]");
      if (b) seleccionar(b.dataset.dia, { desplazar: true });
    });
    tabs.addEventListener("keydown", (e) => {
      const actual = SEMANA.indexOf(document.activeElement?.dataset?.dia);
      if (actual === -1) return;
      const mapa = { ArrowRight: actual + 1, ArrowLeft: actual - 1, Home: 0, End: SEMANA.length - 1 };
      if (!(e.key in mapa)) return;
      e.preventDefault();
      const siguiente = SEMANA[(mapa[e.key] + SEMANA.length) % SEMANA.length];
      seleccionar(siguiente, { foco: true, desplazar: true });
    });

    // Empieza en hoy; si hoy no hay clases, en el siguiente día que sí tenga.
    const inicio = SEMANA.indexOf(hoy);
    const conClases = [...SEMANA.slice(inicio), ...SEMANA.slice(0, inicio)].find((d) => clasesDe(d).length) || hoy;
    seleccionar(conClases);
    const activo = $(`#tab-${conClases}`);
    if (activo) tabs.scrollLeft = activo.offsetLeft - 20;
  }

  function renderPlanes() {
    const wrap = $("[data-planes]");
    const moneda = C.moneda || "$";
    const planes = C.planes || [];
    if (wrap) {
      wrap.innerHTML = planes
        .map(
          (p) => `<article class="plan${p.destacado ? " plan-featured" : ""} reveal">
            ${p.etiqueta ? `<span class="plan-badge">${esc(p.etiqueta)}</span>` : ""}
            <h3>${esc(p.nombre)}</h3>
            ${p.descripcion ? `<p class="plan-desc">${esc(p.descripcion)}</p>` : ""}
            <p class="plan-price">
              <span class="plan-currency">${esc(moneda)}</span><span class="plan-amount">${esc(p.precio)}</span><span class="plan-period">/ ${esc(p.periodo)}</span>
            </p>
            <ul class="plan-list">${(p.incluye || []).map((i) => `<li>${icono("check")}<span>${esc(i)}</span></li>`).join("")}</ul>
            <a class="btn ${p.destacado ? "btn-primary" : "btn-ghost"} btn-block" data-wa="${esc(`quiero el plan ${p.nombre}.`)}">Elegir plan</a>
          </article>`
        )
        .join("");
    }

    const select = $("[data-interes]");
    if (select) {
      const opciones = ["Clase de prueba", ...planes.map((p) => `Plan ${p.nombre}`), "Entrenamiento personalizado", "Otra consulta"];
      select.insertAdjacentHTML("beforeend", opciones.map((o) => `<option>${esc(o)}</option>`).join(""));
    }
  }

  function renderPreguntas() {
    const wrap = $("[data-faq]");
    if (!wrap) return;
    wrap.innerHTML = (C.preguntas || [])
      .map(
        (q) => `<details class="faq-item">
          <summary>${esc(q.pregunta)}<span class="faq-icon" aria-hidden="true"></span></summary>
          <div class="faq-body"><p>${esc(q.respuesta)}</p></div>
        </details>`
      )
      .join("");
  }

  function renderContacto() {
    const lugar = C.direccion ? [C.direccion, C.ciudad].filter(Boolean).join(", ") : "";
    const items = [];
    if (lugar) {
      items.push({
        icono: "pin",
        titulo: "Dirección",
        texto: lugar,
        href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lugar)}`,
        externo: true,
      });
    }
    if (waNumero) items.push({ icono: "chat", titulo: "WhatsApp", texto: `+${waNumero}`, href: waLink(saludo("quiero más información.")), externo: true });
    if (C.telefono) items.push({ icono: "phone", titulo: "Teléfono", texto: C.telefono, href: `tel:${String(C.telefono).replace(/[^\d+]/g, "")}` });
    if (C.email) items.push({ icono: "mail", titulo: "Correo", texto: C.email, href: `mailto:${C.email}` });

    const ul = $("[data-contact-info]");
    if (ul && items.length) {
      ul.innerHTML = items
        .map(
          (i) => `<li><a href="${esc(i.href)}"${i.externo ? ' target="_blank" rel="noopener"' : ""}>
            <span class="info-icon">${icono(i.icono)}</span>
            <span class="info-text"><small>${esc(i.titulo)}</small>${esc(i.texto)}</span>
          </a></li>`
        )
        .join("");
      ul.hidden = false;
    }

    const horas = $("[data-hours-list]");
    if (horas) {
      horas.innerHTML = SEMANA.map(
        (d) => `<li class="${d === hoy ? "is-today" : ""}${horario[d].length ? "" : " is-closed"}">
          <span>${NOMBRE[d]}${d === hoy ? " <em>Hoy</em>" : ""}</span><span>${esc(textoHorario(d))}</span>
        </li>`
      ).join("");
    }

    const etiquetas = { instagram: "Instagram", facebook: "Facebook", tiktok: "TikTok", youtube: "YouTube" };
    const redes = Object.entries(C.redes || {})
      .filter(([, url]) => url)
      .map(([red, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener" aria-label="${esc(etiquetas[red] || red)}">${icono(red)}</a>`)
      .join("");
    $$("[data-socials]").forEach((el) => {
      el.innerHTML = redes;
      el.hidden = !redes;
    });

    const mapa = $("[data-map]");
    const consulta = C.mapa || lugar;
    if (mapa && consulta) {
      const src = /^https:\/\/www\.google\.com\/maps\/embed/.test(C.mapa || "")
        ? C.mapa
        : `https://www.google.com/maps?q=${encodeURIComponent(consulta)}&output=embed`;
      mapa.innerHTML = `<iframe src="${esc(src)}" title="Ubicación de ${esc(nombreGym)} en el mapa" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
      mapa.hidden = false;
    }
  }

  /* =====================================================================
     Interacción
     ===================================================================== */
  function initFormulario() {
    const form = $("[data-contact-form]");
    if (!form) return;
    const estado = $("[data-form-status]", form);
    const boton = $('button[type="submit"]', form);
    if (waNumero) boton.innerHTML = `${icono("chat")} Enviar por WhatsApp`;

    const avisar = (texto, error = false) => {
      estado.textContent = texto;
      estado.classList.toggle("is-error", error);
      estado.classList.toggle("is-ok", !error);
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const campoNombre = form.elements.namedItem("nombre");
      const nombre = campoNombre.value.trim();
      const interes = form.elements.namedItem("interes").value;
      const mensaje = form.elements.namedItem("mensaje").value.trim();

      if (!nombre) {
        avisar("Escribe tu nombre para continuar.", true);
        campoNombre.setAttribute("aria-invalid", "true");
        campoNombre.focus();
        return;
      }
      campoNombre.removeAttribute("aria-invalid");

      const texto = [`Hola ${nombreGym}, soy ${nombre}.`, interes && `Me interesa: ${interes}.`, mensaje].filter(Boolean).join(" ");
      if (waNumero) {
        window.open(waLink(texto), "_blank", "noopener");
        avisar("Abrimos WhatsApp con tu mensaje listo para enviar.");
      } else if (C.email) {
        window.location.href = `mailto:${C.email}?subject=${encodeURIComponent("Consulta desde la web")}&body=${encodeURIComponent(texto)}`;
        avisar("Abrimos tu correo con el mensaje listo para enviar.");
      } else {
        avisar("Por ahora no recibimos mensajes en línea. ¡Visítanos en el gym!", true);
        console.warn("[gym] Configura 'whatsapp' o 'email' en js/config.js para activar el formulario.");
      }
    });
  }

  function initIMC() {
    const form = $("[data-imc]");
    if (!form) return;
    const resultado = $("[data-imc-result]", form);
    const error = $("[data-imc-error]", form);
    const CATEGORIAS = [
      { max: 18.5, nombre: "Bajo peso", clase: "is-low", consejo: "Un plan de fuerza y una buena alimentación te ayudan a ganar masa muscular de forma saludable." },
      { max: 25, nombre: "Peso normal", clase: "is-ok", consejo: "¡Bien! Entrenar te ayuda a mantenerte así y a ganar fuerza y energía." },
      { max: 30, nombre: "Sobrepeso", clase: "is-high", consejo: "Combinar cardio y fuerza es una gran forma de empezar. Te armamos un plan a tu medida." },
      { max: Infinity, nombre: "Obesidad", clase: "is-very-high", consejo: "Empieza a tu ritmo y con guía. Te recomendamos consultar también con un profesional de salud." },
    ];
    const leer = (campo) => parseFloat(String(form.elements.namedItem(campo).value).replace(",", "."));

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const peso = leer("peso");
      const altura = leer("altura") / 100;
      if (!(peso >= 20 && peso <= 350) || !(altura >= 1 && altura <= 2.5)) {
        error.textContent = "Revisa los datos: peso entre 20 y 350 kg y altura entre 100 y 250 cm.";
        error.hidden = false;
        resultado.hidden = true;
        return;
      }
      error.hidden = true;

      const imc = peso / (altura * altura);
      const cat = CATEGORIAS.find((c) => imc < c.max);
      $("[data-imc-value]", resultado).textContent = imc.toFixed(1);
      const etiqueta = $("[data-imc-label]", resultado);
      etiqueta.textContent = cat.nombre;
      etiqueta.className = `imc-label ${cat.clase}`;
      $("[data-imc-tip]", resultado).textContent = cat.consejo;
      const posicion = Math.min(100, Math.max(0, ((imc - 15) / (40 - 15)) * 100));
      resultado.hidden = false;
      requestAnimationFrame(() => ($("[data-imc-marker]", resultado).style.left = `${posicion}%`));
    });
  }

  function initNavegacion() {
    const header = $("[data-header]");
    const nav = $("[data-nav]");
    const boton = $("[data-nav-toggle]");
    if (!header || !nav || !boton) return;

    const abrir = (abierto) => {
      nav.classList.toggle("is-open", abierto);
      header.classList.toggle("menu-open", abierto);
      document.body.classList.toggle("no-scroll", abierto);
      boton.setAttribute("aria-expanded", String(abierto));
      boton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    };
    boton.addEventListener("click", () => abrir(!nav.classList.contains("is-open")));
    nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) abrir(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        abrir(false);
        boton.focus();
      }
    });
    window.matchMedia("(min-width: 861px)").addEventListener("change", (e) => e.matches && abrir(false));

    const alDesplazar = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
    alDesplazar();
    window.addEventListener("scroll", alDesplazar, { passive: true });

    // Resalta en el menú la sección visible
    const enlaces = $$('a[href^="#"]:not(.btn)', nav);
    const secciones = enlaces.map((a) => $(a.getAttribute("href"))).filter(Boolean);
    if ("IntersectionObserver" in window) {
      const observador = new IntersectionObserver(
        (entradas) =>
          entradas.forEach((en) => {
            if (en.isIntersecting) enlaces.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${en.target.id}`));
          }),
        { rootMargin: "-45% 0px -50% 0px" }
      );
      secciones.forEach((s) => observador.observe(s));
    }
  }

  function initAnimaciones() {
    const elementos = $$(".reveal");
    if (reducedMotion || !("IntersectionObserver" in window)) {
      elementos.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observador = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add("is-visible");
          observador.unobserve(en.target);
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    elementos.forEach((el) => {
      const hermanos = [...(el.parentElement?.children || [])].filter((x) => x.classList.contains("reveal"));
      const i = hermanos.indexOf(el);
      if (i > 0) el.style.setProperty("--d", `${Math.min(i, 5) * 80}ms`);
      observador.observe(el);
    });
  }

  /* ---------- Inicio ---------- */
  aplicarTextos();
  renderEstado();
  renderDatosPortada();
  renderHoy();
  renderServicios();
  renderClases();
  renderPlanes();
  renderPreguntas();
  renderContacto();
  conectarWhatsApp();
  const flotante = $("[data-wa-float]");
  if (flotante) flotante.hidden = !waNumero;
  initFormulario();
  initIMC();
  initNavegacion();
  initAnimaciones();
  setInterval(renderEstado, 60 * 1000);
})();
