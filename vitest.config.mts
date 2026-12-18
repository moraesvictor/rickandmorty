import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vitest/config";

const root = fileURLToPath(new URL(".", import.meta.url));

const staticImages = (): Plugin => ({
  name: "next-static-images",
  enforce: "pre",
  load(id) {
    const file = id.split("?")[0];
    if (!/\.(png|jpe?g|gif|webp|avif|svg)$/.test(file)) return null;
    const src = `/${path.relative(root, file).split(path.sep).join("/")}`;
    return `export default ${JSON.stringify({ src, width: 24, height: 24 })};`;
  },
});

export default defineConfig({
  plugins: [staticImages(), react()],
  resolve: {
    alias: {
      "@": path.join(root, "src"),
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
    restoreMocks: true,
  },
});
