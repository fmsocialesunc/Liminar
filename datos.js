/* =========================================================
   LIMINAR · datos
   Este es el único archivo que hay que tocar para actualizar
   fechas, horarios y links. (Más adelante se reemplaza por la
   planilla de Google Sheets.)
   Fechas en formato AAAA-MM-DD.
   ========================================================= */

/* Ajustes generales.
   conduccionFUC: poner true solo cuando esté confirmado. Muestra "conducción de la FUC" en Nosotros,
   en Bibliografía y en Tus derechos. Con false, esos textos hablan solo de Franja Morada Sociales. */
const AJUSTES = { conduccionFUC: true };

const LINKS = {
  guarani: "https://autogestion.guarani.unc.edu.ar/",
  miunc: "https://mi.unc.edu.ar/#/inicio",
  comedor: "https://mi.unc.edu.ar/#/comedor-universitario",
  becasUnc: "https://www.unc.edu.ar/vida-estudiantil/becas-0",
  unc: "https://www.unc.edu.ar/",
  pasos: "https://pasosunc.com",
  aula: "https://sociales.aulavirtual.unc.edu.ar/",
  aulaTutorial: "https://www.youtube.com/watch?v=4gejmuc4cZA",
  facu: "https://sociales.unc.edu.ar/",
  facuEstudiantes: "https://sociales.unc.edu.ar/estudiantes",
  facuDerechos: "https://sociales.unc.edu.ar/content/derechos-estudiantiles",
  ret: "https://ret-fcs-unc.vercel.app/",
  retInstructivo: "https://sociales.unc.edu.ar/content/inscripci-n-al-ret-nueva-modalidad-para-el-segundo-cuatrimestre-de-2026",
  bec: "https://sociales.unc.edu.ar/content/bec-2026-inscripciones-abiertas-para-estudiantes-de-sociales",
  becProvincia: "https://www.cba.gov.ar/boleto-cordobes",
  apuntes: "https://forms.gle/1RLJ7iRoNWdHnbsu6",
  instagram: "https://www.instagram.com/fmsocialesunc/",
  beacons: "https://beacons.ai/fmsociales",
  mail: "fmsocialesunc@gmail.com",
  casa: "https://casadelestudiante.turnos.unc.edu.ar",
  casaNota: "https://www.unc.edu.ar/comunicaci%C3%B3n/la-casa-del-estudiante-de-la-unc-ya-funciona-las-24-horas",
  tuBondi: "https://micronauta4.dnsalias.net/web/urbano/?conf=cbaciudad",
  // Canales de difusión y formulario "Sumate": pegar los links cuando estén. Vacíos = no se muestran.
  canalWhatsApp: "",
  canalInstagram: "",
  sumate: "",
  maps: "https://www.google.com/maps/search/?api=1&query=Facultad+de+Ciencias+Sociales+UNC+Av.+Enrique+Barros+Ciudad+Universitaria+C%C3%B3rdoba"
};

/* drive: carpeta del INGRESO 2027 (bibliografía, correlativas y grupos de WhatsApp del ingreso).
   driveCarrera: carpeta con la bibliografía de 1° a 5° año. Dejar "" hasta tenerla. */
const CARRERAS = [
  { id: "cp", nombre: "Ciencia Política", drive: "https://drive.google.com/drive/folders/1q4n_Z42HzgpCsXQzFUrYhI89HEN8YsgV?usp=drive_link", driveCarrera: "" },
  { id: "so", nombre: "Sociología", drive: "https://drive.google.com/drive/folders/13h6Ywj40_bGAbNHwYNUFr0tmqdPsaNRr?usp=drive_link", driveCarrera: "" },
  { id: "ts", nombre: "Trabajo Social", drive: "https://drive.google.com/drive/folders/10XFPT_M80Gj5KJD62bjNyJS37ldk3-y6?usp=drive_link", driveCarrera: "" }
];

