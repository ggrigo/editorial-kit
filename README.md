# @ggrigo/editorial-kit

The **ggrigo.xyz Editorial Kit** — a warm, hand-typed React design system after a
mid-century **Olympia portable typewriter**. Paper & charcoal, a painted-steel body,
a black-and-red ribbon, and a live colourway switcher (Ochre / Olive / Slate / Plum).

Type: **Newsreader** (editorial display), **Courier Prime** (the typed workhorse),
**Special Elite** (stamps & marginalia), **IBM Plex Sans** (UI sans).

```bash
npm install @ggrigo/editorial-kit
```

```tsx
import { ThemeProvider, Card, Heading, Text, Button } from "@ggrigo/editorial-kit";
import "@ggrigo/editorial-kit/styles.css";

export default function App() {
  return (
    <ThemeProvider colorway="ochre">
      <Card>
        <Heading>Editorial Kit</Heading>
        <Text>A warm, hand-typed system.</Text>
        <Button variant="primary">Read piece</Button>
      </Card>
    </ThemeProvider>
  );
}
```

All design tokens are `--ek-*` CSS custom properties (namespaced to avoid collisions)
and components carry `ek-` prefixed classes. The kit renders fully styled in light /
ochre **without** a provider; `ThemeProvider` adds dark-mode and colourway switching.

See [ggrigo.xyz/design-system](https://ggrigo.xyz/design-system) for the live reference sheet.
