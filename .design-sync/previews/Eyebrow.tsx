import React from "react";
import { Eyebrow } from "@ggrigo/editorial-kit";

export function Accent() {
  return <Eyebrow>// design system · field manual</Eyebrow>;
}

export function Muted() {
  return <Eyebrow tone="muted">Palette · light / dark</Eyebrow>;
}

export function Stacked() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}>
      <Eyebrow>// design system · field manual</Eyebrow>
      <Eyebrow tone="muted">Palette · light / dark</Eyebrow>
      <Eyebrow tone="ink">Theme</Eyebrow>
    </div>
  );
}