/* Calendario académico 2027 (FCS-UNC). "aConfirmar": el PDF oficial dice 2026. */
const FECHAS = [
  { d: "2026-12-14", h: "2027-02-08", t: "Inscripción al RET para ingresantes", tipo: "tramite", link: "ret" },
  { d: "2027-02-01", t: "Arranca el ingreso: acto de apertura, 17:30 h, Pabellón Argentina", tipo: "ingreso" },
  { d: "2027-02-08", h: "2027-02-09", t: "Feriado de Carnaval: no hay clases", tipo: "feriado" },
  { d: "2027-02-10", t: "Abre la inscripción al turno de febrero", tipo: "examen" },
  { d: "2027-02-15", h: "2027-02-24", t: "Turno de exámenes de febrero", tipo: "examen" },
  { d: "2027-02-22", h: "2027-03-05", t: "Inscripción a ayudantías y adscripciones", tipo: "tramite" },
  { d: "2027-02-25", t: "Abre la inscripción al turno de marzo", tipo: "examen" },
  { d: "2027-03-01", h: "2027-03-11", t: "Turno de exámenes de marzo", tipo: "examen" },
  { d: "2027-03-01", h: "2027-03-31", t: "Anteproyectos de TFG (Sociología y Ciencia Política), 1° fecha", tipo: "tramite" },
  { d: "2027-03-08", h: "2027-03-12", t: "Semana de evaluaciones del ingreso", tipo: "ingreso" },
  { d: "2027-03-15", h: "2027-03-19", t: "Recuperatorios del ingreso", tipo: "ingreso" },
  { d: "2027-03-15", h: "2027-03-26", t: "Inscripción a materias del 1° cuatrimestre", tipo: "tramite", link: "guarani" },
  { d: "2027-03-15", h: "2027-03-26", t: "Inscripción al RET, 1° cuatrimestre", tipo: "tramite", link: "ret", aConfirmar: true },
  { d: "2027-03-29", h: "2027-07-09", t: "Primer cuatrimestre", tipo: "clases" },
  { d: "2027-05-17", t: "Abre la inscripción al turno especial de mayo", tipo: "examen" },
  { d: "2027-05-24", h: "2027-05-31", t: "Turno especial de mayo", tipo: "examen" },
  { d: "2027-06-24", t: "Colación de grado · Sala de las Américas, Pabellón Argentina", tipo: "otro" },
  { d: "2027-06-28", h: "2027-07-23", t: "Inscripción a ayudantías y adscripciones", tipo: "tramite" },
  { d: "2027-07-05", h: "2027-07-08", t: "Coloquios del 1° cuatrimestre (sin inscripción)", tipo: "examen" },
  { d: "2027-07-12", h: "2027-07-23", t: "Receso invernal", tipo: "feriado" },
  { d: "2027-07-19", t: "Abre la inscripción al turno de julio-agosto", tipo: "examen" },
  { d: "2027-07-26", h: "2027-08-06", t: "Turno de exámenes de julio-agosto", tipo: "examen" },
  { d: "2027-08-01", h: "2027-08-31", t: "Anteproyectos de TFG (Sociología y Ciencia Política), 2° fecha", tipo: "tramite" },
  { d: "2027-08-02", h: "2027-08-13", t: "Inscripción al RET, 2° cuatrimestre", tipo: "tramite", link: "ret", aConfirmar: true },
  { d: "2027-08-09", h: "2027-08-13", t: "Inscripción a materias del 2° cuatrimestre", tipo: "tramite", link: "guarani" },
  { d: "2027-08-09", h: "2027-11-19", t: "Segundo cuatrimestre", tipo: "clases" },
  { d: "2027-09-13", t: "Abre la inscripción al turno especial de septiembre", tipo: "examen" },
  { d: "2027-09-20", h: "2027-09-24", t: "Turno especial de septiembre", tipo: "examen" },
  { d: "2027-11-01", h: "2027-12-10", t: "Inscripción a carreras · Ingreso 2028", tipo: "ingreso" },
  { d: "2027-11-08", h: "2027-11-19", t: "Coloquios de materias anuales (sin inscripción)", tipo: "examen" },
  { d: "2027-11-15", h: "2027-11-19", t: "Coloquios del 2° cuatrimestre (sin inscripción)", tipo: "examen" },
  { d: "2027-11-15", h: "2027-11-26", t: "Inscripción a ayudantías y adscripciones", tipo: "tramite" },
  { d: "2027-11-24", t: "Colación de grado · Sala de las Américas, Pabellón Argentina", tipo: "otro" },
  { d: "2027-11-24", t: "Abre la inscripción al turno de noviembre", tipo: "examen" },
  { d: "2027-11-29", h: "2027-12-07", t: "Turno de exámenes de noviembre", tipo: "examen" },
  { d: "2027-12-01", h: "2027-12-20", t: "Anteproyectos de TFG (Sociología y Ciencia Política), 3° fecha", tipo: "tramite" },
  { d: "2027-12-09", t: "Abre la inscripción al turno de diciembre", tipo: "examen" },
  { d: "2027-12-13", h: "2027-12-17", t: "Inscripción a materias · Ingreso 2028", tipo: "ingreso" },
  { d: "2027-12-13", h: "2027-12-22", t: "Turno de exámenes de diciembre", tipo: "examen" }
];

