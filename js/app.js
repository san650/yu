const stage = document.querySelector("main"),
  help = document.querySelector("dialog");
const activities = games.flatMap((group, index) =>
  group.map((card) => ({ ...card, title: names[index] })),
);
const pages = [
  { type: "start" },
  { type: "suitcase" },
  ...activities.map((card, index) => ({
    ...card,
    type: "activity",
    number: index + 1,
  })),
  { type: "closing" },
  { type: "farewell" },
];
const closingIndex = pages.findIndex((page) => page.type === "closing");
let current = 0;
let returnIndex = closingIndex - 1;
const revealedPages = new Set();
const btn = (label, action, c = "", style = "", aria = "") =>
  '<button class="' +
  c +
  '" style="' +
  style +
  '" onclick="' +
  action +
  '" ' +
  (aria ? 'aria-label="' + aria + '" title="' + aria + '"' : "") +
  ">" +
  label +
  "</button>";
const optionLetter = (k) => `<b class="option-letter">${"ABC"[k]}</b>`;
const pos = (x, y, w, h) =>
  "left:" + x + "%;top:" + y + "%;width:" + w + "%;height:" + h + "%;";
// Límites verticales de las ilustraciones en la hoja de 1254 × 1254 px.
const rowEdges = [0, 418, 777, 1254];
function art(i, size = 22) {
  const row = Math.floor(i / 3);
  const top = rowEdges[row];
  const height = rowEdges[row + 1] - top;
  const x = (i % 3) * 50;
  const y = (top / (1254 - height)) * 100;
  const width = size * Math.min(1, 418 / height);
  return `<div class="art" style="width:${width}cqw;aspect-ratio:418 / ${height};background-position:${x}% ${y}%"></div>`;
}
function jumpToEnd() {
  if (current >= closingIndex) return;
  returnIndex = current;
  current = closingIndex;
  render();
}
function resumeActivity() {
  current = returnIndex;
  render();
}
function back() {
  if (current === closingIndex) return resumeActivity();
  if (current === 0) return;
  if (!revealedPages.delete(current)) current--;
  render();
}
function revealLabel(card) {
  if (revealedPages.has(current)) return "";
  if (card.i === "translate") return "Ver traducción";
  return card.a ? "Revelar respuesta" : "";
}
function next() {
  const card = pages[current];
  if (card.type === "farewell") return;
  if (revealLabel(card)) {
    revealedPages.add(current);
    render();
    return;
  }
  if (current === closingIndex - 1) returnIndex = current;
  current++;
  render();
}
function reset() {
  revealedPages.clear();
  returnIndex = closingIndex - 1;
  current = 0;
  render();
}
function full() {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen?.().catch(() => {});
}
function guide() {
  help.innerHTML =
    btn("Volver", "help.close()") +
    btn("Reiniciar", "if(confirm('¿Empezar de cero?')){help.close();reset()}") +
    "<h2>Guía para presentar</h2>Abrí la valija y pulsá Empezar. La clase avanza en equipo, de una actividad a la siguiente. <p>Leé la pregunta y la opción A. Preguntá «¿Quién cree que es la A?» y esperá a que levanten la mano. Pediles que la bajen y repetí con la B y la C.</p><p>Después de las tres opciones, pulsá <b>Revelar respuesta</b> y comenten la explicación. No importa quién acertó. ¡Todos aprendemos!</p><p>Si queda poco tiempo, pulsá <b>Ir al final</b>. Pulsá <b>Cerrar la valija</b> cuando quieras mostrar la despedida. Desde ambas pantallas, <b>Volver a la actividad</b> te lleva a la placa que dejaste.</p><p><b>→ o espacio</b> revelar o avanzar · <b>←</b> ocultar la respuesta o volver a la placa anterior · <b>F</b> pantalla completa · <b>G</b> guía.</p>" +
    '<p>Mostrá el paquete de yerba antes de enseñar el mate y la camiseta para dar la señal de gol.</p><hr><small style="font-size:15px">Referencias · INE Uruguay, Censo 2023 · MGAP, Censo Agropecuario 2024 · FIFA, Uruguay en las Copas Mundiales · UNESCO, El candombe y su espacio sociocultural y El tango. Mapa de Natural Earth. Ilustraciones creadas para el taller.</small>';
  help.showModal();
}
const map =
  '<img class="mapa" src="images/mapa.svg?v=757795d3223f" alt="Planisferio con Valencia (España) y Montevideo (Uruguay) unidas por una línea que cruza el océano Atlántico.">';
