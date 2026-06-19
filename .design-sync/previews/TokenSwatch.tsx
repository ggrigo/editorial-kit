import React from "react";
import { TokenSwatch } from "@ggrigo/editorial-kit";

export function Palette() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 150px)", gap: "0.9rem" }}>
      <TokenSwatch name="paper" light="#f4eee2" dark="#161410" />
      <TokenSwatch name="ink" light="#2a2620" dark="#efe8da" />
      <TokenSwatch name="accent" light="#d3a23f" dark="#a9801f" />
      <TokenSwatch name="ribbon" light="#c0412b" dark="#df6a50" />
    </div>
  );
}

export function Single() {
  return <TokenSwatch name="accent · body" light="#d3a23f" dark="#a9801f" style={{ width: 150 }} />;
}
