import React from "react";
import { Swatch } from "@ggrigo/editorial-kit";

export function Row() {
  return (
    <div style={{ display: "flex", gap: 8 }}>
      <Swatch color="#d3a23f" active aria-label="ochre" />
      <Swatch color="#97a452" aria-label="olive" />
      <Swatch color="#6f93ad" aria-label="slate" />
      <Swatch color="#a97aa6" aria-label="plum" />
    </div>
  );
}

export function Single() {
  return <Swatch color="#c0412b" aria-label="ribbon red" />;
}
