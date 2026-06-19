import { defineConfig } from "tsup";

// Emits dist/index.mjs (ESM IIFE-able by the design-sync converter) + dist/index.d.ts
// (the prop contracts the design agent codes against). React stays external — the
// converter provides it from _vendor/ at render time. styles.css + fonts/ live at the
// package root and ship as-is (referenced via cfg.cssEntry), so no asset copy step.
export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  dts: true,
  clean: true,
  sourcemap: false,
  external: ["react", "react-dom", "react/jsx-runtime"],
  outExtension: () => ({ js: ".mjs" }),
});
