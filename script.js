let varNombre = "--"; //declarado como vacio 
let varEnergia = 10;
let varHambre = 0;

function inicioTam() {
    const nombreUsuario = prompt("Ingresa el nombre de tu Tamagochi:");

    if (nombreUsuario === null || nombreUsuario.trim() === "") {
        return;
    }

    varNombre = nombreUsuario;
    actualizarEstado();

    document.getElementById("stats").classList.remove("ocultar");
    document.getElementById("stats").classList.add("mostrar");
    document.getElementById("inicioBoton").classList.add("ocultar");
}

function jugar() {
    if (varEnergia <= 0) {
        alert("Tu Tamagochi no tiene energia para jugar");
        return;
    }

    varEnergia -= 2;
    varHambre += 1;

    if (varEnergia < 0) varEnergia = 0;
    if (varHambre > 10) varHambre = 10;

    actualizarEstado();
}

function comer() {
    if (varHambre <= 0) {
        alert("Tu Tamagochi no tiene hambre");
        return;
    }

    varEnergia += 1;
    varHambre -= 2;

    if (varEnergia > 10) varEnergia = 10;
    if (varHambre < 0) varHambre = 0;

    actualizarEstado();
}

function actualizarEstado() {
    document.getElementById("nombreTam").textContent =
        "Nombre: " + varNombre;

    document.getElementById("energia").textContent =
        "Energia: " + varEnergia + "/10";

    document.getElementById("hambre").textContent =
        "Hambre: " + varHambre + "/10";
}
