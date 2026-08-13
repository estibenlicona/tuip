import { useState } from "react";
import type { ComponentStatus } from "../data/registry";

const STATUS_CLASSES: Record<ComponentStatus, string> = {
  stable: "bg-success-subtle text-success-bold",
  beta: "bg-warning-subtle text-warning-bold",
};

/** The install command, copyable without leaving the page. */
function CommandChip({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="flex items-center gap-2.5 rounded-control bg-neutral-inverse px-3.5 py-1.5 font-mono text-body-sm text-neutral-inverse">
      <code className="whitespace-pre">{command}</code>
      <button
        type="button"
        onClick={copy}
        className="border-l border-white/25 pl-2.5 text-neutral-inverse/70 hover:text-neutral-inverse"
      >
        {copied ? "copiado ✓" : "copiar"}
      </button>
    </div>
  );
}

export function ComponentChips({
  command,
  status,
}: {
  command: string;
  status: ComponentStatus | null;
}) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-2.5">
      <CommandChip command={command} />
      {status && (
        <span
          className={`rounded-control px-2.5 py-1.5 font-mono text-body-sm ${STATUS_CLASSES[status]}`}
        >
          {status}
        </span>
      )}
    </div>
  );
}
