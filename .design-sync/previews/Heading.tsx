import React from "react";
import { Heading } from "@ggrigo/editorial-kit";

export function Display() {
  return (
    <Heading size="display" italic>
      Editorial Kit
    </Heading>
  );
}

export function Italic() {
  return (
    <Heading size="lg" italic style={{ maxWidth: 460 }}>
      A knowledge worker now costs a salary in tokens.
    </Heading>
  );
}

export function Scale() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
      <Heading size="lg">Field manual</Heading>
      <Heading size="md">The machine</Heading>
      <Heading size="sm">Spec plate</Heading>
    </div>
  );
}
