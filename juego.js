// js/juego.js
const preguntas = [
  { texto: "Ir al médico cuando estoy enfermo", tipo: "DERECHO" },
  { texto: "Cepillarme los dientes todos los días", tipo: "DEBER" },
  { texto: "Vacunarme para proteger mi salud", tipo: "DERECHO" },
  { texto: "Comer frutas y verduras", tipo: "DEBER" },
  { texto: "Recibir atención médica", tipo: "DERECHO" },
  { texto: "No faltar a mis citas médicas", tipo: "DEBER" }
];

let puntaje = 0;
let preguntaActual = 0;

const preguntaElem = document.getElementById("pregunta");
const resultadoElem = document.getElementById("resultado");
const puntajeElem = document.getElementById("puntaje");
const btnDerecho = document.getElementById("btnDerecho");
const btnDeber = document.getElementById("btnDeber");
const btnReiniciar = document.getElementById("btnReiniciar");

// Sonidos (asegúrate de tener estos archivos en una carpeta llamada 'sonidos/')
const sonidoCorrecto = new Audio("sonidos/correcto.mp3");
const sonidoIncorrecto = new Audio("sonidos/incorrecto.mp3");

function mostrarPregunta() {
  if (preguntaActual < preguntas.length) {
      const pregunta = preguntas[preguntaActual];
      preguntaElem.textContent = pregunta.texto;
      resultadoElem.textContent = "";
  } else {
      preguntaElem.textContent = "¡Juego terminado!";
      resultadoElem.textContent = `Tu puntaje final es: ${puntaje}`;
      btnDerecho.style.display = "none";
      btnDeber.style.display = "none";
      btnReiniciar.style.display = "inline-block";
  }
}

function verificarRespuesta(respuesta) {
  const correcta = preguntas[preguntaActual].tipo === respuesta;
  if (correcta) {
      resultadoElem.textContent = "¡Correcto!";
      resultadoElem.style.color = "green";
      sonidoCorrecto.play();
      puntaje += 1;
  } else {
      resultadoElem.textContent = "¡Incorrecto!";
      resultadoElem.style.color = "red";
      sonidoIncorrecto.play();
  }
  puntajeElem.textContent = `Puntaje: ${puntaje}`;
  preguntaActual += 1;
  setTimeout(mostrarPregunta, 1500);
}

btnDerecho.addEventListener("click", () => verificarRespuesta("DERECHO"));
btnDeber.addEventListener("click", () => verificarRespuesta("DEBER"));
btnReiniciar.addEventListener("click", () => location.reload());

mostrarPregunta();

