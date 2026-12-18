import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const projectDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

await build({
  configFile: false,
  root: projectDir,
  plugins: [
    {
      name: "figma-asset-resolver",
      resolveId(id) {
        if (id.startsWith("figma:asset/")) {
          return path.resolve(projectDir, "src/assets", id.replace("figma:asset/", ""));
        }
      },
    },
    react(),
    tailwindcss(),
  ],
  resolve: { alias: { "@": path.resolve(projectDir, "src") } },
  assetsInclude: ["**/*.svg", "**/*.csv"],
});
