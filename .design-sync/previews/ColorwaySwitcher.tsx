import React from "react";
import { ColorwaySwitcher } from "@ggrigo/editorial-kit";

// Provider-wrapped automatically; selecting a swatch recolours the subtree's accents.
export function Default() {
  return <ColorwaySwitcher />;
}
