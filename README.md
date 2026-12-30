# GYMVDDRODRIGO

Sitio web de **GYM EL VDD**: una sola página, rápida y adaptada a celulares.
No necesita instalar nada ni usar servidor: son archivos HTML, CSS y JavaScript.

## Qué incluye

- **Portada** con un indicador en vivo de *Abierto / Cerrado* y las clases de hoy.
- **Servicios** del gimnasio.
- **Horario de clases** por día, con botón para reservar por WhatsApp.
- **Planes y precios**, con un plan destacado.
- **Calculadora de IMC**.
- **Preguntas frecuentes**.
- **Contacto**: horario de atención, formulario que envía la consulta por WhatsApp (o por correo), mapa y redes sociales.
- Botón flotante de WhatsApp.

## Cómo cambiar los datos del gym

Todo se edita en **un solo archivo: [`js/config.js`](js/config.js)**:
nombre, eslogan, WhatsApp, teléfono, dirección, horario, clases, planes, precios, preguntas y color principal.

Antes de publicar, completa al menos:

| Campo        | Ejemplo                  | Para qué sirve                                      |
|--------------|--------------------------|-----------------------------------------------------|
| `whatsapp`   | `"59171234567"`          | Activa los botones *Reservar*, *Elegir plan* y el formulario |
| `direccion`  | `"Av. Siempre Viva 742"` | Muestra la dirección y el mapa                      |
| `ciudad`     | `"La Paz"`               | Se agrega a la dirección y al título de la página   |
| `moneda`     | `"Bs"`                   | Símbolo de los precios                              |
| `planes`     | —                        | Precios reales                                      |
| `horario`    | —                        | Horario real de atención                            |

Si un campo queda vacío (`""`), esa parte simplemente no se muestra.

## Verlo en tu computadora

Abre `index.html` con doble clic, o desde una terminal en esta carpeta:

```bash
python3 -m http.server 8000
```

y entra a <http://localhost:8000>.

## Publicarlo en internet

Cualquier hosting de sitios estáticos sirve, por ejemplo:

- **GitHub Pages**: en el repositorio, *Settings → Pages*, elige la rama y la carpeta raíz (`/`).
- **Netlify** o **Vercel**: arrastra la carpeta del proyecto o conecta el repositorio.

## Estructura

```
index.html        Estructura de la página
css/styles.css    Estilos
js/config.js      Datos del gym (edita este)
js/main.js        Lógica: horario, clases, IMC, formulario, menú
assets/           Ícono del sitio
```
