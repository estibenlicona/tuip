import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { LevelMeter } from "./level-meter";

function segments(): HTMLElement[] {
  return Array.from(screen.getByRole("meter").children) as HTMLElement[];
}

describe("LevelMeter", () => {
  it("dibuja cuatro segmentos por defecto", () => {
    render(<LevelMeter value={2} tone="blue" label="Nivel" />);

    expect(segments()).toHaveLength(4);
  });

  it("dibuja la cantidad de pasos que se le pida", () => {
    render(<LevelMeter value={2} steps={5} tone="teal" label="Nivel" />);

    expect(segments()).toHaveLength(5);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuemax", "5");
  });

  it("llena los segmentos hasta la posición alcanzada y deja vacíos los demás", () => {
    render(<LevelMeter value={2} tone="purple" label="Nivel" />);
    const drawn = segments();

    expect(drawn[0].className).toContain("bg-accent-purple-fill");
    expect(drawn[1].className).toContain("bg-accent-purple-fill");
    expect(drawn[2].className).not.toContain("bg-accent-purple-fill");
    expect(drawn[3].className).not.toContain("bg-accent-purple-fill");
  });

  it("da a los segmentos vacíos el aro que los sostiene sobre un fondo teñido", () => {
    render(<LevelMeter value={1} tone="slate" label="Nivel" />);
    const empty = segments()[3];

    // El relleno del vacío contra la superficie teñida da ~1.1:1; el aro es lo
    // único que lo distingue, y su contraste se verifica en verify-tokens.ts.
    expect(empty.className).toContain("border-neutral-bold");
  });

  it("reparte el ancho por igual entre los segmentos", () => {
    render(<LevelMeter value={3} tone="blue" label="Nivel" />);

    for (const segment of segments()) {
      expect(segment.className).toContain("flex-1");
    }
  });

  it("recorta un valor fuera del rango en vez de dibujar de más", () => {
    render(<LevelMeter value={9} tone="teal" label="Nivel" />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuenow", "4");

    render(<LevelMeter value={-3} tone="teal" label="Otro" />);
    expect(screen.getByRole("meter", { name: "Otro" })).toHaveAttribute("aria-valuenow", "0");
  });

  it("anuncia la posición y el total, sin depender del color", () => {
    render(<LevelMeter value={3} tone="blue" label="Nivel de dominio" />);
    const meter = screen.getByRole("meter", { name: "Nivel de dominio" });

    expect(meter).toHaveAttribute("aria-valuenow", "3");
    expect(meter).toHaveAttribute("aria-valuemin", "0");
    expect(meter).toHaveAttribute("aria-valuemax", "4");
    expect(meter).toHaveAttribute("aria-valuetext", "3 de 4");
  });
});
