import Globals from "./globals.js";
import Minas from "./minas.js";
import Tablero from "./tablero.js";
import PopUps from './popups.js';
import Score from './score.js';

class Game {
    constructor() {

        const enviarDatos = document.getElementById("submitBtn");
        if (enviarDatos) {
            enviarDatos.addEventListener("click", () => {
                const usuario = document.getElementById("username").value;
                const puntuacion = Globals.punts;
                const time = this.obtenerTiempoFormateado();

                Score.datosGlobales(usuario, puntuacion, time);
            });
        }
    }

    // FUNCION PARA INCREMENTAR EL TIEMPO
    tick() {
        Globals.sec++;
        if (Globals.sec >= 60) {
            Globals.sec = 0;
            Globals.min++;
            if (Globals.min >= 60) {
                Globals.min = 0;
                Globals.hrs++;
            }
        }
    }

    // FUNCION PARA AGREGAR EL CONTADOR DEL TIEMPO
    add() {
        this.tick();
        this.renderTime();


        if (!Globals.finPartida) {
            Globals.punts = Math.max(0, Globals.punts - 2);
            Globals.puntuarG.textContent = Globals.punts;

            if (Globals.punts === 0) {
                this.perderPorPuntuacion();
            }
        }
    }

    perderPorPuntuacion() {
        Globals.finPartida = true;
        Globals.esVictoria = false;
        clearInterval(Globals.t);

        let time = this.obtenerTiempoFormateado();
        PopUps.mostrarModal(Globals.punts, time);

    }

    renderTime() {
        Globals.timer.textContent =
            (Globals.hrs > 9 ? Globals.hrs : "0" + Globals.hrs) + ":" +
            (Globals.min > 9 ? Globals.min : "0" + Globals.min) + ":" +
            (Globals.sec > 9 ? Globals.sec : "0" + Globals.sec);
    }

    resetCount(rellenarMinas) {
        Globals.numBanderas = 0;
        Globals.contadorBanderas.textContent = 0;
        Globals.contadorBanderasRestantes.textContent = rellenarMinas;
    }

    resetcontador() {
        Globals.sec = 0;
        Globals.min = 0;
        Globals.hrs = 0;
        this.renderTime();
    }

    // Tiempo final
    obtenerTiempoFormateado() {
        return `${Globals.hrs}h ${Globals.min}m ${Globals.sec}s`;
    }


    // Funcion para contar las minas de alrededor
    contarMinasAlrededorCasilla(fila, columna) {

        let numeroMinasAlrededor = 0;

        for (let zFila = fila - 1; zFila <= fila + 1; zFila++) {
            for (let zColumna = columna - 1; zColumna <= columna + 1; zColumna++) {

                //si la casilla cae dentro del tablero
                if (zFila > -1 && zFila < Globals.inputX && zColumna > -1 && zColumna < Globals.inputY) {

                    if (Globals.mines[zFila][zColumna] == 1) {
                        numeroMinasAlrededor++;
                    }
                }
            }
        }

        Globals.minesVoltant[fila][columna] = numeroMinasAlrededor;
    }

    // FUNCION PARA DESTAPAR LA CASILLA CLICKEADA
    destapar(miEvento) {
        let td = miEvento.currentTarget;
        let fila = parseInt(td.dataset.fila, 10);
        let columna = parseInt(td.dataset.columna, 10);

        if (!Globals.minasColocadas && !Globals.finPartida && !td.classList.contains("bandera")) {
            this.colocarMinas(fila, columna);
        }

        this.destaparCasilla(fila, columna);

    }

    // Funcion para colocar minas: se llama en el primer clic para que nunca sea una mina
    colocarMinas(fila, columna) {
        Globals.mines = Minas.inicialitzaMines(Globals.rellenarMinas, Globals.inputX, Globals.inputY, fila, columna);
        Minas.contarMinas();
        Globals.minasColocadas = true;
    }

    // FUNCION PARA DESTAPAR LA CASILLA DE ALREDEDOR
    destaparCasilla(fila, columna) {
        if (Globals.finPartida) return;

        //si la casilla esta dentro del tablero
        if (fila > -1 && fila < Globals.inputX &&
            columna > -1 && columna < Globals.inputY) {

            let td = document.querySelector("#x" + fila + "_y" + columna);

            if (!td.classList.contains("destapado")) {

                if (!td.classList.contains("bandera")) {

                    td.classList.add("destapado");

                    let valor = Globals.minesVoltant[fila][columna];
                    td.innerHTML = valor > 0 ? valor : "";
                    td.classList.add("y" + Globals.minesVoltant[fila][columna])

                    // Si no hay minas en esta casilla
                    if (Globals.mines[fila][columna] !== 1) {

                        // Solo suman puntos las casillas que se destapan de verdad
                        Globals.punts += 10;
                        Globals.puntuarG.textContent = Globals.punts;

                        // y tiene 0 minas alrededor, destapamos las casillas contiguas
                        if (Globals.minesVoltant[fila][columna] == 0) {
                            if (valor === 0) {
                                this.destaparCasilla(fila - 1, columna - 1);
                                this.destaparCasilla(fila - 1, columna);
                                this.destaparCasilla(fila - 1, columna + 1);
                                this.destaparCasilla(fila, columna - 1);
                                this.destaparCasilla(fila, columna + 1);
                                this.destaparCasilla(fila + 1, columna - 1);
                                this.destaparCasilla(fila + 1, columna);
                                this.destaparCasilla(fila + 1, columna + 1);
                            }
                        }

                        // Verifica si se ha ganado
                        let totalCasillas = Globals.inputX * Globals.inputY;
                        let totalMinas = Globals.rellenarMinas;
                        let totalCasillasSinMinas = totalCasillas - totalMinas;
                        let casillasDestapadas = document.querySelectorAll(".destapado:not(.bomba)").length;

                        if (casillasDestapadas === totalCasillasSinMinas) {
                            Globals.finPartida = true;
                            Globals.esVictoria = true;
                            clearInterval(Globals.t);

                            let puntuacion = Globals.punts;
                            Globals.puntuarG.textContent = puntuacion;

                            let time = this.obtenerTiempoFormateado();

                            PopUps.mostrarModal(puntuacion, time);
                            console.log("Has ganado");

                        }

                    } else if (Globals.mines[fila][columna] == 1) {

                        td.innerText = '💣';
                        td.classList.add("destapado", "bomba");
                        Globals.finPartida = true;
                        Globals.esVictoria = false;

                        // Revela todas las minas
                        for (let i = 0; i < Globals.inputX; i++) {
                            for (let j = 0; j < Globals.inputY; j++) {

                                // Saltar la casilla que ya explotó (la que se clicó)
                                if (i === fila && j === columna) continue;

                                if (Globals.mines[i][j] === 1) {
                                    let bombaId = document.querySelector(`#x${i}_y${j}`);

                                    if (!bombaId.classList.contains('destapado') && !bombaId.classList.contains('bandera')) {
                                        bombaId.classList.add("destapado", "bomba");
                                        bombaId.innerHTML = '💣';
                                    }
                                }
                            }
                        }

                        clearInterval(Globals.t);

                        let puntuacion = Globals.punts;
                        Globals.puntuarG.textContent = puntuacion;

                        let time = this.obtenerTiempoFormateado();
                        PopUps.mostrarModal(puntuacion, time);
                    }
                }
            }
        }
    }

