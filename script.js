let preguntas = [];
    let preguntaActual = 0;
    let puntuacion = 0;

// Cargar el JSON
fetch("script.json")
  .then(res => res.json())
  .then(data => {
    preguntas = data;
    mostrarPregunta();

  });

// Mostrar pregunta
function mostrarPregunta() {
    document.getElementById("resultado-final").innerHTML = "";

    const p = preguntas[preguntaActual];
    document.getElementById("pregunta").innerText = p.pregunta;

    const contenedorRespuestas = document.getElementById("respuestas");
    contenedorRespuestas.innerHTML = "";

    p.opciones.forEach((res, index) => {
        const boton = document.createElement("button");
        boton.innerText = res;
        boton.classList.add("btn-respuesta");
        boton.onclick = () => seleccionarRespuesta(index);
        contenedorRespuestas.appendChild(boton);
    });

    document.getElementById("btn-siguiente").style.display = "none";
}

// crear elementos para todas las preguntas
//data.forEach((item, index) => {
//    const boton = document.createElement("button");
//    boton.innerText = `Pregunta ${index + 1}`;
//    boton.classList.add("btn-pregunta");
//    boton.onclick = () => {
//        preguntaActual = index;
//        mostrarPregunta();
//    };
//    document.getElementById("lista-preguntas").appendChild(boton);
//});

//obtener la clave de la respuesta correcta
const obtenerClaveRespuestaCorrecta = (pregunta) => {
    return pregunta.respuestas[pregunta.correcta];
}

// Seleccionar respuesta

function seleccionarRespuesta(indice) {
    const p = preguntas[preguntaActual];
    const botones = document.querySelectorAll(".btn-respuesta");

    botones.forEach(boton => boton.disabled = true);

    if (indice == p.correcta) {
        botones[indice].classList.add("correcta");
        puntuacion++;
    } else {
        botones[indice].classList.add("incorrecta");
        botones[p.correcta].classList.add("correcta");
    }

    document.getElementById("btn-siguiente").style.display = "block";
}

// Evento botón siguiente
document.getElementById("btn-siguiente").onclick = () => {
    preguntaActual++;

    if (preguntaActual < preguntas.length) {
        mostrarPregunta();
    } else {
        mostrarResultadoFinal();
    }
};

// Resultado final
function mostrarResultadoFinal() {
    document.getElementById("pregunta").innerHTML = "";
    document.getElementById("respuestas").innerHTML = "";
    document.getElementById("btn-siguiente").style.display = "none";

    document.getElementById("resultado-final").innerHTML =
        `¡Has acertado ${puntuacion}/${preguntas.length} preguntas!`;
}
