# Pulseras Mareth: guía de puesta en marcha

Este sistema tiene tres piezas, todas gratis:

| Pieza | Archivo | Para qué sirve |
|---|---|---|
| **Tienda** | `index.html` | El link de la bio de Instagram. La clienta arma su pedido. |
| **Panel** | `panel.html` | Solo para ustedes. Los pedidos aparecen solos, con sonido. |
| **Backend** | `backend/Codigo.gs` | Guarda los pedidos en una Google Sheet y les avisa por correo (Gmail). |

Mientras `API_URL` esté vacío en `config.js`, todo funciona en **modo demo**: los pedidos se guardan solo en tu navegador. Sirve para probar.

---

## Paso 1: Completa `config.js`
- `TRANSFERENCIA`: tus datos bancarios reales.
- Precios, colores y modelos: ya están cargados ($2.500 los estándar y $3.000 las personalizadas).
- **Fotos (recomendado):** crea la carpeta `img/`, guarda ahí las fotos de tus publicaciones (ej. `img/roja-azul.jpg`) y escribe el nombre en `foto: "img/roja-azul.jpg"`. Si no pones foto, se muestra un dibujo de la pulsera.

## Paso 2: Crea el backend (Google Sheets)
1. Entra a [sheets.new](https://sheets.new) con tu cuenta de Google y llama la hoja **"Pedidos Mareth"**.
2. Menú **Extensiones ▸ Apps Script**.
3. Borra lo que aparece, pega todo el contenido de `backend/Codigo.gs` y guarda (💾).
4. Arriba, elige la función **configurar** y pulsa ▶ **Ejecutar**. Acepta los permisos que pida Google. Eso:
   - crea la pestaña "Pedidos" en la hoja,
   - crea la **clave del panel** (aparece en el registro de ejecución; puedes cambiarla en ⚙️ Configuración del proyecto ▸ Propiedades del script ▸ `PANEL_CLAVE`),
   - te manda un **correo de prueba**. Desde ahí, cada pedido nuevo llega a tu Gmail al instante.
5. Arriba a la derecha, **Implementar ▸ Nueva implementación**:
   - Tipo: **Aplicación web**
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
   - Pulsa **Implementar** y acepta los permisos. Google mostrará "app no verificada": entra en *Configuración avanzada ▸ Ir a…*. Es tu propio script.
6. Copia la **URL de la aplicación web** (termina en `/exec`) y pégala en `config.js`, en `API_URL: "..."`.

> Si después cambias `Codigo.gs`, ve a **Implementar ▸ Administrar implementaciones ▸ ✏️ ▸ Versión: Nueva**. Si no lo haces, el cambio no se aplica.

## Paso 3 (opcional): Avisos también por Telegram
Los avisos por **correo** ya funcionan desde el paso 2. Para que otra persona también los reciba, agrega la propiedad `AVISO_EMAILS` con sus correos separados por coma. Telegram es solo si algún día lo quieres:
1. En Telegram, habla con **@BotFather**, escribe `/newbot` y ponle un nombre (ej. *Pedidos Mareth*). Te entregará un **token**.
2. En Apps Script, agrega la propiedad `TELEGRAM_TOKEN` con ese token.
3. Abre tu bot nuevo en Telegram y escríbele **hola**. Si quieren recibir los avisos entre varios, crea un grupo, agrega el bot y escribe "hola" en el grupo.
4. En Apps Script, elige la función **obtenerChatId** arriba y pulsa ▶ **Ejecutar**. En el registro aparece el número; guárdalo como propiedad `TELEGRAM_CHAT_ID`.
5. Ejecuta **probarTelegram** y te debería llegar un mensaje de prueba.

## Paso 4: Publica la página (GitHub Pages)
1. Crea una cuenta en [github.com](https://github.com) si no tienes.
2. Crea un repositorio público llamado `pulseras-mareth`.
3. **Add file ▸ Upload files** y arrastra todo el contenido de esta carpeta (menos `backend/`, que no hace falta subir).
4. **Settings ▸ Pages ▸ Branch: main ▸ Save**.
5. En 1 o 2 minutos tu página quedará en `https://TU-USUARIO.github.io/pulseras-mareth/`.
   - Tienda: esa URL. **Ponla en la bio de Instagram** (Editar perfil ▸ Enlaces).
   - Panel: la misma URL terminada en `panel.html`. Guárdala en favoritos y no la compartas. Aunque alguien la encuentre, sin la clave no ve nada.

## Uso diario
- Abre el panel y pulsa **🔔 Activar avisos** para escuchar un sonido con cada pedido nuevo.
- Cada pedido también llega a tu Gmail al instante, aunque no tengas el panel abierto (activa las notificaciones de la app Gmail en tu celular).
- Cambia el estado del pedido: **Nuevo → Pagado → Tejiendo → Listo → Entregado**.
- Toca el @ de la clienta para abrir su DM y coordinar el retiro en la USACH.
- La Google Sheet guarda todos los pedidos, así que tienes un respaldo y puedes sacar cuentas.

## Más adelante
- Envíos a domicilio: agregar el campo de dirección y el costo por comuna.
- Stock y "agotado" por color.
- Tu propio dominio (ej. `pulserasmareth.cl`).
