// ============================================================
//  CONFIGURACIÓN DE PULSERAS MARETH
//  Edita este archivo para cambiar precios, colores y modelos.
// ============================================================

window.MARETH = {
  // Pega aquí la URL de tu Google Apps Script (ver GUIA.md, paso 2).
  // Si está vacía, la página funciona en MODO DEMO: los pedidos se guardan
  // solo en este navegador (sirve para probar tienda + panel).
  API_URL: "https://script.google.com/macros/s/AKfycbzB7dAcgJu-qeeY1TMIPJzZ3ba29LxauLasg12RDT9W0lZ9U5SQCEgiqUvoVWR6fbUR8g/exec",

  INSTAGRAM: "usachita_pulseritas",

  PRECIO_ESTANDAR: 2500,
  PRECIO_PERSONALIZADA: 3000,

  RETIRO: "Retiro en la USACH. Coordinamos lugar y hora por DM de Instagram.",

  // Datos de transferencia que se muestran al final si la clienta elige transferencia.
  // ⚠️ Completa con tus datos reales.
  TRANSFERENCIA: {
    nombre: "Ethan Garate",
    rut: "21.836.477-2",
    banco: "Banco de Chile",
    tipo: "Cuenta Vista",
    numero: "00-017-53240-36",
    correo: "ethan.garate963@gmail.com",
  },

  // Materiales para pulseras personalizadas
  MATERIALES: {
    chino: {
      nombre: "Hilo chino",
      anchos: ["2 mm"],
      colores: {
        Rojo: "#c62828",
        Amarillo: "#f2c230",
        Azul: "#1f4fa8",
        Morado: "#6a3d9a",
        Blanco: "#f4f1ea",
        Naranjo: "#ee7b22",
        "Café": "#6b4128",
        Verde: "#2e7d32",
      },
    },
    cuero: {
      nombre: "Imitación cuero",
      anchos: ["1 mm", "2 mm"],
      colores: {
        Cian: "#14b8c4",
        Negro: "#1c1c1c",
        Blanco: "#f4f1ea",
        Rojo: "#b71c1c",
      },
    },
  },

  // Condiciones que se muestran junto a cada precio
  CONDICION_ESTANDAR: "Modelo hecho a mano por mí, ya tejido (sin encargo previo). Por eso es más barato. Sujeto a disponibilidad.",
  CONDICION_PERSONALIZADA: "Por encargo: tú eliges material, grosor y colores, y la tejo especialmente para ti. Encargo: +$500 sobre el precio estándar.",

  // Modelos estándar. Precio fijo PRECIO_ESTANDAR.
  // "foto": imagen en la carpeta img/. "nota": aclaración opcional (ej. cuál de la foto).
  ESTANDAR: [
    { id: "roja-azul",    nombre: "Pulsera de la U",           foto: "img/roja-azul.jpg",         colores: ["#c62828", "#1b2340"] },
    { id: "azul-blanca",  nombre: "Pulsera de la UC",          foto: "img/azul-blanca.jpg",       colores: ["#1f3a6b", "#f4f1ea"] },
    { id: "cian",         nombre: "Tejida cian",               foto: "img/cian.jpg",              colores: ["#2a8f95", "#2a8f95"] },
    { id: "roja",         nombre: "Delgada roja",              foto: "img/roja.jpg",              colores: ["#b71c1c", "#b71c1c"] },
    { id: "negra-nudos",  nombre: "Nudos negra",               foto: "img/negra-nudos.jpg",       colores: ["#1c1c1c", "#1c1c1c"] },
    { id: "ancha-blanca", nombre: "Ancha trenzada blanca",     foto: "img/blanca-ancha.jpg",      colores: ["#f4f1ea", "#f4f1ea"] },
    { id: "ancha-azul",   nombre: "Ancha trenzada azul marino",foto: "img/ancha-azul-blanca.jpg", colores: ["#1b2340", "#1b2340"], nota: "La de la izquierda en la foto" },
    { id: "ojo-blanca",   nombre: "Ojo blanca",                foto: "img/ojo-blanca-negra.jpg",  colores: ["#f4f1ea", "#f4f1ea"], nota: "La de la izquierda en la foto" },
    { id: "ojo-negra",    nombre: "Ojo negra",                 foto: "img/ojo-blanca-negra.jpg",  colores: ["#1c1c1c", "#1c1c1c"], nota: "La de la derecha en la foto" },
  ],
};
