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
  miunc: "https://mi.unc.edu.ar/#/",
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
  // Formulario "¿Algo está mal? Avisanos" (Google Forms de fmsocialesunc@gmail.com). Vacío = el botón no se muestra.
  reportar: "",
  maps: "https://www.google.com/maps/search/?api=1&query=Facultad+de+Ciencias+Sociales+UNC+Av.+Enrique+Barros+Ciudad+Universitaria+C%C3%B3rdoba"
};

/* drive: carpeta del INGRESO 2027 (bibliografía, correlativas y grupos de WhatsApp del ingreso).
   driveCarrera: carpeta con la bibliografía de 1° a 5° año. Dejar "" hasta tenerla. */
const CARRERAS = [
  { id: "cp", nombre: "Ciencia Política", drive: "https://drive.google.com/drive/folders/1q4n_Z42HzgpCsXQzFUrYhI89HEN8YsgV?usp=drive_link", driveCarrera: "" },
  { id: "so", nombre: "Sociología", drive: "https://drive.google.com/drive/folders/13h6Ywj40_bGAbNHwYNUFr0tmqdPsaNRr?usp=drive_link", driveCarrera: "" },
  { id: "ts", nombre: "Trabajo Social", drive: "https://drive.google.com/drive/folders/10XFPT_M80Gj5KJD62bjNyJS37ldk3-y6?usp=drive_link", driveCarrera: "" }
];

/* Estas fechas arman "Próximas fechas" (inicio) y la pantalla Calendario.
   cal: ["grupo", "nombre en el Calendario", "aclaración opcional"]. Sin cal, no sale en el Calendario.
   Grupos: ing27 (inscripciones del ingreso), ingc (clases y evaluaciones del ingreso), ing28, mat (materias de 1° a 5°), ret, cla (clases), eva (coloquios), ayu, tfg, col.
   hasta: true = se muestra como "Hasta el...". */
