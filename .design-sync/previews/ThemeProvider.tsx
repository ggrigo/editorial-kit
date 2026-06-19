import React from "react";
import {
  ThemeProvider,
  Card,
  Heading,
  Text,
  Button,
  ThemeToggle,
  ColorwaySwitcher,
} from "@ggrigo/editorial-kit";

export function LightOchre() {
  return (
    <ThemeProvider pref="light" colorway="ochre">
      <Card style={{ maxWidth: 320 }}>
        <Heading level={3} size="sm">
          Light · Ochre
        </Heading>
        <Text font="mono" size="sm" muted style={{ marginTop: "0.4rem" }}>
          Theme + colourway applied to the whole subtree.
        </Text>
        <div style={{ marginTop: "0.8rem" }}>
          <Button size="sm">Read piece</Button>
        </div>
      </Card>
    </ThemeProvider>
  );
}

export function DarkPlum() {
  return (
    <ThemeProvider pref="dark" colorway="plum">
      <Card style={{ maxWidth: 320 }}>
        <Heading level={3} size="sm">
          Dark · Plum
        </Heading>
        <Text font="mono" size="sm" muted style={{ marginTop: "0.4rem" }}>
          The same subtree, re-themed by the provider.
        </Text>
        <div style={{ marginTop: "0.8rem" }}>
          <Button size="sm">Read piece</Button>
        </div>
      </Card>
    </ThemeProvider>
  );
}

export function Controls() {
  return (
    <ThemeProvider colorway="slate">
      <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}>
        <ThemeToggle />
        <ColorwaySwitcher />
      </div>
    </ThemeProvider>
  );
}
