# Liminar: cómo publicarla y mantenerla

Liminar es una web estática: no tiene base de datos ni servidor. Son tres cosas:

- `index.html`: el diseño y los textos fijos de la web.
- `datos.js`: **todo lo que cambia** (fechas, horarios, mesas, actividades, paradas, contactos, links). Es el único archivo que hay que tocar en el día a día.
- `img/`: logos, stickers, fotos y la silueta de la Reforma.

---

## 1. Publicarla (una sola vez)

Todas las cuentas se crean con **fmsocialesunc@gmail.com**, nunca con un mail personal. Así la web sigue siendo de la agrupación aunque cambie quién milita.

**Camino recomendado: GitHub + Vercel (gratis)**

1. Crear una cuenta en github.com con el mail de la agrupación.
2. Crear un repositorio nuevo llamado `liminar` y subir el contenido de esta carpeta (botón "Add file" > "Upload files", arrastrando todo).
3. Crear una cuenta en vercel.com entrando con esa misma cuenta de GitHub.
4. En Vercel: "Add New" > "Project", elegir el repositorio `liminar` y apretar "Deploy". No hay que configurar nada.
5. Vercel les da una dirección del estilo `liminar.vercel.app`. Esa ya es la web publicada.

**Dirección actual:** https://liminar-fmsociales.vercel.app (proyecto `liminar` en la cuenta de Vercel "Franja Morada"). Es la única: la vieja, `liminar-eta.vercel.app`, se eliminó el 22/12/2026 y ya no funciona. Las direcciones se manejan en Vercel > proyecto > Settings > Domains.

**Camino más simple (sin GitHub): Netlify Drop**

1. Entrar a app.netlify.com/drop con el mail de la agrupación.
2. Arrastrar esta carpeta entera a la página.
3. Listo. Para actualizar, hay que volver a arrastrar la carpeta completa cada vez.

**Dominio propio (opcional):** se puede comprar un `.com.ar` en NIC Argentina (nic.ar) y conectarlo desde Vercel o Netlify ("Domains").

---

## 2. Actualizar la web

Con GitHub + Vercel: entrar al repositorio, abrir `datos.js`, tocar el lápiz ("Edit"), cambiar lo que haga falta y apretar "Commit changes". En un minuto la web se actualiza sola.

### Reglas para no romper nada

- Respetar las comillas `"..."`, las comas entre elementos y los corchetes `[ ]` y llaves `{ }`.
- Las fechas van siempre en formato `"AAAA-MM-DD"` (por ejemplo `"2027-03-15"`).
- Copiar una línea que ya funciona y cambiarle los datos es la forma más segura.
- Si después de un cambio la web aparece en blanco o le falta una sección, casi siempre es una coma o una comilla de más o de menos. Se puede volver a la versión anterior desde el historial del archivo en GitHub.

### Qué se edita y dónde (en `datos.js`)

