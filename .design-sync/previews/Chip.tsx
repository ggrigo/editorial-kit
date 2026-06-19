import React from "react";
import { Chip } from "@ggrigo/editorial-kit";

export function Ink() {
  return <Chip>Model — Warm '26 · made on paper</Chip>;
}

export function Accent() {
  return <Chip tone="accent">No. SF-26</Chip>;
}

export function Row() {
  return (
    <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
      <Chip>Warm '26</Chip>
      <Chip tone="accent">No. SF-26</Chip>
      <Chip tone="muted">paper</Chip>
    </div>
  );
}
