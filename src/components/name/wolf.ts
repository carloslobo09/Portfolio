/*
 * El lobo que aulla antes del apellido, dibujado con caracteres.
 * En cada cuadro la cabeza se dibuja en la pose que toca sobre un lienzo
 * diminuto, de un pixel por caracter, y esa imagen se pasa a letras: adentro
 * del lobo caen columnas de codigo y el aullido sale como ondas de ceros y
 * unos. Los tiempos van en milisegundos desde que arranca la entrada.
 */

export const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&<>/=+*";

export const WOLF_ENTERS = 460;
export const HOWL_STARTS = 900;
export const HOWL_ENDS = 2400;
export const WOLF_GONE = HOWL_ENDS + 560;

// La cabeza en dos piezas: el cuerpo y la mandibula, que gira para abrir la
// boca. El busto sigue por debajo del recuadro para que la base quede recta
// cuando la cabeza se inclina.
const BODY =
  "M134.3 30.4 Q142.5 23.5 146.5 31.5 L148.7 39.5 L130.3 82.2 L144.3 99.3 L152 110 L140 116 Q134 150 150 180 L158 196 L146 200 L152 220 L160 252 L18 252 L30 220 L40 204 L24 198 L48 172 L32 164 L54 144 L42 134 L58 124 L67.4 111.2 L38 83.7 L62 85 L54 66 L80 79 Q92 70 102.7 69.7 Z";
const JAW =
  "M124 92 L130.3 82.2 L166.8 57.6 Q172.5 58 170.7 67 L144.3 99.3 L132 104 Z";
const BOX = { x: 20, y: 4, width: 200, height: 216 };
const NECK = { x: 92, y: 218 };
const HINGE = { x: 131, y: 85 };
const MOUTH = { x: 152, y: 50 };
const EYE = { x: 107, y: 90 };

type Grid = {
  rows: number;
  columns: number;
  rowHeight: number;
  columnWidth: number;
  height: number;
  ratio: number;
  font: string;
  wolfColumns: number;
  ink: string;
  glint: string;
  lanes: Float32Array;
};

export type Wolf = {
  resize: () => void;
  draw: (time: number) => void;
  dispose: () => void;
};

function radians(degrees: number) {
  return (degrees * Math.PI) / 180;
}

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}

function smooth(value: number) {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
}

function easeOut(value: number) {
  return 1 - (1 - clamp(value)) ** 3;
}

