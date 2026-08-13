import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      // Components under packages/components import their internal
      // dependencies as if they were already copied into a consumer app's own
      // src — "@/lib/cn", "@/icons/paths". Point those at the real sources so
      // the docs site can render the components unbuilt.
      {
        find: "@/lib/cn",
        replacement: fileURLToPath(
          new URL("../../packages/components/src/lib/cn.ts", import.meta.url),
        ),
      },
      {
        find: "@/icons/paths",
        replacement: fileURLToPath(
          new URL("../../packages/components/src/icons/paths.ts", import.meta.url),
        ),
      },
      {
        find: "@",
        replacement: fileURLToPath(new URL("./src", import.meta.url)),
      },
    ],
  },
});
