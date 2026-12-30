/* =====================================================================
   CONFIGURACIÓN DEL GIMNASIO
   ---------------------------------------------------------------------
   Cambia los datos de este archivo y el sitio se actualiza solo.
   No hace falta tocar el HTML ni el CSS.

   Reglas rápidas:
   - Deja un campo vacío ("") para ocultarlo en el sitio.
   - Respeta las comillas y las comas al final de cada línea.
   ===================================================================== */

window.GYM_CONFIG = {
  /* ---------- Datos generales ---------- */
  nombre: "GYM EL VDD",
  nombreCorto: "VDD", // texto grande decorativo del fondo
  eslogan: "Entrena fuerte. Vive mejor.", // la segunda frase sale resaltada en color
  descripcion:
    "Pesas, cardio y clases grupales con entrenadores que te acompañan desde el primer día. Empieces de cero o quieras subir de nivel, aquí tienes dónde progresar.",
  promo: "Primera clase gratis", // deja "" si no hay promoción

  /* ---------- Contacto ---------- */
  // WhatsApp: código de país + número, solo dígitos. Ej: "59171234567".
  // Activa los botones "Reservar", "Elegir plan" y el formulario.
  whatsapp: "",
  telefono: "", // Ej: "+591 2 123 4567"
  email: "", // Ej: "contacto@tugym.com"
  direccion: "", // Ej: "Av. Siempre Viva 742"
  ciudad: "", // Ej: "La Paz"
  // Mapa: déjalo vacío para usar la dirección, o pega el enlace "Insertar mapa"
  // de Google Maps (empieza con https://www.google.com/maps/embed...).
  mapa: "",

  redes: {
    instagram: "", // Ej: "https://instagram.com/tugym"
    facebook: "",
    tiktok: "",
  },

  /* ---------- Apariencia ---------- */
  colorPrincipal: "#c6ff00", // usa un color claro y vivo: el texto encima es oscuro
  moneda: "$", // Ej: "Bs", "S/", "$"

  /* ---------- Horario de atención ----------
     Formato "HH:MM - HH:MM". Varios turnos: "06:00 - 12:00, 15:00 - 22:00".
     Escribe "Cerrado" los días que no abres. */
  horario: {
    lunes: "06:00 - 22:00",
    martes: "06:00 - 22:00",
    miercoles: "06:00 - 22:00",
    jueves: "06:00 - 22:00",
    viernes: "06:00 - 22:00",
    sabado: "08:00 - 14:00",
    domingo: "Cerrado",
  },

  /* ---------- Servicios ----------
     Íconos disponibles: pesas, cardio, rayo, persona, hoja, objetivo, bici */
  servicios: [
    { icono: "pesas", titulo: "Musculación", texto: "Pesas libres y máquinas para trabajar cada grupo muscular con seguridad." },
    { icono: "cardio", titulo: "Cardio", texto: "Cintas, bicicletas y elípticas para mejorar tu resistencia y quemar calorías." },
    { icono: "rayo", titulo: "Clases grupales", texto: "Funcional, spinning, baile y más. La energía del grupo te empuja a dar más." },
    { icono: "persona", titulo: "Entrenamiento personalizado", texto: "Un plan hecho a tu medida y seguimiento de cerca para que no te estanques." },
    { icono: "hoja", titulo: "Asesoría nutricional", texto: "Orientación para que tu alimentación acompañe lo que haces en el gym." },
    { icono: "objetivo", titulo: "Evaluación inicial", texto: "Medimos tu punto de partida para fijar metas reales y ver tu avance." },
  ],

  /* ---------- Clases grupales ----------
     dias: lunes, martes, miercoles, jueves, viernes, sabado, domingo
     duracion en minutos. instructor y nivel son opcionales. */
  clases: [
    { nombre: "Funcional", hora: "07:00", duracion: 50, dias: ["lunes", "miercoles", "viernes"], nivel: "Todos los niveles" },
    { nombre: "Spinning", hora: "07:00", duracion: 45, dias: ["martes", "jueves"], nivel: "Intermedio" },
    { nombre: "Glúteos y piernas", hora: "09:00", duracion: 50, dias: ["martes", "jueves", "sabado"], nivel: "Todos los niveles" },
    { nombre: "Baile fitness", hora: "18:00", duracion: 50, dias: ["lunes", "miercoles", "viernes"], nivel: "Principiante" },
    { nombre: "Spinning", hora: "19:00", duracion: 45, dias: ["lunes", "miercoles", "viernes"], nivel: "Intermedio" },
    { nombre: "Cross training", hora: "19:30", duracion: 60, dias: ["martes", "jueves"], nivel: "Avanzado" },
    { nombre: "Core y movilidad", hora: "20:00", duracion: 40, dias: ["lunes", "miercoles"], nivel: "Todos los niveles" },
  ],

  /* ---------- Planes y precios ----------
     Marca un plan con destacado: true para resaltarlo. */
  planes: [
    {
      nombre: "Pase diario",
      precio: "10",
      periodo: "día",
      descripcion: "Para probar el gym o entrenar de visita.",
      incluye: ["Sala de pesas y cardio", "Uso de vestidores"],
    },
    {
      nombre: "Mensual",
      precio: "120",
      periodo: "mes",
      descripcion: "El plan para quienes van en serio.",
      incluye: ["Acceso libre en horario de atención", "Todas las clases grupales", "Evaluación inicial", "Rutina personalizada"],
      destacado: true,
      etiqueta: "Recomendado",
    },
    {
      nombre: "Trimestral",
      precio: "320",
      periodo: "3 meses",
      descripcion: "Comprométete con tu meta y paga menos por mes.",
      incluye: ["Todo lo del plan mensual", "Seguimiento de progreso cada mes", "Mejor precio por mes"],
    },
  ],

  /* ---------- Preguntas frecuentes ---------- */
  preguntas: [
    { pregunta: "¿Necesito experiencia para empezar?", respuesta: "No. Nuestros entrenadores te enseñan la técnica y adaptan la rutina a tu nivel desde el primer día." },
    { pregunta: "¿Qué debo llevar?", respuesta: "Ropa deportiva, zapatillas, una toalla y una botella de agua." },
    { pregunta: "¿Puedo probar antes de pagar?", respuesta: "Sí. Escríbenos y agenda tu clase de prueba para conocer el gym y a los entrenadores." },
    { pregunta: "¿Cómo reservo una clase grupal?", respuesta: "Elige la clase en el horario y toca «Reservar». Te llevamos a WhatsApp con el mensaje listo para enviar." },
    { pregunta: "¿Qué formas de pago aceptan?", respuesta: "Efectivo, transferencia y pago con QR. Consulta en recepción por otras opciones." },
  ],
};
