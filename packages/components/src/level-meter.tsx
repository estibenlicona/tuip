import { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import type { AccentTone } from "@/lib/accent-tone";

/**
 * Igual que en `card.tsx`: escrito completo porque Tailwind genera la clase
 * sólo si encuentra el nombre entero en el código.
 */
const filledClasses: Record<AccentTone, string> = {
  slate: "bg-accent-slate-fill",
  blue: "bg-accent-blue-fill",
  teal: "bg-accent-teal-fill",
  purple: "bg-accent-purple-fill",
};

export interface LevelMeterProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Posición alcanzada dentro de la escala. Se recorta al rango `0..steps`. */
  value: number;
  /**
   * Cantidad de pasos de la escala. Cuatro por defecto, que es la escala más
   * común del sistema; una de cinco pasos se pide acá y no bifurcando el
   * componente.
   */
  steps?: number;
  /**
   * Matiz de los segmentos llenos. Los vacíos no lo usan: son la superficie
   * neutra con su aro, para que se lean igual sobre cualquier fondo del sistema.
   */
  tone: AccentTone;
  /**
   * Nombre accesible del medidor. Sin él, el valor se anuncia sin decir de qué
   * escala es — pásalo salvo que el contenedor ya lo nombre.
   */
  label?: string;
}

/**
 * El medidor de una escala ordinal cerrada: tantos segmentos como pasos tenga
 * la escala, todos del mismo ancho, llenos hasta la posición alcanzada.
 *
 * Es la pieza opuesta a `SegmentedBar`, y conviene no confundirlas. Allá los
 * segmentos son desiguales porque su ancho *es* el dato: reparten un total
 * entre categorías. Acá son iguales a propósito, porque el dato no es el ancho
 * sino cuántos están llenos — y un segmento más ancho que otro sugeriría que
 * un paso de la escala vale más que el siguiente, que es justo lo que una
 * escala ordinal no dice.
 *
 * Los vacíos llevan aro y no relleno, y es lo único que los hace visibles: su
 * relleno es la misma superficie neutra que tienen debajo, así que sin trazo no
 * habría nada que ver. El aro es el borde neutro fuerte, que ya cambia solo
 * entre temas y llega a 4:1 o más contra las cuatro superficies donde el
 * medidor puede caer.
 */
export function LevelMeter({
  value,
  steps = 4,
  tone,
  label,
  className,
  ...props
}: LevelMeterProps) {
  const total = Math.max(1, Math.trunc(steps));
  const filled = Math.min(Math.max(Math.trunc(value), 0), total);

  return (
    <div
      // `meter` y no `progressbar`: esto no avanza hacia una meta, es una
      // posición dentro de un rango conocido. `aria-valuetext` va igual, para
      // que la lectura sea "3 de 4" y no un número suelto donde el rol no
      // termine de mapearse.
      role="meter"
      aria-label={label}
      aria-valuenow={filled}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuetext={`${filled} de ${total}`}
      className={cn("flex w-full gap-hug", className)}
      {...props}
    >
      {Array.from({ length: total }, (_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className={cn(
            "h-1.5 flex-1 rounded-pill",
            index < filled
              ? filledClasses[tone]
              : "border-default border-neutral-bold bg-neutral-default",
          )}
        />
      ))}
    </div>
  );
}