/* Calendario académico 2027 (FCS-UNC). "aConfirmar": el PDF oficial dice 2026. */
const FECHAS = [
  { d: "2026-11-02", h: "2026-12-11", t: "Inscripción a carreras · Ingreso 2027", tipo: "ingreso", cal: ["ing27", "A la carrera"] },
  { d: "2026-12-14", h: "2026-12-18", t: "Inscripción a materias · Ingreso 2027", tipo: "ingreso", cal: ["ing27", "A las materias del ingreso"] },
  { d: "2026-12-14", h: "2027-02-08", t: "Inscripción al RET para ingresantes", tipo: "tramite", link: "ret", cal: ["ing27", "RET", "Si trabajás o tenés personas a cargo."] },
  { d: "2027-02-01", t: "Arranca el ingreso: acto de apertura, 17:30 h, Pabellón Argentina", tipo: "ingreso", cal: ["ingc", "Acto de apertura y primera clase", "17:30 h, Pabellón Argentina."] },
  { d: "2027-02-01", h: "2027-02-05", t: "Nueva inscripción a las carreras · Ingreso 2027", tipo: "ingreso", cal: ["ing27", "A la carrera, segunda oportunidad"] },
  { d: "2027-02-01", h: "2027-02-11", t: "Nueva inscripción a las materias del ingreso (si recién te anotás a la carrera, desde el 5)", tipo: "ingreso", cal: ["ing27", "A las materias del ingreso, segunda oportunidad", "Si recién te anotás a la carrera, es desde el 5 de febrero."] },
  { d: "2027-02-08", h: "2027-02-09", t: "Feriado de Carnaval: no hay clases", tipo: "feriado" },
  { d: "2027-02-10", t: "Abre la inscripción a finales: turno de febrero", tipo: "examen" },
  { d: "2027-02-15", h: "2027-02-24", t: "Turno de exámenes de febrero", tipo: "examen" },
  { d: "2027-02-22", h: "2027-03-05", t: "Inscripción a ayudantías y adscripciones", tipo: "tramite", cal: ["ayu", "Materias anuales y del 1° cuatrimestre"] },
  { d: "2027-02-25", t: "Abre la inscripción a finales: turno de marzo", tipo: "examen" },
  { d: "2027-03-01", h: "2027-03-11", t: "Turno de exámenes de marzo", tipo: "examen" },
  { d: "2027-03-01", h: "2027-03-31", t: "Anteproyectos de TFG (Sociología y Ciencia Política), 1° fecha", tipo: "tramite", cal: ["tfg", "Sociología y Ciencia Política: anteproyecto, 1° fecha"] },
  { d: "2027-03-08", h: "2027-03-12", t: "Semana de evaluaciones del ingreso", tipo: "ingreso", cal: ["ingc", "Evaluaciones"] },
  { d: "2027-03-15", h: "2027-03-19", t: "Recuperatorios del ingreso", tipo: "ingreso", cal: ["ingc", "Recuperatorios"] },
  { d: "2027-03-15", h: "2027-03-26", t: "Inscripción a materias del 1° cuatrimestre", tipo: "tramite", link: "guarani", cal: ["mat", "1° cuatrimestre"] },
  { d: "2027-03-15", h: "2027-03-26", t: "Inscripción al RET, 1° cuatrimestre", tipo: "tramite", link: "ret", aConfirmar: true, cal: ["ret", "1° cuatrimestre"] },
  { d: "2027-03-29", h: "2027-07-09", t: "Primer cuatrimestre", tipo: "clases", cal: ["cla", "1° cuatrimestre"] },
  { d: "2027-05-17", t: "Abre la inscripción a finales: turno especial de mayo", tipo: "examen" },
  { d: "2027-05-24", h: "2027-05-31", t: "Turno especial de mayo", tipo: "examen" },
  { d: "2027-06-24", t: "Colación de grado · Sala de las Américas, Pabellón Argentina", tipo: "otro", cal: ["col", "Colación de grado", "Sala de las Américas, Pabellón Argentina."] },
  { d: "2027-06-28", h: "2027-07-23", t: "Inscripción a ayudantías y adscripciones", tipo: "tramite", cal: ["ayu", "Materias del 2° cuatrimestre"] },
  { d: "2027-07-05", h: "2027-07-08", t: "Coloquios del 1° cuatrimestre (sin inscripción)", tipo: "examen", cal: ["eva", "Coloquios del 1° cuatrimestre", "No hace falta anotarse."] },
  { d: "2027-07-12", h: "2027-07-23", t: "Receso invernal", tipo: "feriado", cal: ["cla", "Receso de invierno", "No hay clases."] },
  { d: "2027-07-19", t: "Abre la inscripción a finales: turno de julio-agosto", tipo: "examen" },
  { d: "2027-07-26", h: "2027-08-06", t: "Turno de exámenes de julio-agosto", tipo: "examen" },
  { d: "2027-08-01", h: "2027-08-31", t: "Anteproyectos de TFG (Sociología y Ciencia Política), 2° fecha", tipo: "tramite", cal: ["tfg", "Sociología y Ciencia Política: anteproyecto, 2° fecha"] },
  { d: "2027-08-02", h: "2027-08-13", t: "Inscripción al RET, 2° cuatrimestre", tipo: "tramite", link: "ret", aConfirmar: true, cal: ["ret", "2° cuatrimestre"] },
  { d: "2027-08-09", h: "2027-08-13", t: "Inscripción a materias del 2° cuatrimestre", tipo: "tramite", link: "guarani", cal: ["mat", "2° cuatrimestre"] },
  { d: "2027-08-09", h: "2027-11-19", t: "Segundo cuatrimestre", tipo: "clases", cal: ["cla", "2° cuatrimestre"] },
  { d: "2027-09-13", t: "Abre la inscripción a finales: turno especial de septiembre", tipo: "examen" },
  { d: "2027-09-20", h: "2027-09-24", t: "Turno especial de septiembre", tipo: "examen" },
  { d: "2027-11-01", h: "2027-12-10", t: "Inscripción a carreras · Ingreso 2028", tipo: "ingreso", cal: ["ing28", "A la carrera"] },
  { d: "2027-11-08", h: "2027-11-19", t: "Coloquios de materias anuales (sin inscripción)", tipo: "examen", cal: ["eva", "Coloquios de materias anuales", "No hace falta anotarse."] },
  { d: "2027-11-15", h: "2027-11-19", t: "Coloquios del 2° cuatrimestre (sin inscripción)", tipo: "examen", cal: ["eva", "Coloquios del 2° cuatrimestre", "No hace falta anotarse."] },
  { d: "2027-11-15", h: "2027-11-26", t: "Inscripción a ayudantías y adscripciones", tipo: "tramite", cal: ["ayu", "Ingreso 2028"] },
  { d: "2027-11-24", t: "Colación de grado · Sala de las Américas, Pabellón Argentina", tipo: "otro", cal: ["col", "Colación de grado", "Sala de las Américas, Pabellón Argentina."] },
  { d: "2027-11-24", t: "Abre la inscripción a finales: turno de noviembre", tipo: "examen" },
  { d: "2027-11-29", h: "2027-12-07", t: "Turno de exámenes de noviembre", tipo: "examen" },
  { d: "2027-12-01", h: "2027-12-20", t: "Anteproyectos de TFG (Sociología y Ciencia Política), 3° fecha", tipo: "tramite", cal: ["tfg", "Sociología y Ciencia Política: anteproyecto, 3° fecha"] },
  { d: "2027-12-09", t: "Abre la inscripción a finales: turno de diciembre", tipo: "examen" },
  { d: "2027-12-13", h: "2027-12-17", t: "Inscripción a materias · Ingreso 2028", tipo: "ingreso", cal: ["ing28", "A las materias del ingreso"] },
  { d: "2027-12-13", h: "2027-12-22", t: "Turno de exámenes de diciembre", tipo: "examen" },
  { d: "2027-03-31", t: "Último día para presentar el TFG de Trabajo Social (turno de mayo)", tipo: "tramite", cal: ["tfg", "Trabajo Social: trabajo final, turno de mayo"], hasta: true },
  { d: "2027-05-31", t: "Último día para presentar el TFG de Trabajo Social (turno de julio)", tipo: "tramite", cal: ["tfg", "Trabajo Social: trabajo final, turno de julio"], hasta: true },
  { d: "2027-07-02", t: "Último día para presentar el TFG de Trabajo Social (turno de septiembre)", tipo: "tramite", cal: ["tfg", "Trabajo Social: trabajo final, turno de septiembre"], hasta: true },
  { d: "2027-10-29", t: "Último día para presentar el TFG de Trabajo Social (turno de noviembre-diciembre)", tipo: "tramite", cal: ["tfg", "Trabajo Social: trabajo final, turno de noviembre-diciembre"], hasta: true },
  // soloCal: aparece en el Calendario, pero no en "Próximas fechas"
  { d: "2027-02-01", h: "2027-03-19", t: "Clases del ingreso", tipo: "clases", cal: ["ingc", "Clases"], soloCal: true },
  { d: "2027-03-29", h: "2027-11-19", t: "Materias anuales", tipo: "clases", cal: ["cla", "Materias anuales"], soloCal: true },
  { d: "2027-04-05", h: "2027-07-09", t: "Seminarios y cursos libres, 1° cuatrimestre", tipo: "clases", cal: ["cla", "Seminarios y cursos libres, 1° cuatrimestre", "Cada uno tiene sus propias fechas dentro de este período."], soloCal: true },
  { d: "2027-08-17", h: "2027-11-19", t: "Seminarios y cursos libres, 2° cuatrimestre", tipo: "clases", cal: ["cla", "Seminarios y cursos libres, 2° cuatrimestre", "Cada uno tiene sus propias fechas dentro de este período."], soloCal: true }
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

/* Feriados que caen cerca de los turnos: sirven para calcular el cierre de inscripción a finales. */
const FERIADOS = ["2027-02-08", "2027-02-09", "2027-05-25", "2027-12-08"];

/* Finales por materia (pestaña "Finales"). Fuente: planilla oficial de exámenes 2027 de la FCS.
   carreras: "cp", "so", "ts" (puede ser más de una). anio: "ing", "1" a "5", u "opt" (optativas, idiomas y computación).
   fechas: el nombre del turno tiene que ser igual al de TURNOS. Cada una es ["AAAA-MM-DD", "hora", "aula"].
   En el ingreso, "(ingresantes hasta 2024)" o "(ingresantes desde 2025)" al final del nombre define en qué grupo aparece.
   Aula vacía = "Aula a confirmar". Para sumar un turno: , "Julio-agosto": ["2027-07-28", "15 h", ""]
   El cierre de inscripción (2 días hábiles antes) se calcula solo, teniendo en cuenta FERIADOS. */
const FINALES = [
  // Ingreso
  { materia: "Curso Introductorio (ingresantes hasta 2024)", codigo: "500", carreras: ["ts"], anio: "ing", fechas: { "Febrero": ["2027-02-15", "15 h", ""], "Marzo": ["2027-03-01", "15 h", ""], "Mayo": ["2027-05-24", "15 h", ""] } },
  { materia: "Introducción al Trabajo Social (ingresantes desde 2025)", codigo: "801", carreras: ["ts"], anio: "ing", fechas: { "Febrero": ["2027-02-15", "15 h", ""], "Marzo": ["2027-03-01", "15 h", ""], "Mayo": ["2027-05-24", "15 h", ""] } },
  { materia: "Introducción a los Estudios Universitarios (ingresantes hasta 2024)", codigo: "602", carreras: ["cp", "so"], anio: "ing", fechas: { "Febrero": ["2027-02-17", "18 h", ""], "Marzo": ["2027-03-03", "18 h", ""], "Mayo": ["2027-05-27", "18 h", ""] } },
  { materia: "Introducción a los Estudios Universitarios de las Ciencias Sociales (ingresantes desde 2025)", codigo: "800", carreras: ["cp", "so", "ts"], anio: "ing", fechas: { "Febrero": ["2027-02-17", "18 h", ""], "Marzo": ["2027-03-03", "18 h", ""], "Mayo": ["2027-05-27", "18 h", ""] } },
  { materia: "Introducción a la Ciencia Política (ingresantes hasta 2024)", codigo: "601", carreras: ["cp", "so"], anio: "ing", fechas: { "Febrero": ["2027-02-16", "15 h", ""], "Marzo": ["2027-03-02", "15 h", ""], "Mayo": ["2027-05-26", "15 h", ""] } },
  { materia: "Introducción a la Ciencia Política (ingresantes desde 2025)", codigo: "803", carreras: ["cp"], anio: "ing", fechas: { "Febrero": ["2027-02-16", "15 h", ""], "Marzo": ["2027-03-02", "15 h", ""], "Mayo": ["2027-05-26", "15 h", ""] } },
  { materia: "Introducción a la Sociología (ingresantes hasta 2024)", codigo: "600", carreras: ["cp", "so"], anio: "ing", fechas: { "Febrero": ["2027-02-16", "15 h", ""], "Marzo": ["2027-03-02", "15 h", ""], "Mayo": ["2027-05-26", "15 h", ""] } },
  { materia: "Introducción a la Sociología (ingresantes desde 2025)", codigo: "802", carreras: ["so"], anio: "ing", fechas: { "Febrero": ["2027-02-16", "15 h", ""], "Marzo": ["2027-03-02", "15 h", ""], "Mayo": ["2027-05-26", "15 h", ""] } },
  { materia: "Taller de Lecto-escritura Académica Inicial para Ciencias Sociales (ingresantes 2025)", codigo: "619", carreras: ["cp", "so"], anio: "ing", fechas: { "Febrero": ["2027-02-16", "16 h", ""], "Marzo": ["2027-03-11", "13 h", ""], "Mayo": ["2027-05-28", "13 h", ""] } },
  // 1° año
  { materia: "Concepciones Filosóficas", codigo: "515", carreras: ["ts"], anio: "1", fechas: { "Febrero": ["2027-02-24", "15 h", ""], "Marzo": ["2027-03-10", "15 h", ""], "Mayo": ["2027-05-27", "15 h", ""] } },
  { materia: "Configuración Social Contemporánea", codigo: "514", carreras: ["ts"], anio: "1", fechas: { "Febrero": ["2027-02-22", "15 h", ""], "Marzo": ["2027-03-11", "15 h", ""], "Mayo": ["2027-05-31", "15 h", ""] } },
  { materia: "Desarrollo Económico Social", codigo: "512", carreras: ["ts"], anio: "1", fechas: { "Febrero": ["2027-02-19", "15 h", ""], "Marzo": ["2027-03-05", "15 h", ""], "Mayo": ["2027-05-28", "15 h", ""] } },
  { materia: "Fundamentos y Constitución Histórica del Trabajo Social", catedra: "A", codigo: "511", carreras: ["ts"], anio: "1", fechas: { "Febrero": ["2027-02-16", "10 h", ""], "Marzo": ["2027-03-01", "10 h", ""], "Mayo": ["2027-05-24", "10 h", ""] } },
  { materia: "Fundamentos y Constitución Histórica del Trabajo Social", catedra: "B", codigo: "511", carreras: ["ts"], anio: "1", fechas: { "Febrero": ["2027-02-16", "15 h", ""], "Marzo": ["2027-03-01", "15 h", ""], "Mayo": ["2027-05-24", "15 h", ""] } },
  { materia: "Psicología y Trabajo Social", codigo: "516", carreras: ["ts"], anio: "1", fechas: { "Febrero": ["2027-02-15", "17 h", ""], "Marzo": ["2027-03-04", "15 h", ""], "Mayo": ["2027-05-27", "15 h", ""] } },
  { materia: "Teoría Sociológica y Modernidad", codigo: "513", carreras: ["ts"], anio: "1", fechas: { "Febrero": ["2027-02-18", "10 h", ""], "Marzo": ["2027-03-03", "10 h", ""], "Mayo": ["2027-05-26", "10 h", ""] } },
  { materia: "Introducción al Conocimiento en las Ciencias Sociales", codigo: "612", carreras: ["cp", "so"], anio: "1", fechas: { "Febrero": ["2027-02-17", "15 h", ""], "Marzo": ["2027-03-03", "15 h", ""], "Mayo": ["2027-05-26", "15 h", ""] } },
  { materia: "Economía Política I", codigo: "616", carreras: ["cp", "so"], anio: "1", fechas: { "Febrero": ["2027-02-19", "13 h", ""], "Marzo": ["2027-03-05", "13 h", ""], "Mayo": ["2027-05-24", "13 h", ""] } },
  { materia: "Fundamentos de la Ciencia Política", codigo: "610", carreras: ["cp", "so"], anio: "1", fechas: { "Febrero": ["2027-02-16", "13 h", ""], "Marzo": ["2027-03-02", "13 h", ""], "Mayo": ["2027-05-27", "13 h", ""] } },
  { materia: "Historia Social y Política I", codigo: "613", carreras: ["cp", "so"], anio: "1", fechas: { "Febrero": ["2027-02-18", "10 h", ""], "Marzo": ["2027-03-04", "10 h", ""], "Mayo": ["2027-05-28", "10 h", ""] } },
  { materia: "Sociología Sistemática", codigo: "611", carreras: ["cp", "so"], anio: "1", fechas: { "Febrero": ["2027-02-15", "15 h", ""], "Marzo": ["2027-03-01", "15 h", ""], "Mayo": ["2027-05-24", "15 h", ""] } },
  { materia: "Teoría Sociológica I", codigo: "615", carreras: ["cp", "so"], anio: "1", fechas: { "Febrero": ["2027-02-23", "15 h", ""], "Marzo": ["2027-03-09", "15 h", ""], "Mayo": ["2027-05-31", "15 h", ""] } },
  { materia: "Historia Social y Política II", codigo: "617", carreras: ["cp", "so"], anio: "1", fechas: { "Febrero": ["2027-02-24", "15 h", ""], "Marzo": ["2027-03-10", "15 h", ""], "Mayo": ["2027-05-27", "15 h", ""] } },
  { materia: "Teoría Política I", codigo: "614", carreras: ["cp", "so"], anio: "1", fechas: { "Febrero": ["2027-02-22", "15 h", ""], "Marzo": ["2027-03-08", "15 h", ""], "Mayo": ["2027-05-31", "15 h", ""] } },
  // 2° año
  { materia: "Teoría, Espacios y Estrategias de Intervención I", catedra: "A", codigo: "522", carreras: ["ts"], anio: "2", fechas: { "Febrero": ["2027-02-17", "15 h", ""], "Marzo": ["2027-03-03", "15 h", ""], "Mayo": ["2027-05-24", "15 h", ""] } },
  { materia: "Teoría, Espacios y Estrategias de Intervención I", catedra: "B", codigo: "522", carreras: ["ts"], anio: "2", fechas: { "Febrero": ["2027-02-17", "15 h", ""], "Marzo": ["2027-03-03", "15 h", ""], "Mayo": ["2027-05-24", "15 h", ""] } },
  { materia: "Teoría de la Intervención y Trabajo Social", codigo: "526", carreras: ["ts"], anio: "2", fechas: { "Febrero": ["2027-02-18", "15 h", ""], "Marzo": ["2027-03-04", "15 h", ""], "Mayo": ["2027-05-27", "15 h", ""] } },
  { materia: "El Derecho y la Constitución de las Instituciones", codigo: "528", carreras: ["ts"], anio: "2", fechas: { "Febrero": ["2027-02-16", "10 h", ""], "Marzo": ["2027-03-02", "10 h", ""], "Mayo": ["2027-05-24", "10 h", ""] } },
  { materia: "El Sujeto desde una Perspectiva Socioantropológica y Cultural", codigo: "523", carreras: ["ts"], anio: "2", fechas: { "Febrero": ["2027-02-15", "15 h", ""], "Marzo": ["2027-03-01", "15 h", ""], "Mayo": ["2027-05-31", "15 h", ""] } },
  { materia: "El Sujeto Psicosocial y el Desarrollo Humano", codigo: "525", carreras: ["ts"], anio: "2", fechas: { "Febrero": ["2027-02-22", "15 h", ""], "Marzo": ["2027-03-11", "15 h", ""], "Mayo": ["2027-05-28", "15 h", ""] } },
  { materia: "Metodología de la Investigación Social I", codigo: "521", carreras: ["ts"], anio: "2", fechas: { "Febrero": ["2027-02-19", "10 h", ""], "Marzo": ["2027-03-05", "10 h", ""], "Mayo": ["2027-05-28", "10 h", ""] } },
  { materia: "Sociología de las Organizaciones", codigo: "527", carreras: ["ts"], anio: "2", fechas: { "Febrero": ["2027-02-23", "17 h", ""], "Marzo": ["2027-03-09", "17 h", ""], "Mayo": ["2027-05-27", "17 h", ""] } },
  { materia: "Teoría Social Contemporánea", codigo: "524", carreras: ["ts"], anio: "2", fechas: { "Febrero": ["2027-02-24", "15 h", ""], "Marzo": ["2027-03-10", "15 h", ""], "Mayo": ["2027-05-26", "15 h", ""] } },
  { materia: "Economía Política II", codigo: "623", carreras: ["cp", "so"], anio: "2", fechas: { "Febrero": ["2027-02-24", "15 h", ""], "Marzo": ["2027-03-10", "15 h", ""], "Mayo": ["2027-05-27", "15 h", ""] } },
  { materia: "Teoría Política II", codigo: "620", carreras: ["cp", "so"], anio: "2", fechas: { "Febrero": ["2027-02-18", "15 h", ""], "Marzo": ["2027-03-04", "15 h", ""], "Mayo": ["2027-05-26", "15 h", ""] } },
  { materia: "Historia Social y Política III", codigo: "622", carreras: ["cp", "so"], anio: "2", fechas: { "Febrero": ["2027-02-15", "10 h", ""], "Marzo": ["2027-03-02", "10 h", ""], "Mayo": ["2027-05-24", "10 h", ""] } },
  { materia: "Teoría Política III", codigo: "625", carreras: ["cp", "so"], anio: "2", fechas: { "Febrero": ["2027-02-23", "15 h", ""], "Marzo": ["2027-03-11", "15 h", ""], "Mayo": ["2027-05-26", "15 h", ""] } },
  { materia: "Metodología de la Investigación Social I", codigo: "627", carreras: ["cp", "so"], anio: "2", fechas: { "Febrero": ["2027-02-19", "15 h", ""], "Marzo": ["2027-03-05", "15 h", ""], "Mayo": ["2027-05-28", "15 h", ""] } },
  { materia: "Teoría Sociológica II", codigo: "621", carreras: ["cp", "so"], anio: "2", fechas: { "Febrero": ["2027-02-17", "15 h", ""], "Marzo": ["2027-03-03", "15 h", ""], "Mayo": ["2027-05-28", "15 h", ""] } },
  { materia: "Teoría Sociológica III", codigo: "624", carreras: ["cp", "so"], anio: "2", fechas: { "Febrero": ["2027-02-22", "15 h", ""], "Marzo": ["2027-03-08", "15 h", ""], "Mayo": ["2027-05-31", "15 h", ""] } },
  { materia: "Antropología Sociocultural (optativa)", codigo: "662", carreras: ["cp", "so"], anio: "2", fechas: { "Febrero": ["2027-02-16", "18 h", ""], "Marzo": ["2027-03-11", "18 h", ""], "Mayo": ["2027-05-27", "18 h", ""] } },
  { materia: "Filosofía Social y Política (optativa)", codigo: "661", carreras: ["cp", "so"], anio: "2", fechas: { "Febrero": ["2027-02-19", "18 h", ""], "Marzo": ["2027-03-11", "18 h", ""], "Mayo": ["2027-05-28", "18 h", ""] } },
  { materia: "Procesos Políticos Internacionales (optativa)", codigo: "660", carreras: ["cp", "so"], anio: "2", fechas: { "Febrero": ["2027-02-17", "11 h", ""], "Marzo": ["2027-03-10", "11 h", ""], "Mayo": ["2027-05-31", "11 h", ""] } },
  // 3° año
  { materia: "Metodología de la Investigación Social II", codigo: "531", carreras: ["ts"], anio: "3", fechas: { "Febrero": ["2027-02-24", "15 h", ""], "Marzo": ["2027-03-10", "15 h", ""], "Mayo": ["2027-05-26", "15 h", ""] } },
  { materia: "Teoría, Espacios y Estrategias de Intervención II", codigo: "532", carreras: ["ts"], anio: "3", fechas: { "Febrero": ["2027-02-22", "15 h", ""], "Marzo": ["2027-03-08", "15 h", ""], "Mayo": ["2027-05-24", "15 h", ""] } },
  { materia: "Educación y Trabajo Social", codigo: "537", carreras: ["ts"], anio: "3", fechas: { "Febrero": ["2027-02-24", "15 h", ""], "Marzo": ["2027-03-11", "15 h", ""], "Mayo": ["2027-05-24", "15 h", ""] } },
  { materia: "Planificación Social Estratégica", catedra: "A", codigo: "533", carreras: ["ts"], anio: "3", fechas: { "Febrero": ["2027-02-15", "15 h", ""], "Marzo": ["2027-03-01", "15 h", ""], "Mayo": ["2027-05-31", "15 h", ""] } },
  { materia: "Planificación Social Estratégica", catedra: "B", codigo: "533", carreras: ["ts"], anio: "3", fechas: { "Febrero": ["2027-02-15", "15 h", ""], "Marzo": ["2027-03-01", "15 h", ""], "Mayo": ["2027-05-31", "15 h", ""] } },
  { materia: "Psicología Social y Vida Cotidiana", codigo: "534", carreras: ["ts"], anio: "3", fechas: { "Febrero": ["2027-02-19", "15 h", ""], "Marzo": ["2027-03-05", "15 h", ""], "Mayo": ["2027-05-28", "15 h", ""] } },
  { materia: "Teoría Política, Democracia y Estado Argentino", codigo: "535", carreras: ["ts"], anio: "3", fechas: { "Febrero": ["2027-02-17", "15 h", ""], "Marzo": ["2027-03-03", "15 h", ""], "Mayo": ["2027-05-27", "15 h", ""] } },
  { materia: "Comunicación y Trabajo Social", codigo: "536", carreras: ["ts"], anio: "3", fechas: { "Febrero": ["2027-02-19", "15 h", ""], "Marzo": ["2027-03-05", "15 h", ""], "Mayo": ["2027-05-28", "15 h", ""] } },
  { materia: "Estadística I", codigo: "632", carreras: ["cp", "so"], anio: "3", fechas: { "Febrero": ["2027-02-15", "18 h", ""], "Marzo": ["2027-03-01", "18 h", ""], "Mayo": ["2027-05-24", "18 h", ""] } },
  { materia: "Estadística II", codigo: "635", carreras: ["cp", "so"], anio: "3", fechas: { "Febrero": ["2027-02-22", "18 h", ""], "Marzo": ["2027-03-08", "18 h", ""], "Mayo": ["2027-05-31", "18 h", ""] } },
  { materia: "Metodología de la Investigación Social II (Cualitativa)", codigo: "631", carreras: ["cp", "so"], anio: "3", fechas: { "Febrero": ["2027-02-24", "11 h", ""], "Marzo": ["2027-03-10", "11 h", ""], "Mayo": ["2027-05-26", "11 h", ""] } },
  { materia: "Teoría de la Democracia y de la Ciudadanía", codigo: "634", carreras: ["cp"], anio: "3", fechas: { "Febrero": ["2027-02-17", "15 h", ""], "Marzo": ["2027-03-03", "15 h", ""], "Mayo": ["2027-05-26", "15 h", ""] } },
  { materia: "Taller de Técnicas Cuantitativas", codigo: "637", carreras: ["cp", "so"], anio: "3", fechas: { "Febrero": ["2027-02-15", "18 h", ""], "Marzo": ["2027-03-04", "18 h", ""], "Mayo": ["2027-05-27", "18 h", ""] } },
  { materia: "Teoría del Estado y sus Transformaciones Históricas", codigo: "630", carreras: ["cp"], anio: "3", fechas: { "Febrero": ["2027-02-19", "15 h", ""], "Marzo": ["2027-03-05", "15 h", ""], "Mayo": ["2027-05-28", "15 h", ""] } },
  { materia: "Derecho Constitucional", codigo: "633", carreras: ["cp"], anio: "3", fechas: { "Febrero": ["2027-02-23", "10 h", ""], "Marzo": ["2027-03-11", "10 h", ""], "Mayo": ["2027-05-27", "10 h", ""] } },
  { materia: "Instituciones de Gobierno y Administración Pública", codigo: "636", carreras: ["cp"], anio: "3", fechas: { "Febrero": ["2027-02-16", "18 h", ""], "Marzo": ["2027-03-02", "18 h", ""], "Mayo": ["2027-05-28", "18 h", ""] } },
  { materia: "Problemática de la Sociología Latinoamericana y Argentina", codigo: "730", carreras: ["so"], anio: "3", fechas: { "Febrero": ["2027-02-16", "15 h", ""], "Marzo": ["2027-03-02", "15 h", ""], "Mayo": ["2027-05-31", "15 h", ""] } },
  { materia: "Demografía", codigo: "735", carreras: ["so"], anio: "3", fechas: { "Febrero": ["2027-02-17", "15 h", ""], "Marzo": ["2027-03-03", "15 h", ""], "Mayo": ["2027-05-26", "15 h", ""] } },
  { materia: "Sociología de las Organizaciones", codigo: "731", carreras: ["so"], anio: "3", fechas: { "Febrero": ["2027-02-19", "15 h", ""], "Marzo": ["2027-03-05", "15 h", ""], "Mayo": ["2027-05-28", "15 h", ""] } },
  { materia: "Teoría y Análisis de las Desigualdades Sociales", codigo: "734", carreras: ["so"], anio: "3", fechas: { "Febrero": ["2027-02-23", "15 h", ""], "Marzo": ["2027-03-09", "15 h", ""], "Mayo": ["2027-05-27", "15 h", ""] } },
  // 4° año
  { materia: "Teoría, Espacios y Estrategias de Intervención III", catedra: "A", codigo: "541", carreras: ["ts"], anio: "4", fechas: { "Febrero": ["2027-02-15", "15 h", ""], "Marzo": ["2027-03-01", "15 h", ""], "Mayo": ["2027-05-24", "15 h", ""] } },
  { materia: "Teoría, Espacios y Estrategias de Intervención III", catedra: "B", codigo: "541", carreras: ["ts"], anio: "4", fechas: { "Febrero": ["2027-02-15", "15 h", ""], "Marzo": ["2027-03-01", "15 h", ""], "Mayo": ["2027-05-24", "15 h", ""] } },
  { materia: "Teoría, Espacios y Estrategias de Intervención IV", codigo: "542", carreras: ["ts"], anio: "4", fechas: { "Febrero": ["2027-02-18", "15 h", ""], "Marzo": ["2027-03-04", "15 h", ""], "Mayo": ["2027-05-27", "15 h", ""] } },
  { materia: "Políticas Sociales del Estado", codigo: "543", carreras: ["ts"], anio: "4", fechas: { "Febrero": ["2027-02-22", "15 h", ""], "Marzo": ["2027-03-08", "15 h", ""], "Mayo": ["2027-05-26", "15 h", ""] } },
  { materia: "Gestión Social en Ámbitos Públicos", codigo: "544", carreras: ["ts"], anio: "4", fechas: { "Febrero": ["2027-02-23", "16 h", ""], "Marzo": ["2027-03-11", "16 h", ""], "Mayo": ["2027-05-28", "16 h", ""] } },
  { materia: "Seminario de Diseño de Estrategias de Intervención", codigo: "547", carreras: ["ts"], anio: "4", fechas: { "Febrero": ["2027-02-16", "18 h", ""], "Marzo": ["2027-03-02", "18 h", ""], "Mayo": ["2027-05-24", "18 h", ""] } },
  { materia: "Salud y Políticas Públicas", codigo: "548", carreras: ["ts"], anio: "4", fechas: { "Febrero": ["2027-02-19", "18 h", ""], "Marzo": ["2027-03-10", "18 h", ""], "Mayo": ["2027-05-28", "18 h", ""] } },
  { materia: "Educación y Políticas Públicas", codigo: "549", carreras: ["ts"], anio: "4", fechas: { "Febrero": ["2027-02-24", "18 h", ""], "Marzo": ["2027-03-03", "18 h", ""], "Mayo": ["2027-05-26", "18 h", ""] } },
  { materia: "Seminario de Derechos Específicos", catedra: "A", codigo: "546", carreras: ["ts"], anio: "4", fechas: { "Febrero": ["2027-02-23", "18 h", ""], "Marzo": ["2027-03-09", "18 h", ""], "Mayo": ["2027-05-31", "18 h", ""] } },
  { materia: "Seminario de Derechos Específicos", catedra: "B", codigo: "546", carreras: ["ts"], anio: "4", fechas: { "Febrero": ["2027-02-23", "15 h", ""], "Marzo": ["2027-03-09", "15 h", ""], "Mayo": ["2027-05-31", "15 h", ""] } },
  { materia: "Derechos Humanos", codigo: "642", carreras: ["cp"], anio: "4", fechas: { "Febrero": ["2027-02-19", "15 h", ""], "Marzo": ["2027-03-05", "15 h", ""], "Mayo": ["2027-05-28", "15 h", ""] } },
  { materia: "Partidos Políticos", codigo: "640", carreras: ["cp"], anio: "4", fechas: { "Febrero": ["2027-02-24", "15 h", ""], "Marzo": ["2027-03-10", "15 h", ""], "Mayo": ["2027-05-26", "15 h", ""] } },
  { materia: "Procesos Políticos Latinoamericanos", codigo: "641", carreras: ["cp"], anio: "4", fechas: { "Febrero": ["2027-02-17", "10 h", ""], "Marzo": ["2027-03-03", "10 h", ""], "Mayo": ["2027-05-24", "10 h", ""] } },
  { materia: "Seminario: Análisis Político", codigo: "644", carreras: ["cp"], anio: "4", fechas: { "Febrero": ["2027-02-18", "18 h", ""], "Marzo": ["2027-03-11", "18 h", ""], "Mayo": ["2027-05-27", "18 h", ""] } },
  { materia: "Seminario: Estudios sobre Regionalización e Integración", codigo: "646", carreras: ["cp"], anio: "4", fechas: { "Febrero": ["2027-02-23", "18 h", ""], "Marzo": ["2027-03-02", "18 h", ""], "Mayo": ["2027-05-27", "18 h", ""] } },
  { materia: "Seminario: Opinión Pública y Comunicación Política", codigo: "645", carreras: ["cp"], anio: "4", fechas: { "Febrero": ["2027-02-16", "10 h", ""], "Marzo": ["2027-03-09", "10 h", ""], "Mayo": ["2027-05-27", "10 h", ""] } },
  { materia: "Seminario: Sistemas Políticos Comparados", codigo: "647", carreras: ["cp"], anio: "4", fechas: { "Febrero": ["2027-02-22", "15 h", ""], "Marzo": ["2027-03-01", "15 h", ""], "Mayo": ["2027-05-24", "15 h", ""] } },
  { materia: "Análisis de la Sociedad Argentina Contemporánea", codigo: "742", carreras: ["so"], anio: "4", fechas: { "Febrero": ["2027-02-19", "15 h", ""], "Marzo": ["2027-03-05", "15 h", ""], "Mayo": ["2027-05-26", "15 h", ""] } },
  { materia: "Seminario: Formación Práctica I", codigo: "747", carreras: ["so"], anio: "4", fechas: { "Febrero": ["2027-02-18", "18 h", ""], "Marzo": ["2027-03-04", "18 h", ""], "Mayo": ["2027-05-27", "18 h", ""] } },
  { materia: "Seminario: Desarrollo Social y Económico", codigo: "746", carreras: ["so"], anio: "4", fechas: { "Febrero": ["2027-02-23", "18 h", ""], "Marzo": ["2027-03-09", "18 h", ""], "Mayo": ["2027-05-31", "18 h", ""] } },
  { materia: "Sociología Especial: Sociología de la Educación", codigo: "765", carreras: ["so"], anio: "4", fechas: { "Febrero": ["2027-02-24", "10 h", ""], "Marzo": ["2027-03-10", "10 h", ""], "Mayo": ["2027-05-26", "10 h", ""] } },
  { materia: "Sociología Especial: Sociología Económica y del Trabajo", codigo: "767", carreras: ["so"], anio: "4", fechas: { "Febrero": ["2027-02-23", "18 h", ""], "Marzo": ["2027-03-09", "18 h", ""], "Mayo": ["2027-05-26", "18 h", ""] } },
  { materia: "Sociología Especial: Sociología de la Cultura", codigo: "768", carreras: ["so"], anio: "4", fechas: { "Febrero": ["2027-02-24", "18 h", ""], "Marzo": ["2027-03-10", "18 h", ""], "Mayo": ["2027-05-26", "18 h", ""] } },
  { materia: "Sociología Especial: Sociología Jurídica", codigo: "20-00764", carreras: ["so"], anio: "4", fechas: { "Febrero": ["2027-02-22", "18 h", ""], "Marzo": ["2027-03-11", "18 h", ""], "Mayo": ["2027-05-26", "18 h", ""] } },
  { materia: "Teoría y Procesos de Cambio Social", codigo: "740", carreras: ["so"], anio: "4", fechas: { "Febrero": ["2027-02-19", "18 h", ""], "Marzo": ["2027-03-05", "18 h", ""], "Mayo": ["2027-05-28", "18 h", ""] } },
  { materia: "Taller de Técnicas Cualitativas", codigo: "643", carreras: ["cp", "so"], anio: "4", fechas: { "Febrero": ["2027-02-24", "15 h", ""], "Marzo": ["2027-03-08", "15 h", ""], "Mayo": ["2027-05-24", "15 h", ""] } },
  // 5° año
  { materia: "Epistemología de las Ciencias Sociales y el Trabajo Social", codigo: "545", carreras: ["ts"], anio: "5", fechas: { "Febrero": ["2027-02-19", "17 h", ""], "Marzo": ["2027-03-05", "17 h", ""], "Mayo": ["2027-05-28", "17 h", ""] } },
  { materia: "Seminario de Ética y Trabajo Social", codigo: "564", carreras: ["ts"], anio: "5", fechas: { "Febrero": ["2027-02-23", "18 h", ""], "Marzo": ["2027-03-08", "15 h", ""], "Mayo": ["2027-05-31", "18 h", ""] } },
  { materia: "Seminario de Sistematización y Redacción de Tesina", codigo: "565", carreras: ["ts"], anio: "5", fechas: { "Febrero": ["2027-02-24", "15 h", ""], "Marzo": ["2027-03-11", "15 h", ""], "Mayo": ["2027-05-27", "15 h", ""] } },
  { materia: "Seminario: Política Comparada", codigo: "652", carreras: ["cp"], anio: "5", fechas: { "Febrero": ["2027-02-19", "18 h", ""], "Marzo": ["2027-03-05", "18 h", ""], "Mayo": ["2027-05-28", "18 h", ""] } },
  { materia: "Seminario: Políticas Sociales", codigo: "745", carreras: ["so"], anio: "5", fechas: { "Febrero": ["2027-02-18", "18 h", ""], "Marzo": ["2027-03-04", "18 h", ""], "Mayo": ["2027-05-31", "18 h", ""] } },
  { materia: "Seminario: Políticas Sociales", codigo: "650", carreras: ["cp"], anio: "5", fechas: { "Febrero": ["2027-02-18", "18 h", ""], "Marzo": ["2027-03-04", "18 h", ""], "Mayo": ["2027-05-31", "18 h", ""] } },
  { materia: "Seminario de Lecturas Orientadas", codigo: "654", carreras: ["cp"], anio: "5", fechas: { "Febrero": ["2027-02-24", "18 h", ""], "Marzo": ["2027-03-08", "18 h", ""], "Mayo": ["2027-05-26", "18 h", ""] } },
  { materia: "Seminario: Teoría y Análisis de las Políticas Públicas", codigo: "651", carreras: ["cp"], anio: "5", fechas: { "Febrero": ["2027-02-23", "18 h", ""], "Marzo": ["2027-03-09", "18 h", ""], "Mayo": ["2027-05-24", "18 h", ""] } },
  { materia: "Taller: Formulación y Evaluación de Proyectos", codigo: "653", carreras: ["cp"], anio: "5", fechas: { "Febrero": ["2027-02-16", "18 h", ""], "Marzo": ["2027-03-03", "18 h", ""], "Mayo": ["2027-05-26", "18 h", ""] } },
  { materia: "Seminario: Planificación y Diseño de Proyectos Sociales", codigo: "750", carreras: ["so"], anio: "5", fechas: { "Febrero": ["2027-02-17", "18 h", ""], "Marzo": ["2027-03-03", "18 h", ""], "Mayo": ["2027-05-26", "18 h", ""] } },
  { materia: "Taller de Trabajo Final", codigo: "655", carreras: ["cp"], anio: "5", fechas: { "Febrero": ["2027-02-22", "18 h", ""], "Marzo": ["2027-03-11", "18 h", ""], "Mayo": ["2027-05-27", "18 h", ""] } },
  { materia: "Taller de Trabajo Final de Licenciatura o de Práctica Supervisada", codigo: "755", carreras: ["so"], anio: "5", fechas: { "Febrero": ["2027-02-22", "18 h", ""], "Marzo": ["2027-03-11", "18 h", ""], "Mayo": ["2027-05-27", "18 h", ""] } },
  { materia: "Seminario de Lecturas Orientadas", codigo: "754", carreras: ["so"], anio: "5", fechas: { "Febrero": ["2027-02-15", "18 h", ""], "Marzo": ["2027-03-08", "18 h", ""], "Mayo": ["2027-05-24", "18 h", ""] } },
  { materia: "Seminario: Formación Práctica II", codigo: "752", carreras: ["so"], anio: "5", fechas: { "Febrero": ["2027-02-23", "14 h", ""], "Marzo": ["2027-03-09", "14 h", ""], "Mayo": ["2027-05-31", "14 h", ""] } },
  { materia: "Seminario: Realidad Local y Regional", codigo: "751", carreras: ["so"], anio: "5", fechas: { "Febrero": ["2027-02-19", "14 h", ""], "Marzo": ["2027-03-05", "14 h", ""], "Mayo": ["2027-05-28", "14 h", ""] } },
  { materia: "Taller de Investigación", codigo: "753", carreras: ["so"], anio: "5", fechas: { "Febrero": ["2027-02-16", "18 h", ""], "Marzo": ["2027-03-02", "18 h", ""], "Mayo": ["2027-05-24", "15 h", ""] } },
  // Optativas, idiomas y computación
  { materia: "Computación", codigo: "562", carreras: ["ts"], anio: "opt", fechas: { "Febrero": ["2027-02-17", "11 h", ""], "Marzo": ["2027-03-03", "11 h", ""], "Mayo": ["2027-05-26", "11 h", ""] } },
  { materia: "Problemas Sociales: Ciencias Sociales y métodos computacionales en tiempos de IA", codigo: "20-01098", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-24", "15 h", ""], "Marzo": ["2027-03-09", "15 h", ""], "Mayo": ["2027-05-26", "15 h", ""] } },
  { materia: "Problemas Sociales: ¿Para qué sirve la escuela secundaria? Problemas, dilemas y desafíos", codigo: "20-01092", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-24", "18 h", ""], "Marzo": ["2027-03-05", "18 h", ""], "Mayo": ["2027-05-28", "18 h", ""] } },
  { materia: "Problemas Sociales: Estudios feministas sobre las masculinidades: claves para leer la época", codigo: "20-01093", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-24", "15 h", ""], "Marzo": ["2027-03-08", "15 h", ""], "Mayo": ["2027-05-31", "15 h", ""] } },
  { materia: "Problemas Sociales: Economía Social", codigo: "20-01099", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-24", "18 h", ""], "Marzo": ["2027-03-10", "18 h", ""], "Mayo": ["2027-05-28", "18 h", ""] } },
  { materia: "Problemas Sociales: ¿“La pelota no se mancha”? Deporte y dictadura: investigaciones sociales para el diálogo de saberes", codigo: "20-01094", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-24", "18 h", ""], "Marzo": ["2027-03-11", "18 h", ""], "Mayo": ["2027-05-27", "18 h", ""] } },
  { materia: "Activismos, Intervención e Investigación Social en Discapacidad", codigo: "20-01903", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-23", "18 h", ""], "Marzo": ["2027-03-02", "18 h", ""], "Mayo": ["2027-05-24", "18 h", ""] } },
  { materia: "Gestión Territorial y Hábitat", codigo: "964", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-15", "18 h", ""], "Marzo": ["2027-03-01", "18 h", ""], "Mayo": ["2027-05-31", "18 h", ""] } },
  { materia: "Los Derechos Sexuales y (No) Reproductivos desde un Abordaje Integral", codigo: "19217", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-18", "18 h", ""], "Marzo": ["2027-03-04", "18 h", ""] } },
  { materia: "Abordajes Integrales de Consumos Problemáticos de Sustancias", codigo: "1904", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-18", "18 h", ""], "Marzo": ["2027-03-11", "18 h", ""], "Mayo": ["2027-05-27", "18 h", ""] } },
  { materia: "Políticas para una Movilidad Inclusiva", codigo: "1046", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-23", "18 h", ""], "Marzo": ["2027-03-02", "18 h", ""], "Mayo": ["2027-05-26", "18 h", ""] } },
  { materia: "Desafíos Epistemológicos Actuales de las Ciencias Sociales Latinoamericanas", codigo: "1050", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-22", "18 h", ""], "Marzo": ["2027-03-01", "18 h", ""] } },
  { materia: "La Intervención Social con Niñes y Jóvenes desde el Protagonismo", codigo: "1055", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-18", "18 h", ""], "Marzo": ["2027-03-11", "18 h", ""], "Mayo": ["2027-05-27", "18 h", ""] } },
  { materia: "Abordajes Socio-antropológicos con Jóvenes: Teorías, Metodologías y Prácticas", codigo: "1916", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-18", "15 h", ""], "Marzo": ["2027-03-04", "15 h", ""] } },
  { materia: "Historia, Cultura y Política en el Pensamiento Nacional", codigo: "19213", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-18", "18 h", ""], "Marzo": ["2027-03-04", "18 h", ""] } },
  { materia: "Sexismo en los Medios de Difusión", codigo: "1056", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-16", "18 h", ""], "Marzo": ["2027-03-02", "18 h", ""] } },
  { materia: "Tecnología, Política y Cultura", codigo: "1910", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-18", "18 h", ""], "Marzo": ["2027-03-11", "18 h", ""], "Mayo": ["2027-05-27", "18 h", ""] } },
  { materia: "Las Ciencias Sociales y el Análisis Computacional de Datos y Procesos (vocacional)", codigo: "01073V", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-19", "18 h", ""], "Marzo": ["2027-03-05", "18 h", ""], "Mayo": ["2027-05-28", "18 h", ""] } },
  { materia: "Conflictos socioterritoriales y ambientales: propuestas teórico-metodológicas para la extensión/investigación social", codigo: "20-01080", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-19", "18 h", ""], "Marzo": ["2027-03-05", "18 h", ""], "Mayo": ["2027-05-28", "18 h", ""] } },
  { materia: "Criminología y Trabajo Social", codigo: "20-01097", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-18", "18 h", ""], "Marzo": ["2027-03-04", "18 h", ""], "Mayo": ["2027-05-27", "18 h", ""] } },
  { materia: "Diversidad/disidencia sexo-genérica: identidades políticas y derechos", codigo: "20-01081", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-22", "18 h", ""], "Marzo": ["2027-03-08", "15 h", ""], "Mayo": ["2027-05-24", "15 h", ""] } },
  { materia: "Computación y Sociedad", codigo: "20-01082", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-22", "15 h", ""], "Marzo": ["2027-03-08", "15 h", ""], "Mayo": ["2027-05-31", "15 h", ""] } },
  { materia: "La sustentabilidad en disputa: capitalismo, Estado y conflictos socioambientales", codigo: "20-01083", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-22", "18 h", ""], "Marzo": ["2027-03-08", "18 h", ""], "Mayo": ["2027-05-24", "18 h", ""] } },
  { materia: "Derechos sexuales y (no) reproductivos: abordaje integral en salud", codigo: "20-01087", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-18", "18 h", ""], "Marzo": ["2027-03-04", "18 h", ""], "Mayo": ["2027-05-27", "18 h", ""] } },
  { materia: "La interseccionalidad como perspectiva teórico-metodológica: aportes y desafíos para las ciencias sociales", codigo: "20-01088", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-18", "18 h", ""], "Marzo": ["2027-03-04", "18 h", ""], "Mayo": ["2027-05-27", "18 h", ""] } },
  { materia: "Prácticas teóricas feministas: disputas en torno a las políticas sexuales", codigo: "20-01089", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-18", "18 h", ""], "Marzo": ["2027-03-04", "18 h", ""], "Mayo": ["2027-05-27", "18 h", ""] } },
  { materia: "Territorio y Sistemas Complejos", codigo: "20-01045", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-17", "18 h", ""], "Marzo": ["2027-03-10", "18 h", ""], "Mayo": ["2027-05-26", "18 h", ""] } },
  { materia: "Pensar y Hacer Extensión en Ciencias Sociales", codigo: "20-1072", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-17", "18 h", ""], "Marzo": ["2027-03-04", "18 h", ""], "Mayo": ["2027-05-27", "18 h", ""] } },
  { materia: "Francés", codigo: "566", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-15", "10 h", ""], "Marzo": ["2027-03-01", "10 h", ""], "Mayo": ["2027-05-24", "10 h", ""] } },
  { materia: "Inglés", codigo: "566", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-15", "10 h", ""], "Marzo": ["2027-03-01", "10 h", ""], "Mayo": ["2027-05-24", "10 h", ""] } },
  { materia: "Portugués", codigo: "566", carreras: ["cp", "so", "ts"], anio: "opt", fechas: { "Febrero": ["2027-02-15", "10 h", ""], "Marzo": ["2027-03-01", "10 h", ""], "Mayo": ["2027-05-24", "10 h", ""] } }
];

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
    clases: [["Lunes", "Presencial", "9 a 11 h"], ["Viernes", "Virtual", "9 a 13 h"]], docentes: "Susana Andrada y Zenaida Garay Reina", aula: "Aula 5", inicia: "2027-02-05" },
  { periodo: "ingreso", carrera: "todas", materia: "Introducción a los Estudios Universitarios de las Ciencias Sociales", sigla: "IEUCS", tipo: "Teórico", turno: "Tarde",
    clases: [["Lunes", "Presencial", "16 a 18 h"], ["Viernes", "Virtual", "16 a 20 h"]], docentes: "Rossana Crosetto y Luis Arévalo", aula: "Aula 5", inicia: "2027-02-05" },
  { periodo: "ingreso", carrera: "todas", materia: "Introducción a los Estudios Universitarios de las Ciencias Sociales", sigla: "IEUCS", tipo: "Práctico", turno: "Mañana",
    clases: [["Lunes", "Presencial", "11 a 13 h"], ["Viernes", "Virtual", "9 a 13 h"]],
    comisiones: [["A", "Mariano Schejter", "Aula 7"], ["B", "Guido Montali", "Aula 8"], ["C", "Mauricio Fernández Gioino", "Aula 6"], ["D", "Daniela Coseani", "Aula 1"]], inicia: "2027-02-05" },
  { periodo: "ingreso", carrera: "todas", materia: "Introducción a los Estudios Universitarios de las Ciencias Sociales", sigla: "IEUCS", tipo: "Práctico", turno: "Tarde",
    clases: [["Lunes", "Presencial", "18 a 20 h"], ["Viernes", "Virtual", "16 a 20 h"]],
    comisiones: [["E", "Ernesto Roland", "Aula 1"], ["F", "Luana Massei del Papa", "Aula 6"], ["G", "Javier Sueldo", "Aula 8"], ["H", "Ana Lázzaro", "Aula 7"]], inicia: "2027-02-05" },

  // Ciencia Política
  { periodo: "ingreso", carrera: "cp", materia: "Introducción a la Ciencia Política", sigla: "ICP", tipo: "Teórico", turno: "Único",
    clases: [["Martes", "Presencial", "16 a 18 h"], ["Jueves", "Aula virtual y consultas", ""]], docentes: "Zenaida Garay", aula: "Aula 5", inicia: "2027-02-02" },
  { periodo: "ingreso", carrera: "cp", materia: "Introducción a la Ciencia Política", sigla: "ICP", tipo: "Práctico", turno: "Único",
    clases: [["Martes", "Presencial", "18 a 20 h"], ["Jueves", "Aula virtual y consultas", ""]],
    comisiones: [["A", "Inés Ksiazenicki", "Aula 8"], ["B", "Mauricio Fernández Gioino", "Aula 7"], ["C", "Ernesto Roland", "Aula 1"], ["D", "María Celeste Ghiano", "Aula 6"]], inicia: "2027-02-02" },

  // Sociología
  { periodo: "ingreso", carrera: "so", materia: "Introducción a la Sociología", sigla: "IS", tipo: "Teórico", turno: "Único",
    clases: [["Miércoles", "Presencial", "16 a 18 h"]], docentes: "Luis Arévalo y Martín Zanotti", aula: "Aula 5", inicia: "2027-02-03" },
  { periodo: "ingreso", carrera: "so", materia: "Introducción a la Sociología", sigla: "IS", tipo: "Práctico", turno: "Único",
    clases: [["Miércoles", "Presencial", "18 a 20 h"], ["Viernes", "Virtual", "14 a 16 h"]],
    comisiones: [["A", "Guido Montali", "Aula 7"], ["B", "Ana Inés Lazzaro", "Aula 8"], ["C", "Mariano Schejter", "Aula 6"]], inicia: "2027-02-03" },

  // Trabajo Social
  { periodo: "ingreso", carrera: "ts", materia: "Introducción al Trabajo Social", sigla: "ITS", tipo: "Teórico", turno: "Único",
    clases: [["Martes", "Virtual", "16 a 18 h"], ["Jueves", "Presencial", "16 a 18 h"]], docentes: "Rossana Crosetto", aula: "Aula 5", inicia: "2027-02-02" },
  { periodo: "ingreso", carrera: "ts", materia: "Introducción al Trabajo Social", sigla: "ITS", tipo: "Práctico", turno: "Único",
    clases: [["Martes", "Virtual", "18 a 20 h"], ["Jueves", "Presencial", "18 a 20 h"]],
    comisiones: [["A", "Susana Andrada", "Aula 6"], ["B", "Natalia González", "Aula 3"], ["C", "Javier Sueldo", "Aula 4"], ["D", "Silvia Drovetta", "Aula 8"], ["E", "Eliana López", "Aula 7"]], inicia: "2027-02-02" }
];

/* Primeros días del ingreso, después del acto de apertura (fuente: cronograma del ingreso 2027 de la FCS).
   carrera: "todas", "cp", "so" o "ts". Salen en el recuadro naranja de "Mi semana". */
const PRIMEROS_DIAS = [
  { d: "2027-02-02", carrera: "cp", t: "Introducción a la Ciencia Política, en la facultad. Teórico de 16 a 18 h y práctico de 18 a 20 h." },
  { d: "2027-02-02", carrera: "ts", t: "Introducción al Trabajo Social, virtual. De 16 a 20 h." },
  { d: "2027-02-03", carrera: "so", t: "Introducción a la Sociología, en la facultad. Teórico de 16 a 18 h y práctico de 18 a 20 h." },
  { d: "2027-02-04", carrera: "ts", t: "Introducción al Trabajo Social, en la facultad. Teórico de 16 a 18 h y práctico de 18 a 20 h." },
  { d: "2027-02-04", carrera: "cp", t: "Introducción a la Ciencia Política, en el aula virtual. Sin horario fijo." },
  { d: "2027-02-05", carrera: "so", t: "Introducción a la Sociología, virtual. De 14 a 16 h." },
  { d: "2027-02-05", carrera: "todas", t: "Introducción a los Estudios Universitarios, virtual. De 9 a 13 h (turno mañana) o de 16 a 20 h (turno tarde)." },
  { d: "2027-02-08", h: "2027-02-09", carrera: "todas", t: "Feriado de Carnaval, no hay clase." },
  { d: "2027-02-15", carrera: "todas", t: "Introducción a los Estudios Universitarios: primera clase en tu aula de la facultad." }
];

/* Empresas de colectivo y su color (los mismos que usa Tu Bondi). */
const EMPRESAS = {
  "CONIFERAL": "#ff9500",
  "TAMSE": "#0099CB",
  "SiBus": "#fe27ff",
  "SolBus": "#D93062"
};

/* Qué empresa tiene cada línea (según Tu Bondi). Si se agrega una línea a PARADAS, sumala acá. */
const LINEAS = {
  "13": "CONIFERAL", "16": "CONIFERAL", "18": "CONIFERAL", "19": "CONIFERAL", "21": "CONIFERAL",
  "41": "CONIFERAL", "43": "CONIFERAL", "45": "CONIFERAL", "66": "CONIFERAL", "67": "CONIFERAL",
  "20": "TAMSE", "22": "TAMSE", "24": "TAMSE", "26": "TAMSE", "29": "TAMSE", "600": "TAMSE", "601": "TAMSE",
  "32": "SiBus", "52": "SiBus", "81": "SiBus", "83": "SiBus",
  "71": "SolBus", "73": "SolBus", "76": "SolBus"
};

/* Paradas de colectivo (las del mapa se dibujan en index.html; acá está la lista de abajo).
   600 y 601 son circulares: 600 horario, 601 antihorario. */
const PARADAS = [
  { n: "1", donde: "Frente a Ciencias de la Comunicación", sentido: "Llegás desde el centro",
    lineas: ["16","20","21","22","26","41","45","52","66","71","73","76","81"] },
  { n: "2", donde: "Delante del Campus Virtual, frente al Parque Las Tejas", sentido: "Volvés al centro",
    lineas: ["20","22","26","32","41","43","45","71","73","76","81","600","601"] },
  { n: "3", donde: "Bv. Enrique Barros, delante de Ciencias Económicas", sentido: "Llegás desde el centro",
    lineas: ["13","18","19","24","29","67","83","600","601"] },
  { n: "4", donde: "Bv. Enrique Barros, delante de Dirección de Deportes", sentido: "Volvés al centro",
    lineas: ["13","18","19","24","29","67","83"] }
];

/* Lugares del mapa con su link a Google Maps.
   Si algún link no cae en el lugar justo, reemplazá "q" por el link copiado desde Google Maps
   (Compartir > Copiar vínculo) en el campo "link". */
const LUGARES = [
  { n: "Facultad de Ciencias Sociales", q: "Facultad de Ciencias Sociales UNC, Av. Enrique Barros, Ciudad Universitaria, Córdoba" },
  { n: "Casa del Estudiante", q: "Casa del Estudiante UNC, Ciudad Universitaria, Córdoba" },
  { n: "Monumento a la Reforma", q: "Monumento a la Reforma Universitaria, Ciudad Universitaria, Córdoba" },
  { n: "Pabellón de los Reformistas", q: "Pabellón de los Reformistas, Ciudad Universitaria, Córdoba" },
  { n: "Baterías A", q: "Baterías A, Ciudad Universitaria, Córdoba" },
  { n: "Baterías B", q: "Baterías B, Ciudad Universitaria, Córdoba" },
  { n: "Baterías C", q: "Baterías C, Ciudad Universitaria, Córdoba" },
  { n: "Baterías D", q: "Baterías D, Ciudad Universitaria, Córdoba" },
  { n: "Pabellón Argentina", q: "Pabellón Argentina, Ciudad Universitaria, Córdoba" },
  { n: "Comedor universitario", q: "Comedor Universitario UNC, Ciudad Universitaria, Córdoba" },
  { n: "Sec. de Bienestar Universitario y Modernización (BiMo)", q: "Secretaría de Bienestar Universitario y Modernización UNC, Ciudad Universitaria, Córdoba" }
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

/* =========================================================
   PLANES DE ESTUDIO Y CORRELATIVAS (sección "Tu carrera")
   Fuente: planes de estudio oficiales de cada carrera.
   Cada materia es: ["código", "Nombre", ["códigos de sus correlativas"], "nota opcional"]
   - El código es corto y solo sirve para conectar correlativas (no se muestra).
   - Si una materia no tiene correlativas, va [] vacío.
   ========================================================= */

/* Ciclo Inicial Común: es igual en Ciencia Política y Sociología */
const CICLO_COMUN = [
  { n: "1° cuatrimestre", ciclo: "Ciclo Inicial Común", materias: [
    ["fcp", "Fundamentos de la Ciencia Política", []],
    ["ssis", "Sociología Sistemática", []],
    ["ics", "Introducción al Conocimiento en las Ciencias Sociales", []],
    ["hsp1", "Historia Social y Política I (Contemporánea)", []]
  ]},
  { n: "2° cuatrimestre", ciclo: "Ciclo Inicial Común", materias: [
    ["tp1", "Teoría Política I (Clásica)", ["fcp"]],
    ["ts1", "Teoría Sociológica I (Clásica)", ["ssis"]],
    ["ep1", "Economía Política I", []],
    ["hsp2", "Historia Social y Política II (Latinoamericana)", ["hsp1"]]
  ]},
  { n: "3° cuatrimestre", ciclo: "Ciclo Inicial Común", materias: [
    ["tp2", "Teoría Política II (Moderna)", ["tp1"]],
    ["ts2", "Teoría Sociológica II (Contemporánea)", ["ts1"]],
    ["hsp3", "Historia Social y Política III (Argentina)", ["hsp2"]],
    ["ep2", "Economía Política II", ["ep1"]]
  ]},
  { n: "4° cuatrimestre", ciclo: "Ciclo Inicial Común", materias: [
    ["tp3", "Teoría Política III (Contemporánea)", ["tp2"]],
    ["ts3", "Teoría Sociológica III (Contemporánea)", ["ts2"]],
    ["opt", "Optativa", [], "Elegís una: Antropología Sociocultural, Filosofía Social y Política o Procesos Políticos Internacionales."],
    ["mis1", "Metodología de la Investigación Social I (Cuantitativa)", ["ics"]]
  ]}
];

const PLANES = {
  cp: {
    titulo: "Licenciatura en Ciencia Política",
    duracion: "5 años · 10 cuatrimestres",
    link: "https://sociales.unc.edu.ar/licenciaturacienciapolitica",
    sobre: "Estudia el poder, el Estado, las instituciones, los partidos, la democracia y las políticas públicas, a nivel nacional, latinoamericano e internacional. Los dos primeros años son comunes con Sociología; después viene la formación específica (Estado, democracia, partidos, estadística, técnicas de investigación) y un ciclo profesional con seminarios de análisis político, opinión pública, integración regional, política comparada y políticas públicas.",
    salidas: [
      "Función pública: Estado nacional, provincial y municipal.",
      "Asesoramiento y dictámenes sobre problemas políticos y sociales del Estado.",
      "Consultoras: opinión pública, campañas electorales, estrategia.",
      "Dirección y gestión de organizaciones privadas y del tercer sector.",
      "Investigación sociopolítica y docencia.",
      "Organismos internacionales, resolución de conflictos y Servicio Exterior de la Nación."
    ],
    requisitos: [
      "Aprobar el curso de ingreso.",
      "Aprobar un idioma extranjero (inglés, francés o portugués) antes de empezar el ciclo profesional, es decir, antes del 8° cuatrimestre.",
      "Para cursar el 9° cuatrimestre: tener al menos 6 materias del Ciclo de Formación Específica regularizadas o aprobadas.",
      "Para cursar el 10° cuatrimestre: tener aprobado todo el Ciclo Inicial Común (las 16 materias) y el idioma, y al menos 8 materias del Ciclo de Formación Específica regularizadas o aprobadas.",
      "Aprobar el trabajo final de licenciatura o el informe final de práctica supervisada.",
      "Los seminarios y talleres no se pueden rendir libres: piden 80% de asistencia y se aprueban con 7 o más.",
      "Acreditar al menos 30 horas de Compromiso Social Estudiantil."
    ],
    fuenteReq: "Requisitos del 9° y 10° cuatrimestre: RD-2022-70 (ratificada por RHCD-2022-29) y Reglamento de Trabajo Final de Sociología y Ciencia Política. Ante cualquier duda, vale lo que diga el Despacho de Estudiantes.",
    correlativas: "El plan marca qué materia tenés que tener antes de cada una. Para cursar una materia, alcanza con tener sus correlativas regularizadas o aprobadas (Régimen de Enseñanza, art. 2). Para rendirla, fijate en Guaraní qué te pide.",
    periodos: [
      ...CICLO_COMUN,
      { n: "5° cuatrimestre", ciclo: "Ciclo de Formación Específica", materias: [
        ["test", "Teoría del Estado y sus transformaciones históricas", []],
        ["mis2", "Metodología de la Investigación Social II", ["mis1"]],
        ["est1", "Estadística I", ["mis1"]],
        ["dcon", "Derecho Constitucional", []]
      ]},
      { n: "6° cuatrimestre", ciclo: "Ciclo de Formación Específica", materias: [
        ["tdem", "Teoría de la democracia y de la ciudadanía", []],
        ["est2", "Estadística II", ["est1"]],
        ["igap", "Instituciones de gobierno y administración pública", []],
        ["ttcu", "Taller de Técnicas Cuantitativas", ["est1"]]
      ]},
      { n: "7° cuatrimestre", ciclo: "Ciclo de Formación Específica", materias: [
        ["pp", "Partidos políticos", []],
        ["ppl", "Procesos Políticos Latinoamericanos", []],
        ["ddhh", "Derechos Humanos", []],
        ["ttcl", "Taller de Técnicas Cualitativas", ["mis2"]]
      ]},
      { n: "8° cuatrimestre", ciclo: "Ciclo de Formación Profesional", nota: "Antes de empezar: idioma extranjero aprobado.", materias: [
        ["ap", "Análisis Político", []],
        ["opcp", "Opinión Pública y Comunicación Política", []],
        ["eri", "Estudios sobre Regionalización e Integración", []],
        ["spc", "Sistemas políticos comparados", []]
      ]},
      { n: "9° cuatrimestre", ciclo: "Ciclo de Formación Profesional", nota: "Necesitás: 6 materias del Ciclo de Formación Específica regularizadas o aprobadas.", materias: [
        ["ps", "Políticas Sociales", []],
        ["tapp", "Teoría y Análisis de las Políticas Públicas", []],
        ["pcom", "Política Comparada", []],
        ["fep", "Formulación y Evaluación de Proyectos (taller)", []]
      ]},
      { n: "10° cuatrimestre", ciclo: "Ciclo de Formación Profesional", nota: "Necesitás: todo el Ciclo Inicial Común aprobado (las 16 materias), el idioma aprobado y 8 materias del Ciclo de Formación Específica regularizadas o aprobadas.", materias: [
        ["slo", "Seminario de lecturas orientadas", []],
        ["ttf", "Taller de trabajo final de licenciatura", []],
        ["etf", "Elaboración del trabajo final de licenciatura", [], "300 horas de trabajo propio para hacer la tesis o el informe de práctica supervisada."]
      ]}
    ]
  },

  so: {
    titulo: "Licenciatura en Sociología",
    duracion: "5 años · 10 cuatrimestres",
    link: "https://sociales.unc.edu.ar/licenciaturasociologia",
    sobre: "Forma para describir, comprender y explicar los procesos y estructuras de la sociedad: desigualdades, cambio social, organizaciones, población y problemas sociales, con mucha base teórica y de métodos de investigación (cuantitativos y cualitativos). Los dos primeros años son comunes con Ciencia Política; después viene la formación específica y un ciclo profesional con seminarios de problemas sociales, políticas sociales, desarrollo y formación práctica.",
    salidas: [
      "Investigación social: diseñar, dirigir y evaluar investigaciones.",
      "Planificación, gestión y evaluación de proyectos en el Estado, empresas y ONG (salud, educación, vivienda, trabajo, seguridad social, población).",
      "Estudios de factibilidad y evaluación del impacto social de planes y programas.",
      "Asesoramiento a organismos del Estado, organizaciones sociales y empresas.",
      "Investigaciones de mercado, medios y sondeos de opinión.",
      "Análisis de datos y equipos interdisciplinarios; docencia."
    ],
    requisitos: [
      "Aprobar el curso de ingreso.",
      "Aprobar un idioma extranjero (inglés, francés o portugués) antes de empezar el ciclo profesional, es decir, antes del 8° cuatrimestre.",
      "Para cursar el 9° cuatrimestre: tener al menos 6 materias del Ciclo de Formación Específica regularizadas o aprobadas.",
      "Para cursar el 10° cuatrimestre: tener aprobado todo el Ciclo Inicial Común (las 16 materias) y el idioma, y al menos 8 materias del Ciclo de Formación Específica regularizadas o aprobadas.",
      "Elegir dos seminarios de Sociología Especial y dos Seminarios sobre Problemas Sociales, según la oferta de cada año.",
      "Aprobar el trabajo final de licenciatura o el informe final de práctica supervisada.",
      "Los seminarios y talleres no se pueden rendir libres: piden 80% de asistencia y se aprueban con 7 o más.",
      "Acreditar al menos 30 horas de Compromiso Social Estudiantil."
    ],
    fuenteReq: "Requisitos del 9° y 10° cuatrimestre: RD-2022-70 (ratificada por RHCD-2022-29) y Reglamento de Trabajo Final de Sociología y Ciencia Política. Ante cualquier duda, vale lo que diga el Despacho de Estudiantes.",
    correlativas: "El plan marca qué materia tenés que tener antes de cada una. Para cursar una materia, alcanza con tener sus correlativas regularizadas o aprobadas (Régimen de Enseñanza, art. 2). Para rendirla, fijate en Guaraní qué te pide.",
    periodos: [
      ...CICLO_COMUN,
      { n: "5° cuatrimestre", ciclo: "Ciclo de Formación Específica", materias: [
        ["psla", "Problemática de la Sociología Latinoamericana y Argentina", ["ts3"]],
        ["sorg", "Sociología de las Organizaciones", ["ts3"]],
        ["mis2", "Metodología de la Investigación Social II (Cualitativa)", ["mis1"]],
        ["est1", "Estadística I", ["mis1"]]
      ]},
      { n: "6° cuatrimestre", ciclo: "Ciclo de Formación Específica", materias: [
        ["tads", "Teoría y análisis de las desigualdades sociales", ["ts3", "est1"]],
        ["dem", "Demografía", []],
        ["est2", "Estadística II", ["est1", "mis1"]],
        ["ttcu", "Taller de Técnicas Cuantitativas", ["est1"]]
      ]},
      { n: "7° cuatrimestre", ciclo: "Ciclo de Formación Específica", materias: [
        ["tpcs", "Teorías y procesos de cambio social", ["tads"]],
        ["sesp", "Sociología Especial", ["ts3"], "Se eligen dos seminarios (por ejemplo, Sociología Política, Jurídica o de la Educación)."],
        ["asac", "Análisis de la Sociedad Argentina Contemporánea", []],
        ["ttcl", "Taller de Técnicas Cualitativas", ["mis2"]]
      ]},
      { n: "8° cuatrimestre", ciclo: "Ciclo de Formación Profesional", nota: "Antes de empezar: idioma extranjero aprobado.", materias: [
        ["spso", "Seminario sobre Problemas Sociales", [], "Se eligen dos, según la oferta del año."],
        ["pso", "Políticas sociales", []],
        ["dse", "Desarrollo Social y Económico", []],
        ["sfp1", "Seminario de Formación Práctica I", []]
      ]},
      { n: "9° cuatrimestre", ciclo: "Ciclo de Formación Profesional", nota: "Necesitás: 6 materias del Ciclo de Formación Específica regularizadas o aprobadas.", materias: [
        ["pdps", "Planificación y diseño de proyectos sociales", []],
        ["rlr", "Realidad local y regional", []],
        ["sfp2", "Seminario de Formación Práctica II", []],
        ["tinv", "Taller de investigación (preparación del trabajo final)", []]
      ]},
      { n: "10° cuatrimestre", ciclo: "Ciclo de Formación Profesional", nota: "Necesitás: todo el Ciclo Inicial Común aprobado (las 16 materias), el idioma aprobado y 8 materias del Ciclo de Formación Específica regularizadas o aprobadas.", materias: [
        ["slo", "Seminario de lecturas orientadas", []],
        ["ttf", "Taller de trabajo final de licenciatura o de práctica supervisada", ["tinv"]],
        ["etf", "Elaboración del trabajo final o informe final de práctica supervisada", [], "300 horas de trabajo propio para hacer la tesis o el informe."]
      ]}
    ]
  },

  ts: {
    titulo: "Licenciatura en Trabajo Social",
    duracion: "5 años · materias anuales y cuatrimestrales",
    link: "https://sociales.unc.edu.ar/licenciaturatrabajosocial",
    sobre: "Es una disciplina de las ciencias sociales orientada a atender necesidades sociales y ampliar derechos, trabajando con personas, familias, grupos, comunidades, instituciones y movimientos sociales. La formación combina teoría social, investigación y prácticas de intervención desde 2° año (grupal, comunitaria, familiar e institucional), y termina con la Intervención Preprofesional y una tesina.",
    salidas: [
      "Intervención profesional en salud, educación, vivienda, infancia y adolescencia, género, discapacidad, vejez, violencia familiar y criminología, entre otras áreas.",
      "Instituciones del Estado nacional, provincial y municipal.",
      "Organizaciones de la sociedad civil: cooperativas, mutuales, fundaciones, ONG y organizaciones sociales.",
      "Instituciones privadas (empresas, obras sociales, consultoras) y organismos internacionales.",
      "Diseño y evaluación de políticas sociales y proyectos; diagnósticos sociales.",
      "Investigación y docencia universitaria, terciaria y secundaria."
    ],
    requisitos: [
      "Aprobar el curso introductorio.",
      "Para cursar 5° año: tener aprobado hasta 3° año.",
      "Los seminarios de 5° año (Orientador, Ética y Sistematización) se cursan a la par de la Intervención Preprofesional.",
      "Aprobar 2 Seminarios Optativos y 2 Cursos Libres (se pueden hacer en cualquier momento de la carrera).",
      "Acreditar Idioma (niveles I y II) y Computación antes de recibirte.",
      "Presentar y defender la tesina de la Intervención Preprofesional.",
      "Estas materias no se pueden rendir libres: Fundamentos y Constitución Histórica del Trabajo Social, Teoría, Espacios y Estrategias de Intervención I, II, III y IV, e Intervención Preprofesional. Tampoco los seminarios.",
      "Acreditar al menos 30 horas de Compromiso Social Estudiantil."
    ],
    correlativas: "Para cursar una materia tenés que tener sus correlativas regularizadas; para rendirla, aprobadas.",
    periodos: [
      { n: "1° año", materias: [
        ["ci", "Curso Introductorio", [], "1° cuatrimestre (bimensual)."],
        ["fund", "Fundamentos y Constitución Histórica del Trabajo Social", [], "Anual. No se puede rendir libre."],
        ["des", "Desarrollo Económico Social", [], "Anual."],
        ["tsm", "Teoría Sociológica y Modernidad", [], "Anual."],
        ["csc", "Configuración Social Contemporánea", [], "Anual (dividida en dos cuatrimestres)."],
        ["cfil", "Concepciones Filosóficas", [], "1° cuatrimestre."],
        ["psi", "Psicología y Trabajo Social", [], "2° cuatrimestre."]
      ]},
      { n: "2° año", materias: [
        ["mis1", "Metodología de la Investigación Social I", [], "Anual."],
        ["teei1", "Teoría, Espacios y Estrategias de Intervención I (grupal)", [], "Anual. No se puede rendir libre."],
        ["suj", "El Sujeto desde una perspectiva Socio Antropológica y Cultural", [], "Anual."],
        ["tsc", "Teoría Social Contemporánea", ["tsm"], "Anual."],
        ["tint", "Teoría de la Intervención y Trabajo Social", ["fund", "ci"], "1° cuatrimestre."],
        ["der", "El Derecho y la Constitución de las Instituciones", [], "1° cuatrimestre."],
        ["sorg", "Sociología de las Organizaciones", ["tsm"], "2° cuatrimestre."],
        ["sps", "El Sujeto Psicosocial y el Desarrollo Humano", ["psi"], "2° cuatrimestre."]
      ]},
      { n: "3° año", materias: [
        ["mis2", "Metodología de la Investigación Social II", ["mis1", "suj"], "Anual."],
        ["plan", "Planificación Social Estratégica", [], "Anual."],
        ["teei2", "Teoría, Espacios y Estrategias de Intervención II (comunitario)", ["tint", "teei1"], "Anual. No se puede rendir libre."],
        ["psvc", "Psicología Social y Vida Cotidiana", [], "1° cuatrimestre."],
        ["edts", "Educación y Trabajo Social", [], "1° cuatrimestre."],
        ["comts", "Comunicación y Trabajo Social", [], "2° cuatrimestre."],
        ["tpol", "Teoría Política, Democracia y Estado Argentino", ["csc", "der"], "2° cuatrimestre."]
      ]},
      { n: "4° año", materias: [
        ["teei3", "Teoría, Espacios y Estrategias de Intervención III (familiar)", ["teei2"], "Anual. No se puede rendir libre."],
        ["teei4", "Teoría, Espacios y Estrategias de Intervención IV (institucional)", ["teei2"], "Anual. No se puede rendir libre."],
        ["pse", "Políticas Sociales del Estado", ["tpol"], "Anual."],
        ["sde", "Seminario de Derechos Específicos", ["der"], "1° cuatrimestre."],
        ["spp", "Salud y Políticas Públicas", [], "1° cuatrimestre."],
        ["epp", "Educación y Políticas Públicas", [], "1° cuatrimestre."],
        ["sdei", "Seminario de Diseño de Estrategias de Intervención", [], "2° cuatrimestre (empieza en octubre y termina en abril del año siguiente)."],
        ["gsap", "Gestión Social en Ámbitos Públicos", ["plan"], "2° cuatrimestre."]
      ]},
      { n: "5° año", nota: "Para cursar 5° año necesitás tener aprobado hasta 3° año.", materias: [
        ["ipp", "Intervención Preprofesional", ["teei3", "teei4", "pse", "sdei"], "Anual. Termina con la tesina. No se puede rendir libre."],
        ["sor", "Seminario Orientador de la Temática de la Intervención Preprofesional", [], "1° cuatrimestre. Se cursa a la par de la Intervención Preprofesional."],
        ["etica", "Seminario de Ética y Trabajo Social", [], "Se cursa a la par de la Intervención Preprofesional."],
        ["epis", "Epistemología de las Ciencias Sociales y del Trabajo Social", [], "1° cuatrimestre."],
        ["sist", "Seminario de Sistematización y Redacción de Tesina", [], "2° cuatrimestre. Se cursa a la par de la Intervención Preprofesional."]
      ]},
      { n: "En cualquier momento", materias: [
        ["sopt", "Seminarios Optativos I y II", [], "Sin correlativas."],
        ["clib", "Cursos Libres I y II", [], "Sin correlativas."],
        ["idio", "Idioma (niveles I y II)", [], "Sin correlativas."],
        ["comp", "Computación", [], "Sin correlativas."]
      ]}
    ]
  }
};
