import { useMemo, useState } from "react";
import {
  Checkbox,
  Icon,
  Input,
  Pagination,
  SegmentedControl,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableToolbar,
} from "@tuya-ui/components";

export const meta = {
  title: "Integración completa",
  description:
    "TableToolbar (búsqueda + densidad) + TableHead ordenable + selección con Checkbox + Pagination, todo controlado por el consumidor.",
  caption: "Table sigue sin conocer la forma de los datos: orden, filtro, selección y paginación viven acá",
};

const ROWS = [
  { id: "julian", nombre: "Julián Pérez", celula: "Backend Platform", fte: 1.0 },
  { id: "maria", nombre: "María González", celula: "Backend Platform", fte: 1.1 },
  { id: "laura", nombre: "Laura Ruiz", celula: "Canales Digitales", fte: 0.8 },
  { id: "carlos", nombre: "Carlos Mora", celula: "Core Bancario", fte: 1.0 },
  { id: "sofia", nombre: "Sofía Vargas", celula: "Seguridad", fte: 0.9 },
];

const DENSITY_OPTIONS = [
  { value: "comfortable", label: "Cómoda", icon: <Icon name="density-comfortable" size={16} /> },
  { value: "compact", label: "Compacta", icon: <Icon name="density-compact" size={16} /> },
];

const PAGE_SIZE = 3;

export default function Example() {
  const [search, setSearch] = useState("");
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [selected, setSelected] = useState<string[]>([]);
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () => ROWS.filter((row) => row.nombre.toLowerCase().includes(search.toLowerCase())),
    [search],
  );

  const sorted = useMemo(() => {
    const copy = [...filtered];
    copy.sort((a, b) =>
      sortDirection === "asc" ? a.nombre.localeCompare(b.nombre) : b.nombre.localeCompare(a.nombre),
    );
    return copy;
  }, [filtered, sortDirection]);

  const pageCount = Math.max(Math.ceil(sorted.length / PAGE_SIZE), 1);
  const currentPage = Math.min(page, pageCount);
  const pageRows = sorted.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const allOnPageSelected = pageRows.length > 0 && pageRows.every((row) => selected.includes(row.id));
  const someOnPageSelected = pageRows.some((row) => selected.includes(row.id)) && !allOnPageSelected;
  const selectedInView = sorted.filter((row) => selected.includes(row.id));

  return (
    <div className="w-full">
      <TableToolbar>
        <Input
          placeholder="Buscar capacidad…"
          className="min-w-[200px]"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(1);
          }}
        />
        <div className="ml-auto flex items-center gap-2">
          <span className="text-body-sm text-neutral-subtle">Densidad</span>
          <SegmentedControl
            label="Densidad"
            options={DENSITY_OPTIONS}
            value={density}
            onValueChange={(value) => setDensity(value as "comfortable" | "compact")}
          />
        </div>
      </TableToolbar>

      <Table density={density}>
        <TableHeader>
          <TableRow>
            <TableHead className="w-10">
              <Checkbox
                aria-label="Seleccionar todas"
                checked={allOnPageSelected}
                indeterminate={someOnPageSelected}
                onChange={(event) => {
                  const pageIds = pageRows.map((row) => row.id);
                  setSelected((current) =>
                    event.target.checked
                      ? Array.from(new Set([...current, ...pageIds]))
                      : current.filter((id) => !pageIds.includes(id)),
                  );
                }}
              />
            </TableHead>
            <TableHead
              sortDirection={sortDirection}
              onSort={() => setSortDirection((current) => (current === "asc" ? "desc" : "asc"))}
            >
              Capacidad
            </TableHead>
            <TableHead>Célula</TableHead>
            <TableHead className="text-right">FTE</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pageRows.map((row) => (
            <TableRow key={row.id}>
              <TableCell>
                <Checkbox
                  aria-label={`Seleccionar ${row.nombre}`}
                  checked={selected.includes(row.id)}
                  onChange={(event) =>
                    setSelected((current) =>
                      event.target.checked
                        ? [...current, row.id]
                        : current.filter((id) => id !== row.id),
                    )
                  }
                />
              </TableCell>
              <TableCell>{row.nombre}</TableCell>
              <TableCell>{row.celula}</TableCell>
              <TableCell className="text-right tabular-nums">{row.fte.toFixed(1)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="mt-3 flex items-center justify-between">
        <span className="text-body-sm text-neutral-subtle">
          {selectedInView.length} seleccionada{selectedInView.length === 1 ? "" : "s"} de {sorted.length}
        </span>
        <Pagination page={currentPage} pageCount={pageCount} onPageChange={setPage} />
      </div>
    </div>
  );
}