/* Turnos de examen 2027 (finales) */
const TURNOS = [
  { n: "Febrero", insc: "2027-02-10", d: "2027-02-15", h: "2027-02-24" },
  { n: "Marzo", insc: "2027-02-25", d: "2027-03-01", h: "2027-03-11" },
  { n: "Mayo", insc: "2027-05-17", d: "2027-05-24", h: "2027-05-31", especial: true },
  { n: "Julio-agosto", insc: "2027-07-19", d: "2027-07-26", h: "2027-08-06" },
  { n: "Septiembre", insc: "2027-09-13", d: "2027-09-20", h: "2027-09-24", especial: true },
  { n: "Noviembre", insc: "2027-11-24", d: "2027-11-29", h: "2027-12-07" },
  { n: "Diciembre", insc: "2027-12-09", d: "2027-12-13", h: "2027-12-22" }
];

/* Mesas de examen por materia: se completan cuando la facultad las publique.
   Formato: { materia, carrera: "cp"|"so"|"ts"|"todas", turno, fecha, hora, aula } */
const MESAS = [];

/* Horarios de cursado.
   periodo: "ingreso" ahora; cuando salgan los de 2027 se agregan con "1c", "2c" o "anual".
   Horas siempre como "9 a 11 h" o "9:30 a 11 h": así se arma solo el cronograma semanal ("Mi semana").
   aula (teóricos): entre las comillas. Vacío = "Aula a confirmar".
   comisiones (prácticos): ["Letra", "Docente", "Aula"]. Aula vacía = "Aula a confirmar".
   Si una comisión tiene un horario distinto al del práctico, se agrega como cuarto elemento:
   ["B", "Docente", "Aula", [["Miércoles", "Presencial", "14 a 16 h"]]]  */