// Ruido estable: el mismo resultado para la misma celda y el mismo paso.
function noise(a: number, b: number, c: number) {
  let h =
    Math.imul(a + 11, 374761393) ^
    Math.imul(b + 7, 668265263) ^
    Math.imul(c + 3, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1103515245);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

// La pose en cada momento, en grados: cuanto baja la cabeza y cuanto abre la
// boca. Entra con la cabeza baja, toma impulso, la echa hacia atras y aulla
// con un vaiven; al final cierra la boca y vuelve a bajar.
function poseAt(time: number) {
  const howling = time - HOWL_STARTS;
  const leaving = time - HOWL_ENDS;
  let head = 13 + 4 * smooth((howling + 200) / 200);
  let mouth = -32;

  if (howling >= 0) {
    const voice =
      smooth(howling / 300) * (leaving < 0 ? 1 : 1 - smooth(leaving / 160));
    head = 17 - 21 * easeOut(howling / 380);
    mouth = -32 + 32 * easeOut((howling - 60) / 280);
    head += voice * 2.6 * Math.sin((howling / 1100) * Math.PI * 2);
    mouth += voice * 5 * Math.sin((howling / 260) * Math.PI * 2);
  }

  if (leaving >= 0) {
    head += 13 * smooth(leaving / 300);
    mouth -= 32 * smooth(leaving / 200);
  }

  return { head, mouth: Math.max(-32, Math.min(6, mouth)) };
}

export function createWolf(
  canvas: HTMLCanvasElement,
  name: HTMLElement,
): Wolf | null {
  const view = canvas.getContext("2d");
  const buffer = document.createElement("canvas");
  const scene = buffer.getContext("2d", { willReadFrequently: true });
  if (!view || !scene) return null;

  const body = new Path2D(BODY);
  const jaw = new Path2D(JAW);
  let grid: Grid | null = null;

  // La grilla sale del tamano del nombre: el lobo es algo mas alto que un
  // renglon y las ondas tienen lugar para alejarse hacia la derecha.
  function resize() {
    if (!view) return;
    const style = getComputedStyle(name);
    const height = Math.max(Number.parseFloat(style.fontSize) * 1.15, 88);
    const rows = Math.max(16, Math.min(26, Math.round(height / 7.3)));
    const rowHeight = height / rows;
    const font = `${style.fontWeight} ${rowHeight / 0.8}px ${style.fontFamily}`;
    view.font = font;
    const columnWidth = view.measureText("0").width;
    const wolfWidth = (height * BOX.width) / BOX.height;
    const columns = Math.floor(
      Math.min(name.clientWidth, wolfWidth * 3) / columnWidth,
    );
    if (!(columnWidth > 0) || columns < 1) {
      grid = null;
      return;
    }

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const paint = getComputedStyle(canvas);
    canvas.style.width = `${columns * columnWidth}px`;
    canvas.style.height = `${height}px`;
    canvas.width = Math.round(columns * columnWidth * ratio);
    canvas.height = Math.round(height * ratio);
    buffer.width = columns;
    buffer.height = rows;

    grid = {
      rows,
      columns,
      rowHeight,
      columnWidth,
      height,
      ratio,
      font,
      wolfColumns: wolfWidth / columnWidth,
      ink: paint.color,
      glint: paint.getPropertyValue("--wolf-glint").trim() || paint.color,
      lanes: Float32Array.from({ length: columns }, Math.random),
    };
  }

  // Dibuja la escena en el lienzo diminuto: rojo para el lobo, verde para
  // las ondas que salen de la boca.
  function sample(layout: Grid, time: number, head: number, mouth: number) {
    if (!scene) return null;
    const { columns, rows } = layout;
    const scaleX = layout.wolfColumns / BOX.width;
    const scaleY = rows / BOX.height;
    const howling = time - HOWL_STARTS;
    const leaving = time - HOWL_ENDS;

    scene.setTransform(1, 0, 0, 1, 0, 0);
    scene.globalCompositeOperation = "source-over";
    scene.fillStyle = "#000";
    scene.fillRect(0, 0, columns, rows);
    scene.globalCompositeOperation = "lighter";
    scene.setTransform(scaleX, 0, 0, scaleY, -BOX.x * scaleX, -BOX.y * scaleY);

    const reach = columns / scaleX - (MOUTH.x - BOX.x);
    const fade = leaving < 0 ? 1 : 1 - smooth(leaving / 260);
    const voiced = howling - Math.max(0, leaving);
    scene.lineWidth = 9;
    for (let ring = 0; 160 + 210 * ring <= voiced; ring += 1) {
      const age = howling - 160 - 210 * ring;
      const radius = 24 + age * 0.46;
      if (radius >= reach) continue;
      const level = (1 - radius / reach) ** 1.2 * clamp(age / 90) * fade;
      scene.strokeStyle = `rgb(0 ${Math.round(255 * level)} 0)`;
      scene.beginPath();
      scene.arc(MOUTH.x, MOUTH.y, radius, radians(-72), radians(36));
      scene.stroke();
    }

    scene.fillStyle = "#f00";
    scene.translate(NECK.x, NECK.y);
    scene.rotate(radians(head));
    scene.translate(-NECK.x, -NECK.y);
    scene.fill(body);
    scene.translate(HINGE.x, HINGE.y);
    scene.rotate(radians(mouth));
    scene.translate(-HINGE.x, -HINGE.y);
    scene.fill(jaw);

    return scene.getImageData(0, 0, columns, rows).data;
  }

  function wipe() {
    if (!view) return;
    view.setTransform(1, 0, 0, 1, 0, 0);
    view.clearRect(0, 0, canvas.width, canvas.height);
  }

  function draw(time: number) {
    wipe();
    const layout = grid;
    const entered = time - WOLF_ENTERS;
    if (!view || !layout || entered < 0) return;

    const { head, mouth } = poseAt(time);
    const pixels = sample(layout, time, head, mouth);
    if (!pixels) return;

    const { columns, rows, columnWidth, rowHeight, lanes } = layout;
    const leaving = time - HOWL_ENDS;
    const period = rows * 0.9;

    // La celda del ojo sigue a la cabeza y queda vacia.
    const turn = radians(head);
    const eyeX = EYE.x - NECK.x;
    const eyeY = EYE.y - NECK.y;
    const eyeColumn = Math.floor(
      ((NECK.x + eyeX * Math.cos(turn) - eyeY * Math.sin(turn) - BOX.x) /
        BOX.width) *
        layout.wolfColumns,
    );
    const eyeRow = Math.floor(
      ((NECK.y + eyeX * Math.sin(turn) + eyeY * Math.cos(turn) - BOX.y) /
        BOX.height) *
        rows,
    );

    view.setTransform(layout.ratio, 0, 0, layout.ratio, 0, 0);
    view.font = layout.font;
    view.textAlign = "center";
    view.textBaseline = "alphabetic";

    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const at = (row * columns + column) * 4;
        const inside = pixels[at] / 255;
        const wave = pixels[at + 1] / 255;
        let glyph = "";
        let alpha = 0;
        let bright = false;

        if (inside > 0.5) {
          if (column === eyeColumn && row === eyeRow) continue;
          // Las columnas se llenan de arriba hacia abajo, cada una a su
          // ritmo, y al final se vacian en el mismo sentido.
          const lane = lanes[column];
          if (entered < row * (9 + 8 * lane)) continue;
          if (leaving >= row * (5 + 8 * lane)) continue;

          const drop = (time / 1000) * (8 + 9 * lane) + lane * 97;
          const gap = (((drop - row) % period) + period) % period;
          const pass = Math.floor((drop - row) / period);
          glyph = GLYPHS[Math.floor(noise(column, row, pass) * GLYPHS.length)];
          bright = gap < 1;
          alpha = bright ? 1 : Math.max(0.42, 1 - gap / (period * 0.8));
        } else if (wave > 0.15) {
          glyph = noise(column, row, Math.floor(time / 70)) < 0.5 ? "0" : "1";
          bright = wave > 0.7;
          alpha = 0.3 + 0.7 * wave;
        } else {
          continue;
        }

        view.globalAlpha = alpha;
        view.fillStyle = bright ? layout.glint : layout.ink;
        view.fillText(
          glyph,
          (column + 0.5) * columnWidth,
          (row + 0.94) * rowHeight,
        );
      }
    }
    view.globalAlpha = 1;
  }

  // Al terminar el lienzo queda sin tamano: no ocupa lugar ni memoria.
  function dispose() {
    grid = null;
    canvas.width = 0;
    canvas.height = 0;
    canvas.style.width = "0";
    canvas.style.height = "0";
  }

  return { resize, draw, dispose };
}
