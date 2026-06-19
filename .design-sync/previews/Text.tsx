import React from "react";
import { Text } from "@ggrigo/editorial-kit";

export function Sans() {
  return (
    <Text style={{ maxWidth: 380 }}>
      A reusable design-system reference sheet, set in IBM Plex Sans — the kit's
      UI voice for labels and running interface copy.
    </Text>
  );
}

export function Serif() {
  return (
    <Text font="serif" italic muted size="lg" style={{ maxWidth: 380 }}>
      and 2026 is the most expensive it will ever be.
    </Text>
  );
}

export function Mono() {
  return (
    <Text font="mono" size="sm" style={{ maxWidth: 380 }}>
      The workhorse. Set like a typed page at a steady ten characters to the inch
      — every glyph the same width, no kerning, a generous full stop.
    </Text>
  );
}

export function Muted() {
  return (
    <Text muted style={{ maxWidth: 380 }}>
      Secondary copy in a muted tone, for captions and supporting notes.
    </Text>
  );
}
