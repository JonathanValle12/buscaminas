# Buscaminas

![Buscaminas](img/miniatura-buscaminas.png)

El clásico Buscaminas hecho con **JavaScript puro**, HTML y CSS, sin frameworks. Se juega en el navegador, con un tablero configurable, sistema de puntuación y una tabla de récords que se guarda en el navegador.

## Características

- **Tamaño personalizable:** eliges ancho, alto y número de minas, o usas uno de los 5 presets (9x9 con 10 o 35 minas, 16x16 con 99 y 30x16 con 99 o 170).
- **Primera casilla segura:** las minas se colocan después del primer clic, así que nunca pierdes en la primera jugada.
- **Destape en cadena:** al destapar una casilla sin minas alrededor se abren automáticamente las vecinas.
- **Banderas** para marcar las minas, con un contador de banderas restantes.
- **Puntuación y cronómetro** en directo durante la partida.
- **Tabla de récords** con nombre, puntos y tiempo, guardada en el navegador y ordenada por puntuación. Se pueden borrar las entradas.
- **Diseño adaptable** a pantallas pequeñas.

## Cómo se juega

| Acción | Cómo |
| --- | --- |
| Empezar una partida | Configura el tablero y pulsa **Iniciar** |
| Destapar una casilla | Clic izquierdo |
| Poner o quitar una bandera | Clic derecho |
| Cancelar la partida | Botón **↻** |

Ganas al destapar todas las casillas que no tienen mina. Pierdes si pisas una mina o si te quedas sin puntos.

## Puntuación

| Evento | Puntos |
| --- | --- |
| Empiezas la partida | 100 |
| Destapar una casilla sin mina | +10 |
| Bandera en una mina | +5 |
| Bandera en una casilla sin mina | -5 |
| Cada segundo que pasa | -2 |

Al llegar a 0 puntos se acaba la partida. Cuando termina, puedes guardar tu récord escribiendo un nombre de 3 a 20 letras.

## Cómo ejecutarlo

El proyecto usa módulos de JavaScript, así que **no funciona abriendo `index.html` con doble clic**. Necesita un servidor local.

La forma más fácil es usar la extensión **Live Server** de VS Code: haz clic derecho en `index.html` y elige *Open with Live Server*.

Si no usas VS Code, puedes arrancar un servidor desde la carpeta del proyecto con cualquiera de estos comandos:

```bash
# Con Node
npx serve

# o con Python
python3 -m http.server 8000
```

Después abre en el navegador la dirección que te indique el servidor (la verás en la terminal o se abrirá sola).

## Estructura

```
.
├── index.html
├── css/
│   └── style.css      Estilos y diseño adaptable
├── img/
│   └── miniatura-buscaminas.png
└── js/
    ├── main.js        Punto de entrada: conecta los botones
    ├── game.js        Lógica del juego: destapar, banderas, puntos y fin de partida
    ├── tablero.js     Dibuja el tablero y los presets de tamaño
    ├── minas.js       Coloca las minas y cuenta las de alrededor
    ├── score.js       Tabla de récords y localStorage
    ├── popups.js      Ventana de fin de partida
    └── globals.js     Estado compartido del juego
```

## Datos guardados

Los récords se guardan en `localStorage`, en una clave llamada `lista`, como un array de objetos:

```json
[
  { "user": "Juan", "puntuar": 480, "tiempo": "0h 1m 12s", "victoria": true }
]
```

Para borrarlos todos, ejecuta `localStorage.removeItem('lista')` en la consola del navegador.

## Tecnologías

JavaScript (módulos ES), HTML5, CSS3 y [Font Awesome](https://fontawesome.com/) para los iconos.