    // FUNCION PARA BORRAR EL TABLERO
    del() {
        // Reiniciar puntuación y tiempo
        Globals.punts = 0;
        Globals.puntuarG.textContent = Globals.punts;
        Globals.sec = 0;
        Globals.min = 0;
        Globals.hrs = 0;
        this.renderTime();

        // Ocultar elementos del tablero
        Globals.statusPanel.classList.add('hidden');
        Globals.statusGame.style.display = "flex";
        Globals.boardSection.classList.add('hidden');

        let tablaExistente = document.querySelector('#tablero table');
        if (tablaExistente) {
            tablaExistente.remove();
            this.resetCount(Globals.rellenarMinas);
        }

        Globals.finPartida = true;
        clearInterval(Globals.t);
    }

    // FUNCION para añadir o quitar una bandera en una casilla
    anadirBandera(td, rellenarMinas) {
        if (Globals.finPartida) return;

        // Quitar una bandera se puede hacer siempre
        if (td.classList.contains('bandera')) {
            td.classList.remove('bandera');
            td.innerHTML = '';
            td.style.backgroundColor = '';
            Globals.numBanderas--;

            // Se deshacen los puntos que dio (o quitó) al ponerla
            Globals.punts -= Number(td.dataset.puntosBandera);
            delete td.dataset.puntosBandera;

            // Poner una bandera solo si la casilla está tapada y quedan banderas
        } else if (td.classList.length == 0 && Globals.numBanderas < rellenarMinas) {
            td.classList.add('bandera');
            td.innerHTML = '🚩';
            td.style.backgroundColor = 'green';
            Globals.numBanderas++;

            // Antes del primer clic todavía no hay minas: la bandera no suma ni resta
            let puntos = 0;
            if (Globals.minasColocadas) {
                const esMina = Globals.mines[td.dataset.fila][td.dataset.columna] === 1;
                puntos = esMina ? 5 : -5;
            }
            td.dataset.puntosBandera = puntos;
            Globals.punts += puntos;
        }

        Globals.puntuarG.textContent = Globals.punts;
    }

    // FUNCION PARA ACTUALIZAR EL NUMERO DE BANDERAS
    actualizaNumBanderas(rellenarMinas) {
        Globals.contadorBanderas.textContent = Globals.numBanderas;
        Globals.contadorBanderasRestantes.textContent = (rellenarMinas - Globals.numBanderas);
        Globals.contadorTotalBanderas.textContent = rellenarMinas;
    }

    // INICIAR una nueva partida del Buscaminas
    inicialitza() {

        // inputX = filas (campo "Alto"), inputY = columnas (campo "Ancho")
        Globals.inputX = document.getElementById("inputX").valueAsNumber;
        Globals.inputY = document.getElementById("inputY").valueAsNumber;
        Globals.rellenarMinas = document.getElementById("minasC").valueAsNumber;

        // Validar inputs (enteros, y siempre menos minas que casillas)
        if (!Number.isInteger(Globals.inputX) || Globals.inputX <= 0 ||
            !Number.isInteger(Globals.inputY) || Globals.inputY <= 0 ||
            !Number.isInteger(Globals.rellenarMinas) || Globals.rellenarMinas < 0 ||
            Globals.rellenarMinas >= Globals.inputX * Globals.inputY) {
            return;
        }

        // Configurar estado iniciar del juego
        Globals.finPartida = false;
        Globals.esVictoria = false;
        Globals.statusPanel.classList.remove('hidden');
        Globals.statusGame.style.display = "none";
        Globals.boardSection.classList.remove('hidden');

        // Iniciar temporizador
        clearInterval(Globals.t);
        this.resetcontador();
        Globals.t = setInterval(() => this.add(), 1000);

        // Inicializar juego
        Globals.mines = [];
        Globals.minasColocadas = false;
        Tablero.inicialitzaJoc(Globals.inputX, Globals.inputY);
        this.actualizaNumBanderas(Globals.rellenarMinas);

        Globals.punts = 100;
        Globals.puntuarG.textContent = Globals.punts;
    }
}

export default new Game();