function averiguarNota(formulario) {
    let resultado = 0;
    const totalPreguntas = 10;

    for (let i = 0; i < formulario.elements.length; i++) {
        let elemento = formulario.elements[i];
        if (elemento.type === "radio" && elemento.value === "bien" && elemento.checked) {
            resultado++;
        }
    }

    alert("Acertaste " + resultado + " de " + totalPreguntas + " preguntas.");
    return false; 
}
function limpiarFormulario() {
    const formulario = document.forms["examen"];
    for (let i = 0; i < formulario.elements.length; i++) {
        let elemento = formulario.elements[i];
        if (elemento.type === "radio") {
            elemento.checked = false;
        }
    }
}
