// js/juego.js
const preguntas = [
  { texto: "Conocer todos los trámites administrativos", tipo: "DERECHO" },
  { texto: "Mantener el buen orden y aseo en la institución", tipo: "DEBER" },
  { texto: "Ser informado de todo lo relacionado con su atención", tipo: "DERECHO" },
  { texto: "Exponer claramente su estado de salud y la causa de su visita", tipo: "DEBER" },
  { texto: "Respetar su privacidad, confidencialidad de la información y contar con una historia clínica íntegra, veraz y legible", tipo: "DERECHO" },
  { texto: "Expresar la información que se solicita para prestar un buen servicio", tipo: "DEBER" }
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