function feature(i) {
  if (typeof i === "number") return art(i);
  if (i === "translate")
    return revealedPages.has(current)
      ? '<p class="info">«Chicos, poneos las zapatillas que vamos en autobús a comprar fresas. ¿Vale?»</p>'
      : "";
  return "";
}
function render() {
  const a = pages[current];
  const revealed = revealedPages.has(current);
  const mode = a.type === "activity" ? "quiz" : a.type;
  const showChampiones = a.i === "championes" && !revealed;
  let html = "";
  if (mode === "closing")
    html = `<div class="closing-message">
      <h1>¡Es hora de cerrar la valija!</h1>
      <p>¡Qué viaje tan divertido!<br>Ya conocemos un poquito más de Uruguay.</p>
    </div>
    ${btn("Cerrar la valija", "next()", "go")}`;
  else if (mode === "farewell")
    html =
      '<img class="farewell" src="images/despedida.webp?v=7e4854a011c0" alt="¡Gracias, gurises! ¡Hasta la próxima! Los personajes se despiden en la rambla de Montevideo.">';
  else if (mode === "start")
    html =
      btn("", "next()", "abs hot", pos(24, 43, 52, 40), "Abrir la valija") +
      '<div class="abs row" style="' +
      pos(25, 84, 50, 13) +
      '">' +
      btn("¡Abrir la valija!", "next()", "go") +
      "</div>";
  else if (mode === "suitcase") {
    html =
      '<span class="page-label paper">En equipo</span>' +
      '<div class="abs row" style="' +
      pos(22, 85, 39, 13) +
      '">' +
      btn("Empezar", "next()", "go") +
      "</div>";
  } else {
    html = btn("", "back()", "abs hot", pos(1, 1, 9, 13), "Atrás");
    if (a.i === "map") {
      html +=
        '<div class="title paper map-title">' +
        a.t.replace(", ", ",<br>") +
        "</div>" +
        '<div class="board paper map-board">' +
        map +
        "<p>" +
        a.e +
        "</p></div>";
    } else if (showChampiones) {
      // La pregunta y las tres opciones ya están dibujadas en el fondo.
      html += `<div role="img" aria-label="${a.t} ${a.a.join(", ")}"></div>
          <div class="option-letters" aria-hidden="true">${a.a.map((_, k) => optionLetter(k)).join("")}</div>
          <small class="paper hand-hint">¡Mano arriba!</small>`;
    } else {
      html +=
        '<div class="title paper">' +
        a.title +
        '</div><div class="board paper">';
      if (a.i === "bandera" && revealed) {
        html += `<img class="bandera" src="images/bandera-uruguay.svg?v=3f92b72411aa" alt="${a.e}">`;
      } else if (a.a) {
        html += "<h1>" + a.t + "</h1>";
        if (a.i === "tango" && !revealed)
          html +=
            '<img class="tango" src="images/tango.webp?v=12ccdc3c1cf7" alt="Una pareja bailando abrazada">';
        if (typeof a.i === "number" && !revealed) html += art(a.i, 13);
        html +=
          '<div class="cards">' +
          a.a
            .map((option, k) => {
              const correct = revealed && k === a.k;
              return `<div class="paper opt${correct ? " hit" : ""}">
              ${optionLetter(k)}${option}${correct ? " ✓" : ""}
            </div>`;
            })
            .join("") +
          "</div>";
        html += revealed
          ? `<p class="info pop" aria-live="polite">${a.e}</p>`
          : "<small>Levantá la mano cuando escuches tu opción.</small>";
      } else {
        html +=
          "<h1>" +
          a.t +
          "</h1>" +
          (a.i === "translate"
            ? "<p>" + a.e + "</p>" + feature(a.i)
            : feature(a.i) + "<p>" + a.e + "</p>");
      }
      html += "</div>";
    }
    const label = "Actividad " + a.number + " de " + activities.length;
    html += '<span class="page-label paper">' + label + "</span>";
    const action = revealLabel(a) || "Siguiente";
    html +=
      '<div class="abs row" style="' +
      pos(23, 85, 39, 13) +
      '">' +
      btn(action, "next()", "go") +
      "</div>";
  }
  stage.innerHTML =
    '<div id="page" class="' +
    (showChampiones ? "quiz championes" : mode) +
    '">' +
    html +
    '</div><div class="tools">' +
    (current < closingIndex
      ? btn("Ir al final", "jumpToEnd()")
      : btn("Volver a la actividad", "resumeActivity()")) +
    btn("Guía", "guide()") +
    btn("⛶", "full()", "", "", "Pantalla completa") +
    "</div>";
}
document.addEventListener("keydown", (e) => {
  if (help.open || e.repeat) return;
  let k = e.key.toLowerCase();
  if (k === " " || k === "arrowright") {
    e.preventDefault();
    next();
  } else if (k === "arrowleft") back();
  else if (k === "f") full();
  else if (k === "g") guide();
});
render();

// El juego usa una sola página. Anticipar las imágenes en orden de aparición
// sin esperar a que se descarguen para habilitar la navegación.
const nextImages = [
  "images/valija.png?v=ab6bed0615a7",
  "images/preguntas.png?v=b5bbaa710c51",
  "images/mapa.svg?v=757795d3223f",
  "images/bandera-uruguay.svg?v=3f92b72411aa",
  "images/ilustraciones.png?v=471d27c19031",
  "images/championes.webp?v=f6005e30cc17",
  "images/tango.webp?v=12ccdc3c1cf7",
  "images/cierre.webp?v=cf389dc78e08",
  "images/despedida.webp?v=7e4854a011c0",
];
window.addEventListener(
  "load",
  () => {
    for (const src of nextImages) {
      const image = new Image();
      image.fetchPriority = "low";
      image.src = src;
    }
  },
  { once: true },
);
