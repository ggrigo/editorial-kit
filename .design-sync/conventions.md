# Editorial Kit — building with it

A warm, hand-typed design system after a mid-century Olympia portable typewriter:
paper & charcoal, a painted-steel body, a black-and-red ribbon. Import the
stylesheet once, then build with the components below.

## Setup & wrapping

- Import the stylesheet once at your app root: `import "@ggrigo/editorial-kit/styles.css";`
- Components are **fully styled in light / ochre without any provider** — the default
  tokens live at `:root`. You only need `ThemeProvider` to enable **dark mode** and to
  switch the **colourway** (ochre / olive / slate / plum):

  ```tsx
  <ThemeProvider pref="auto" colorway="ochre"> … </ThemeProvider>
  ```

  `pref` is `auto | light | dark` (`auto` follows the system). Place `<ThemeToggle />`
  and `<ColorwaySwitcher />` anywhere inside it — they read and write the provider via
  `useTheme()`. Pass `surface` to paint the full editorial canvas (page background +
  padding) on the wrapper.

## The styling idiom — props + tokens, never utility classes

This kit exposes **no utility-class vocabulary**. Style in exactly two ways:

1. **Component props carry the design language** — `variant`, `size`, `font`, `tone`,
   `italic`, `muted`. e.g. `<Button variant="secondary" size="sm">`,
   `<Text font="mono" muted>`, `<Heading size="display" italic>`.
2. **For your own layout glue, reference the `--ek-*` CSS custom properties** — never
   hard-code hexes (the accent tokens recolour with the active colourway):
   - Surfaces: `--ek-canvas` (page), `--ek-paper`, `--ek-card`, `--ek-frame` (the dark machine body)
   - Text: `--ek-ink`, `--ek-muted`, `--ek-cream` (text on the dark frame)
   - Accent (theme- + colourway-aware): `--ek-accent` (fill), `--ek-accent-ink` (readable ink)
   - The motif: `--ek-ribbon` (red), `--ek-ribbon-black`; borders `--ek-line`
   - Type: `--ek-font-display` (Newsreader), `--ek-font-mono` (Courier Prime),
     `--ek-font-sans` (IBM Plex Sans), `--ek-font-stamp` (Special Elite)
   - Radii: `--ek-radius-sm`, `--ek-radius`, `--ek-radius-lg`

## Where the truth lives

- The full token + class source is the bound `styles.css` and its `@import` of
  `_ds_bundle.css` — read it before styling.
- Each component's API and usage is in its `<Name>.d.ts` and `<Name>.prompt.md`.

## Components

- **Surfaces & type:** `Card` (variant: `default | lined | frame`), `Heading`, `Text`,
  `Eyebrow`, `Chip`, `Nameplate`.
- **Actions & marks:** `Button` (`primary | secondary | ribbon`), `Stamp` (a DRAFT-style
  overprint), `RibbonRule` (the recurring black-and-red divider).
- **The machine:** `Keycap`, `ThemeToggle`, `ColorwaySwitcher`, `Swatch`, `TokenSwatch`.
- **Theme:** `ThemeProvider`, `useTheme`.

## One idiomatic example

```tsx
import { ThemeProvider, Card, Eyebrow, Heading, Text, Button } from "@ggrigo/editorial-kit";
import "@ggrigo/editorial-kit/styles.css";

<ThemeProvider colorway="ochre">
  <Card style={{ maxWidth: "32rem", display: "grid", gap: "var(--ek-radius)" }}>
    <Eyebrow>// field manual</Eyebrow>
    <Heading size="lg" italic>A knowledge worker now costs a salary in tokens.</Heading>
    <Text font="mono" muted>Set like a typed page — every glyph the same width.</Text>
    <Button variant="primary">Read piece</Button>
  </Card>
</ThemeProvider>
```
