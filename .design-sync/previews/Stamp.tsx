import React from "react";
import { Stamp } from "@ggrigo/editorial-kit";

export function Draft() {
  return <Stamp>DRAFT</Stamp>;
}

export function FileCopy() {
  return (
    <Stamp tone="ink" upright>
      FILE COPY
    </Stamp>
  );
}

export function Pair() {
  return (
    <div style={{ display: "flex", gap: "1.2rem", alignItems: "center" }}>
      <Stamp>DRAFT</Stamp>
      <Stamp tone="ink">PROOF</Stamp>
    </div>
  );
}
