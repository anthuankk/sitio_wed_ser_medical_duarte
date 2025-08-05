const derechos = [
    "Conocer todos los trámites administrativos",
    "Ser informado de todo lo relacionado con su atención",
    "Recibir atención que salvaguarde su dignidad personal y respete sus valores",
    "Respetar su privacidad, confidencialidad de la información y contar con una historia clínica íntegra, veraz y legible",
    "Recibir un trato amable, cortés y humano por parte de todo el personal",
    "Conocer toda la información sobre la enfermedad, procedimientos y tratamientos",
    "Ser atendido por personal capacitado",
    "Recibir prescripción de medicamentos y explicación de vías de administración",
    "Aceptar o rechazar procedimientos dejando constancia escrita",
    "Recibir atención requerida de acuerdo a sus necesidades"
  ];
  
  const deberes = [
    "Mantener el buen orden y aseo en la institución",
    "Cumplir las normas y actuar de buena fe",
    "Exponer claramente su estado de salud y la causa de su visita",
    "Seguir las recomendaciones médicas",
    "No solicitar servicios con información engañosa",
    "Expresar la información que se solicita para prestar un buen servicio",
    "Informar de todo acto que afecte a la clínica",
    "Cumplir las citas y requerimientos del personal de salud",
    "Respetar al personal de salud y a los usuarios",
    "Brindar un trato amable y digno"
  ];
  
  document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();
  
    const nombre = document.getElementById("nombre").value;
    const habitacion = document.getElementById("habitacion").value;
  
    // Mostrar contenido
    document.getElementById("login").style.display = "none";
    document.getElementById("contenido").style.display = "block";
  
    document.getElementById("nombrePaciente").textContent = nombre;
    document.getElementById("habitacionNum").textContent = habitacion;
  
    const listaDerechos = document.getElementById("derechos");
    const listaDeberes = document.getElementById("deberes");
  
    derechos.forEach(d => {
      const li = document.createElement("li");
      li.textContent = d;
      listaDerechos.appendChild(li);
    });
  
    deberes.forEach(d => {
      const li = document.createElement("li");
      li.textContent = d;
      listaDeberes.appendChild(li);
    });
  });
  
  function cerrarSesion() {
    location.reload();
  }
  