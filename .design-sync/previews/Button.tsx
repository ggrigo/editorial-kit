import React from "react";
import { Button } from "@ggrigo/editorial-kit";

export function Primary() {
  return <Button variant="primary">Read piece</Button>;
}

export function Secondary() {
  return <Button variant="secondary">Source</Button>;
}

export function Ribbon() {
  return <Button variant="ribbon">Draft</Button>;
}

export function Pair() {
  return (
    <div style={{ display: "flex", gap: "0.6rem" }}>
      <Button variant="primary">Read piece</Button>
      <Button variant="secondary">Source</Button>
    </div>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  );
}
