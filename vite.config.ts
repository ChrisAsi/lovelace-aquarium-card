import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: {
        "aquarium-card": "src/index.ts",
      },
      formats: ["es"],
    },
  },
});