const HORARIOS = [
  // Introducción a los Estudios Universitarios de las Ciencias Sociales: común a las 3 carreras
  { periodo: "ingreso", carrera: "todas", materia: "Introducción a los Estudios Universitarios de las Ciencias Sociales", sigla: "IEUCS", tipo: "Teórico", turno: "Mañana",
    clases: [["Lunes", "Presencial", "9 a 11 h"], ["Viernes", "Virtual", "9 a 13 h"]], docentes: "Susana Andrada y Zenaida Garay Reina", aula: "", inicia: "2027-02-05" },
  { periodo: "ingreso", carrera: "todas", materia: "Introducción a los Estudios Universitarios de las Ciencias Sociales", sigla: "IEUCS", tipo: "Teórico", turno: "Tarde",
    clases: [["Lunes", "Presencial", "16 a 18 h"], ["Viernes", "Virtual", "16 a 20 h"]], docentes: "Rossana Crosetto y Luis Arévalo", aula: "", inicia: "2027-02-05" },
  { periodo: "ingreso", carrera: "todas", materia: "Introducción a los Estudios Universitarios de las Ciencias Sociales", sigla: "IEUCS", tipo: "Práctico", turno: "Mañana",
    clases: [["Lunes", "Presencial", "11 a 13 h"], ["Viernes", "Virtual", "9 a 13 h"]],
    comisiones: [["A", "Mariano Schejter", ""], ["B", "Guido Montali", ""], ["C", "Mauricio Fernández Gioino", ""], ["D", "Daniela Coseani", ""]], inicia: "2027-02-05" },
  { periodo: "ingreso", carrera: "todas", materia: "Introducción a los Estudios Universitarios de las Ciencias Sociales", sigla: "IEUCS", tipo: "Práctico", turno: "Tarde",
    clases: [["Lunes", "Presencial", "18 a 20 h"], ["Viernes", "Virtual", "16 a 20 h"]],
    comisiones: [["E", "Ernesto Roland", ""], ["F", "Luana Massei del Papa", ""], ["G", "Javier Sueldo", ""], ["H", "Ana Lázzaro", ""]], inicia: "2027-02-05" },

  // Ciencia Política
  { periodo: "ingreso", carrera: "cp", materia: "Introducción a la Ciencia Política", sigla: "ICP", tipo: "Teórico", turno: "Único",
    clases: [["Martes", "Presencial", "16 a 18 h"], ["Jueves", "Aula virtual y consultas", ""]], docentes: "Zenaida Garay", aula: "", inicia: "2027-02-02" },
  { periodo: "ingreso", carrera: "cp", materia: "Introducción a la Ciencia Política", sigla: "ICP", tipo: "Práctico", turno: "Único",
    clases: [["Martes", "Presencial", "18 a 20 h"], ["Jueves", "Aula virtual y consultas", ""]],
    comisiones: [["A", "Inés Ksiazenicki", ""], ["B", "Mauricio Fernández Gioino", ""], ["C", "Ernesto Roland", ""], ["D", "María Celeste Ghiano", ""]], inicia: "2027-02-02" },

  // Sociología
  { periodo: "ingreso", carrera: "so", materia: "Introducción a la Sociología", sigla: "IS", tipo: "Teórico", turno: "Único",
    clases: [["Miércoles", "Presencial", "16 a 18 h"]], docentes: "Luis Arévalo y Martín Zanotti", aula: "", inicia: "2027-02-03" },
  { periodo: "ingreso", carrera: "so", materia: "Introducción a la Sociología", sigla: "IS", tipo: "Práctico", turno: "Único",
    clases: [["Miércoles", "Presencial", "18 a 20 h"], ["Viernes", "Virtual", "14 a 16 h"]],
    comisiones: [["A", "Guido Montali", ""], ["B", "Ana Inés Lazzaro", ""], ["C", "Mariano Schejter", ""]], inicia: "2027-02-03" },

  // Trabajo Social
  { periodo: "ingreso", carrera: "ts", materia: "Introducción al Trabajo Social", sigla: "ITS", tipo: "Teórico", turno: "Único",
    clases: [["Martes", "Virtual", "16 a 18 h"], ["Jueves", "Presencial", "16 a 18 h"]], docentes: "Rossana Crosetto", aula: "", inicia: "2027-02-02" },
  { periodo: "ingreso", carrera: "ts", materia: "Introducción al Trabajo Social", sigla: "ITS", tipo: "Práctico", turno: "Único",
    clases: [["Martes", "Virtual", "18 a 20 h"], ["Jueves", "Presencial", "18 a 20 h"]],
    comisiones: [["A", "Susana Andrada", ""], ["B", "Natalia González", ""], ["C", "Javier Sueldo", ""], ["D", "Silvia Drovetta", ""], ["E", "Eliana López", ""]], inicia: "2027-02-02" }
];

/* Paradas de colectivo (las del mapa se dibujan en index.html; acá está la lista de abajo).
   600 y 601 son circulares: 600 horario, 601 antihorario. */
const PARADAS = [
  { n: "1", donde: "Frente a Ciencias de la Comunicación", sentido: "Llegás desde el centro",
    lineas: ["16","20","21","22","26","41","45","52","66","71","73","76","81"] },
  { n: "2", donde: "Delante del Campus Virtual, frente al Parque Las Tejas", sentido: "Volvés al centro",
    lineas: ["20","22","26","32","41","43","45","71","73","76","81","600","601"] },
  { n: "3", donde: "Bv. Enrique Barros, delante de Ciencias Económicas", sentido: "Llegás desde el centro",
    lineas: ["13","18","19","24","29","67","83","84","600","601"] },
  { n: "4", donde: "Bv. Enrique Barros, delante de Dirección de Deportes", sentido: "Volvés al centro",
    lineas: ["13","18","19","24","29","67","83","84","600","601"] }
];

/* Lugares del mapa con su link a Google Maps.
   Si algún link no cae en el lugar justo, reemplazá "q" por el link copiado desde Google Maps
   (Compartir > Copiar vínculo) en el campo "link". */
