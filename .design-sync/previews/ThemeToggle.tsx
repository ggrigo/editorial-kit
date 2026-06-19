import React from "react";
import { ThemeToggle } from "@ggrigo/editorial-kit";

// Provider-wrapped automatically (cfg.provider = ThemeProvider), so the toggle
// has live context and shows its pressed-in active key.
export function Default() {
  return <ThemeToggle />;
}
