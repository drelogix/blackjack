// script Lógica básica del Blackjack
const cartas = [
  "A",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "J",
  "Q",
  "K",
];
const palos = ["♠", "♥", "♦", "♣"];

let mazo = [];
let jugador = [];
let crupier = [];
let turnoFinalizado = false;

const jugadorCartasEl = document.getElementById("jugador-cartas");
const crupierCartasEl = document.getElementById("crupier-cartas");
const jugadorPuntosEl = document.getElementById("jugador-puntos");
const crupierPuntosEl = document.getElementById("crupier-puntos");
const resultadoEl = document.getElementById("resultado");

const btnPedir = document.getElementById("btn-pedir");
const btnPlantarse = document.getElementById("btn-plantarse");
const btnNuevo = document.getElementById("btn-nuevo");

// Iniciar juego
inicializarJuego();

btnPedir.addEventListener("click", () => {
  if (!turnoFinalizado) {
    jugador.push(robarCarta());
    actualizarPantalla();
    verificarEstado();
  }
});

btnPlantarse.addEventListener("click", () => {
  turnoFinalizado = true;
  turnoCrupier();
});

btnNuevo.addEventListener("click", () => {
  reiniciarJuego();
});

function inicializarJuego() {
  mazo = crearMazo();
  jugador = [robarCarta(), robarCarta()];
  crupier = [robarCarta()];
  actualizarPantalla();
}

function crearMazo() {
  const nuevoMazo = [];
  for (let palo of palos) {
    for (let carta of cartas) {
      nuevoMazo.push(`${carta}${palo}`);
    }
  }
  return nuevoMazo.sort(() => Math.random() - 0.5);
}

function robarCarta() {
  return mazo.pop();
}

function calcularPuntos(mano) {
  let puntos = 0;
  let ases = 0;

  for (let carta of mano) {
    let valor = carta.slice(0, -1); // quitar el palo
    if (["J", "Q", "K"].includes(valor)) {
      puntos += 10;
    } else if (valor === "A") {
      puntos += 11;
      ases++;
    } else {
      puntos += parseInt(valor);
    }
  }

  while (puntos > 21 && ases > 0) {
    puntos -= 10;
    ases--;
  }

  return puntos;
}

function actualizarPantalla() {
  jugadorCartasEl.innerHTML = "";
  crupierCartasEl.innerHTML = "";

  jugador.forEach((carta) => {
    const cartaEl = document.createElement("div");
    cartaEl.className = "card";
    cartaEl.textContent = carta;
    jugadorCartasEl.appendChild(cartaEl);
  });

  crupier.forEach((carta) => {
    const cartaEl = document.createElement("div");
    cartaEl.className = "card";
    cartaEl.textContent = carta;
    crupierCartasEl.appendChild(cartaEl);
  });

  jugadorPuntosEl.textContent = calcularPuntos(jugador);
  crupierPuntosEl.textContent = calcularPuntos(crupier);
}

function verificarEstado() {
  const puntos = calcularPuntos(jugador);
  if (puntos > 21) {
    resultadoEl.textContent = "¡Te pasaste! Pierdes.";
    turnoFinalizado = true;
    desactivarBotones();
  }
}

function turnoCrupier() {
  while (calcularPuntos(crupier) < 17) {
    crupier.push(robarCarta());
  }

  actualizarPantalla();
  evaluarGanador();
}

function evaluarGanador() {
  const puntosJugador = calcularPuntos(jugador);
  const puntosCrupier = calcularPuntos(crupier);

  if (puntosCrupier > 21 || puntosJugador > puntosCrupier) {
    resultadoEl.textContent = "¡Ganaste!";
  } else if (puntosJugador === puntosCrupier) {
    resultadoEl.textContent = "Empate.";
  } else {
    resultadoEl.textContent = "Perdiste.";
  }

  desactivarBotones();
}

function desactivarBotones() {
  btnPedir.disabled = true;
  btnPlantarse.disabled = true;
}

function reiniciarJuego() {
  jugador = [];
  crupier = [];
  turnoFinalizado = false;
  resultadoEl.textContent = "";
  btnPedir.disabled = false;
  btnPlantarse.disabled = false;
  inicializarJuego();
}

const pantallaInicio = document.getElementById("pantalla-inicio");
const juegoEl = document.getElementById("juego");
const btnJugar = document.getElementById("btn-jugar");

btnJugar.addEventListener("click", () => {
  pantallaInicio.style.display = "none";
  juegoEl.style.display = "block";
});