const LUGARES = [
  { n: "Facultad de Ciencias Sociales", q: "Facultad de Ciencias Sociales UNC, Av. Enrique Barros, Ciudad Universitaria, Córdoba" },
  { n: "Casa del Estudiante", q: "Casa del Estudiante UNC, Ciudad Universitaria, Córdoba" },
  { n: "Pabellón de los Reformistas", q: "Pabellón de los Reformistas, Ciudad Universitaria, Córdoba" },
  { n: "Baterías A", q: "Baterías A, Ciudad Universitaria, Córdoba" },
  { n: "Baterías B", q: "Baterías B, Ciudad Universitaria, Córdoba" },
  { n: "Baterías C", q: "Baterías C, Ciudad Universitaria, Córdoba" },
  { n: "Baterías D", q: "Baterías D, Ciudad Universitaria, Córdoba" },
  { n: "Pabellón Argentina", q: "Pabellón Argentina, Ciudad Universitaria, Córdoba" },
  { n: "Comedor universitario", q: "Comedor Universitario UNC, Ciudad Universitaria, Córdoba" },
  { n: "Sec. de Bienestar (BiMo)", q: "Secretaría de Bienestar Universitario y Modernización UNC, Ciudad Universitaria, Córdoba" }
];

/* Contactos de la facultad (fuente: sociales.unc.edu.ar/facultad/telefonos y despacho de estudiantes).
   Teléfono general: 5353900 / 4473900 + interno. */
const CONTACTOS = [
  { area: "Despacho de Estudiantes", mail: "despachoestudiantesgrado@fcs.unc.edu.ar", int: "26021",
    para: "Certificados, problemas con inscripciones en Guaraní, errores en tus datos, mesas especiales, legalizaciones, carga de CUIL para el boleto y trámite de egreso." },
  { area: "Mesa de Entradas", mail: "mesadeentradas@fcs.unc.edu.ar", int: "26022",
    para: "Pases y equivalencias (internas, externas, de idioma, de seminarios), cancelación de matrícula y notas formales. Atiende de lunes a viernes de 9 a 12." },
  { area: "Secretaría Académica", mail: "academica@fcs.unc.edu.ar", int: "26013 / 26041",
    para: "Temas académicos que no se resuelven en la cátedra: cursado, programas, problemas con una materia." },
  { area: "Secretaría de Asuntos Estudiantiles (SAE)", mail: "sae@fcs.unc.edu.ar", int: "26004",
    para: "RET, boleto educativo, becas y bienestar estudiantil." },
  { area: "Ingreso", mail: "ingreso@fcs.unc.edu.ar", int: "",
    para: "Consultas sobre la inscripción y el ciclo introductorio." },
  { area: "Cuenta @mi.unc", mail: "usuarios.unc@fcs.unc.edu.ar", int: "",
    para: "Si no podés crear o activar tu mail institucional." },
  { area: "Dirección de Ciencia Política", mail: "cienciapolitica@fcs.unc.edu.ar", int: "26006",
    para: "Plan de estudios, correlatividades y temas de la carrera." },
  { area: "Dirección de Sociología", mail: "sociologia@fcs.unc.edu.ar", int: "26006",
    para: "Plan de estudios, correlatividades y temas de la carrera." },
  { area: "Dirección de Trabajo Social", mail: "trabajosocial@fcs.unc.edu.ar", int: "26005",
    para: "Plan de estudios, correlatividades, prácticas y temas de la carrera." },
  { area: "Biblioteca Lic. Víctor Guzmán", mail: "bibliotecavictorguzman@fcs.unc.edu.ar", int: "26012",
    para: "Préstamos y libre deuda (necesario para egresar)." },
  { area: "Tecnología Educativa", mail: "tecnologiaeducativa@fcs.unc.edu.ar", int: "26002",
    para: "Problemas con el aula virtual." },
  { area: "Egreso", mail: "egresar@fcs.unc.edu.ar", int: "",
    para: "Consultas sobre colación, diploma y analítico." }
];

/* Actividades de la Franja: abiertas a cualquier estudiante.
   Formato: { fecha: "AAAA-MM-DD", hora, lugar, titulo, texto } */
const ACTIVIDADES = [];
