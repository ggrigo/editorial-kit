import React from "react";
import { Keycap } from "@ggrigo/editorial-kit";

export function Letters() {
  return (
    <div style={{ display: "flex", gap: 8 }}>
      {["Q", "W", "E", "R", "T", "Y"].map((k) => (
        <Keycap key={k}>{k}</Keycap>
      ))}
    </div>
  );
}

export function MarginRelease() {
  return (
    <div style={{ display: "flex", gap: 8 }}>
      <Keycap dotted tone="accent" aria-label="margin release" />
      <Keycap>A</Keycap>
      <Keycap>S</Keycap>
      <Keycap>D</Keycap>
      <Keycap>F</Keycap>
    </div>
  );
}

export function States() {
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <Keycap pressed>↵</Keycap>
      <Keycap>K</Keycap>
      <Keycap size="sm">x</Keycap>
      <Keycap size="lg">⏎</Keycap>
    </div>
  );
}
