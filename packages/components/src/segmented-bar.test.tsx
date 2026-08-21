import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { SegmentedBar } from "./progress";

function segments(container: HTMLElement): HTMLElement[] {
  return Array.from(container.firstElementChild!.children) as HTMLElement[];
}

describe("SegmentedBar — vocabulario de tonos de acento", () => {
  it("un segmento con tone recibe la clase de relleno de acento, no una semántica", () => {
    const { container } = render(
      <SegmentedBar
        segments={[
          { value: 2, tone: "slate", label: "Principiante" },
          { value: 5, tone: "blue", label: "Competente" },
          { value: 7, tone: "teal", label: "Avanzado" },
          { value: 4, tone: "purple", label: "Experto" },
        ]}
      />,
    );

    const drawn = segments(container);
    expect(drawn[0].className).toContain("bg-accent-slate-fill");
    expect(drawn[1].className).toContain("bg-accent-blue-fill");
    // La misma clase que usa LevelMeter — no sólo el mismo matiz — es lo que
    // mantiene barra y medidor del mismo color por construcción.
    expect(drawn[2].className).toContain("bg-accent-teal-fill");
    expect(drawn[3].className).toContain("bg-accent-purple-fill");
    for (const el of drawn) {
      expect(el.className).not.toMatch(/-bold/);
    }
  });

  it("los segmentos con role y con color siguen exactamente como antes", () => {
    const { container } = render(
      <SegmentedBar
        segments={[
          { value: 1, role: "warning", label: "En riesgo" },
          { value: 1, color: "amber", label: "Equipo B" },
        ]}
      />,
    );

    const drawn = segments(container);
    expect(drawn[0].className).toContain("bg-warning-bold");
    expect(drawn[1].className).toContain("bg-warning-bold");
    for (const el of drawn) {
      expect(el.className).not.toMatch(/bg-accent-/);
    }
  });
});
