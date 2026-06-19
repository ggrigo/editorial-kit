import React from "react";
import { RibbonRule } from "@ggrigo/editorial-kit";

export function Stripe() {
  return (
    <div style={{ width: 360 }}>
      <RibbonRule stripe />
    </div>
  );
}

export function Plain() {
  return (
    <div style={{ width: 360 }}>
      <RibbonRule />
    </div>
  );
}

export function Labeled() {
  return (
    <div style={{ width: 440 }}>
      <RibbonRule label="// black-and-red ribbon — the recurring motif" />
    </div>
  );
}