| Qué | Dónde | Ejemplo |
|---|---|---|
| Fechas de "Próximas fechas" y de la pantalla Calendario (`cal` dice en qué grupo va) | `FECHAS` | `{ d: "2027-03-15", h: "2027-03-26", t: "Inscripción a materias", tipo: "tramite" },` |
| Turnos de examen | `TURNOS` | `{ n: "Febrero", insc: "2027-02-10", d: "2027-02-15", h: "2027-02-24" },` |
| Finales por materia (pestaña "Finales") | `FINALES` > `fechas` | sumar el turno a la materia: `"Julio-agosto": ["2027-07-28", "15 h", ""]` (fecha, hora, aula). El nombre del turno va igual que en `TURNOS` |
| Feriados (para calcular el cierre de inscripción a finales) | `FERIADOS` | `"2027-05-25"` |
| Horarios de cursado | `HORARIOS` | copiar uno de los del ingreso y cambiar `periodo` a `"1c"`, `"2c"` o `"anual"` |
| Primeros días de clase del ingreso (recuadro naranja de "Mi semana") | `PRIMEROS_DIAS` | `{ d: "2027-02-03", carrera: "so", t: "Introducción a la Sociología..." },` |
| Aulas de cursado | `HORARIOS` > `aula` (teóricos) y tercer dato de cada comisión | `aula: "Baterías A, aula 3",` · `["B", "Guido Montali", "Baterías A, aula 3"]` |
| Comisión con horario propio | `HORARIOS` > cuarto dato de la comisión | `["B", "Guido Montali", "", [["Miércoles", "Presencial", "14 a 16 h"]]]` |
| Planes, correlativas, salidas laborales y requisitos ("Tu carrera") | `PLANES` (y `CICLO_COMUN` para lo común de Ciencia Política y Sociología) | `["est2", "Estadística II", ["est1"]]` = Estadística II tiene de correlativa a Estadística I |
| Actividades de la Franja | `ACTIVIDADES` | `{ fecha: "2027-02-03", hora: "18 h", lugar: "Baterías A", titulo: "Clase de apoyo: IEUCS", texto: "Abierta a cualquier estudiante." },` |
| Drives de 1° a 5° año | `CARRERAS` > `driveCarrera` | pegar el link entre las comillas |
| Color de cada línea (por empresa, igual que Tu Bondi) | `LINEAS` y `EMPRESAS` | `"85": "SiBus",` |
| Paradas y líneas | `PARADAS` | (el cartel del mapa está en `index.html`; si cambian líneas, avisar para actualizar el dibujo) |
| Lugares en Google Maps | `LUGARES` | si un link no cae bien, agregar `link: "https://maps.app.goo.gl/..."` |
| Contactos de la facultad | `CONTACTOS` | |
| Links (Guaraní, RET, comedor, Casa del Estudiante, Tu Bondi, etc.) | `LINKS` | |
| Canales de difusión (WhatsApp e Instagram) | `LINKS` > `canalWhatsApp`, `canalInstagram` | pegar el link; el botón "¿Querés que te avisemos?" aparece solo |
| Formulario "¿Algo está mal? Avisanos" | `LINKS` > `reportar` | pegar el link del Google Form; si está vacío, el botón no aparece |
| Formulario "Sumate" | `LINKS` > `sumate` | pegar el link del formulario; si está vacío, el botón lleva a Instagram |
| Conducción de la FUC | `AJUSTES` > `conduccionFUC` | poner `true` **solo cuando esté confirmado** |

Las horas de cursado van siempre como `"9 a 11 h"` (o `"9:30 a 11 h"`): con eso se arma solo "Mi semana", el cronograma semanal que cada estudiante descarga en PNG. Si un aula está vacía aparece "Aula a confirmar".

Códigos de carrera: `"cp"` Ciencia Política, `"so"` Sociología, `"ts"` Trabajo Social, `"todas"` común a las tres.

Lo que está vacío (`ACTIVIDADES`, `driveCarrera`) muestra un aviso de "muy pronto" hasta que se carga algo, y desaparece solo.

Los avisos naranjas (inscripción de febrero y primera clase) están en `index.html`. Cada uno tiene `data-hasta="AAAA-MM-DD"`: pasada esa fecha, desaparece solo.

---

## 3. Calendario de mantenimiento 2027

| Cuándo | Qué actualizar |
|---|---|
| Enero | Fechas de las clases de apoyo del ingreso (`ACTIVIDADES`) |
| Febrero | Aulas de los finales de febrero y marzo (`FINALES`) |
| Marzo | Horarios del 1° cuatrimestre (`HORARIOS`) · Drives de 1° a 5° año |
| Mayo | Aulas de los finales de mayo (`FINALES`) |
| Julio | Mesas de julio-agosto · Horarios del 2° cuatrimestre |
| Septiembre | Mesas del turno especial |
| Noviembre | Mesas de noviembre y diciembre · Fechas del ingreso 2028 |
| Diciembre | Calendario académico 2028 completo (`FECHAS` y `TURNOS`) |
| Siempre | Actividades nuevas · Cambiar la fecha de "Última actualización" al pie de `index.html` |

Conviene que **una persona sea responsable** de la web y otra sepa hacerlo de respaldo.

---

## Las tres marcas

- **Liminar** es la herramienta (la web).
- **AMO Sociales** (Académica, Moderna, Organizada) es la campaña.
- **Franja Morada Sociales** es quien firma.

En redes, que cada publicación de fechas o trámites cierre con "más info en Liminar".

---

## 4. Antes de lanzarla

- [ ] Confirmar con la facultad las fechas del RET del 1° y 2° cuatrimestre (el calendario oficial dice 2026).
- [x] Introducción a los Estudios Universitarios arranca el 1/2 (confirmado).
- [ ] Probar los botones de Google Maps y reemplazar los que no caigan bien.
- [ ] Drives abiertos con "cualquiera con el link" y con dueño fmsocialesunc@gmail.com.
- [ ] Logos y stickers copiados a la cuenta de la agrupación.
- [ ] Mirar la web en un par de celulares distintos.
