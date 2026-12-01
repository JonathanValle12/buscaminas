import Globals from "./globals.js";
import Game2 from "./game.js";

class Minas {

    constructor() {

    }

    // FUNCION PARA GENERAR UNA MATRIZ DE 0 1 DE FORMA ALEATORIA
    inicialitzaMines(nMines, midaX, midaY, filaSegura, columnaSegura) {
        let mines = [];
        let mines2 = nMines;

        // Inicializa la matriz con ceros
        for (let i = 0; i < midaX; i++) {
            let nueva = [];
            for (let j = 0; j < midaY; j++) {
                nueva.push(0);
            }
            mines.push(nueva);
        }

        const filasZona = Math.min(midaX - 1, filaSegura + 1) - Math.max(0, filaSegura - 1) + 1;
        const columnasZona = Math.min(midaY - 1, columnaSegura + 1) - Math.max(0, columnaSegura - 1) + 1;
        const radio = (midaX * midaY - filasZona * columnasZona >= nMines) ? 1 : 0;

        // Insertar minas aleatoriamente
        while (mines2 != 0) {
            let a = Math.floor(Math.random() * midaX);
            let b = Math.floor(Math.random() * midaY);

            // Saltar la zona protegida
            if (Math.abs(a - filaSegura) <= radio && Math.abs(b - columnaSegura) <= radio) continue;

            if (mines[a][b] != 1) {
                mines[a][b] = 1;
                mines2--;
            }
        }
        return mines;
    }

    // FUNCION para contar las minas alrededor de cada casilla vacía
    contarMinas() {
        
        // Matriz de contadores a 0: se crea una sola vez por partida
        Globals.minesVoltant = Globals.mines.map(fila => fila.map(() => 0));

        for (let fila = 0; fila < Globals.inputX; fila++) {
            for (let columna = 0; columna < Globals.inputY; columna++) {
                if (Globals.mines[fila][columna] != 1) {
                    Game2.contarMinasAlrededorCasilla(fila, columna);
                }
            }
        }
    }
}

export default new Minas();