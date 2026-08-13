import { useState } from "react";
import { Icon, Input, SegmentedControl, TableToolbar } from "@tuya-ui/components";

export const meta = {
  title: "Búsqueda y densidad",
  description: "TableToolbar solo aporta el layout; búsqueda y densidad son Input y SegmentedControl sin modificar.",
  caption: "search a la izquierda, densidad (con icono) empujada a la derecha con ml-auto",
};

const DENSITY_OPTIONS = [
  { value: "comfortable", label: "Cómoda", icon: <Icon name="density-comfortable" size={16} /> },
  { value: "compact", label: "Compacta", icon: <Icon name="density-compact" size={16} /> },
];

export default function Example() {
  const [density, setDensity] = useState("comfortable");

  return (
    <TableToolbar className="w-full max-w-2xl">
      <Input placeholder="Buscar capacidad…" className="min-w-[200px]" />
      <div className="ml-auto flex items-center gap-2">
        <span className="text-body-sm text-neutral-subtle">Densidad</span>
        <SegmentedControl
          label="Densidad"
          options={DENSITY_OPTIONS}
          value={density}
          onValueChange={setDensity}
        />
      </div>
    </TableToolbar>
  );
}
