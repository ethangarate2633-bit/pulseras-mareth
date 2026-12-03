// Comunicación con el backend (Google Apps Script) o modo demo local.
(function () {
  const C = window.MARETH;
  const DEMO = !C.API_URL;
  const DEMO_KEY = "mareth_demo_pedidos";

  function demoLoad() {
    try { return JSON.parse(localStorage.getItem(DEMO_KEY)) || []; } catch { return []; }
  }
  function demoSave(list) { localStorage.setItem(DEMO_KEY, JSON.stringify(list)); }

  // Precio calculado igual que en el servidor
  function precioItem(it) {
    return (it.tipo === "personalizada" ? C.PRECIO_PERSONALIZADA : C.PRECIO_ESTANDAR) * it.cantidad;
  }

  async function post(body) {
    // text/plain evita el "preflight" CORS que Apps Script no soporta
    const r = await fetch(C.API_URL, { method: "POST", body: JSON.stringify(body) });
    const data = await r.json();
    if (!data.ok) throw new Error(data.error || "Error del servidor");
    return data;
  }

  window.MarethAPI = {
    demo: DEMO,
    precioItem,

    async crearPedido(pedido) {
      if (DEMO) {
        const list = demoLoad();
        const id = "M-" + String(list.length + 1).padStart(4, "0");
        const total = pedido.items.reduce((s, it) => s + precioItem(it), 0);
        list.push({ ...pedido, id, total, estado: "Nuevo", fecha: new Date().toISOString() });
        demoSave(list);
        return { id, total };
      }
      return post({ action: "crear", pedido });
    },

    // La clienta consulta el estado con su número de pedido + Instagram
    async consultar(id, ig) {
      id = String(id).trim().toUpperCase();
      ig = String(ig).trim().replace(/^@+/, "").toLowerCase();
      if (DEMO) {
        const p = demoLoad().find((x) => x.id === id && x.instagram.toLowerCase() === ig);
        if (!p) throw new Error("No encontramos un pedido con ese número e Instagram.");
        return { ...p, items: p.items.map((it) => ({ cantidad: it.cantidad, nombre: it.nombre || "Personalizada: " + (it.punto ? "punto " + it.punto + ", " : "") + it.material + " " + it.ancho + ", " + it.color1 + (it.color2 ? " + " + it.color2 : "") })) };
      }
      const r = await fetch(C.API_URL + "?action=estado&id=" + encodeURIComponent(id) + "&ig=" + encodeURIComponent(ig));
      const data = await r.json();
      if (!data.ok) throw new Error(data.error || "No encontramos tu pedido.");
      return data;
    },

    async listar(clave) {
      if (DEMO) return demoLoad();
      const r = await fetch(C.API_URL + "?action=listar&clave=" + encodeURIComponent(clave));
      const data = await r.json();
      if (!data.ok) throw new Error(data.error || "Error del servidor");
      return data.pedidos;
    },

    async cambiarEstado(clave, id, estado) {
      if (DEMO) {
        const list = demoLoad();
        const p = list.find((x) => x.id === id);
        if (p) p.estado = estado;
        demoSave(list);
        return;
      }
      await post({ action: "estado", clave, id, estado });
    },

    // En modo demo, avisa al instante cuando otra pestaña crea un pedido
    onCambioDemo(cb) {
      if (DEMO) window.addEventListener("storage", (e) => { if (e.key === DEMO_KEY) cb(); });
    },
  };
})();
