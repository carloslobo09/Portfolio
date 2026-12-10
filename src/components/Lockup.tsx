export type LockupLine = {
  text: string;
  stretch: number;
  track: number;
  inset: number;
};

type LockupProps = {
  lines: LockupLine[];
  em: number;
  animated?: boolean;
  initials?: boolean;
};

/*
 * Bloque de texto justificado con el eje de ancho de la fuente. Por linea:
 * stretch es el ancho de la fuente en porcentaje (el navegador lo aplica en
 * pasos de 0.25), track es el ajuste fino de espaciado en em e inset es el
 * margen propio de la primera letra en em. El ancho total va en em. Todo se
 * mide sobre la tinta real de las letras: si cambia el texto hay que volver
 * a medirlo. El elemento que lo contiene debe llevar la clase "lockup".
 */
export function Lockup({
  lines,
  em,
  animated = false,
  initials = false,
}: LockupProps) {
  const classes = ["lockup-lines"];
  if (animated) classes.push("lockup-animated");
  if (initials) classes.push("lockup-initials");

  return (
    <span
      className={classes.join(" ")}
      style={{ "--lockup-em": em } as React.CSSProperties}
    >
      {lines.map((line, index) => (
        <span
          key={line.text}
          className="lockup-line"
          style={
            {
              "--line-width": `${line.stretch}%`,
              "--line-track": line.track,
              "--line-inset": line.inset,
              "--line-delay": `${index * 70}ms`,
            } as React.CSSProperties
          }
        >
          {line.text}{" "}
        </span>
      ))}
    </span>
  );
}
