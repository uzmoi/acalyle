import solid from "@solidjs/vite-plugin";
import wywInJS from "@wyw-in-js/vite";
import { coverageConfigDefaults, defineConfig } from "vitest/config";
import packageJson from "./package.json" with { type: "json" };

export default defineConfig({
  plugins: [
    solid(),
    wywInJS({
      include: ["**/*.{ts,tsx}"],
      sourceMap: true,
      classNameSlug: (hash, title, { name }) =>
        `${title === "className" ? name : title}__${hash}`,
      importOverrides: {
        "@emotion/hash": { unknown: "allow" },
      },
    }),
  ],
  build: {
    target: "esnext",
    sourcemap: true,
    minify: false,
    lib: {
      entry: "src/index.ts",
      fileName: "index",
      cssFileName: "style",
      formats: ["es"],
    },
    rolldownOptions: {
      external: Object.keys(packageJson.dependencies),
    },
  },
  test: {
    environment: "happy-dom",
    setupFiles: ["@testing-library/jest-dom/vitest", "vitest.setup.ts"],
    coverage: {
      include: ["src/**"],
      exclude: [...coverageConfigDefaults.exclude, "**/*.stories.tsx"],
    },
  },
});
