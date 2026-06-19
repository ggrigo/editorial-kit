/** The four mid-century colourways. Each carries the accent fill + ink in both
 *  light (`*L`) and dark (`*D`) variants — the typewriter's two-colour ribbon idea
 *  generalised to the accent. `fill` is the painted-body colour, `ink` the readable
 *  text/icon shade of the same hue. */
export interface ColorwayValue {
  /** accent fill, light theme */
  fillL: string;
  /** accent fill, dark theme */
  fillD: string;
  /** accent ink, light theme */
  inkL: string;
  /** accent ink, dark theme */
  inkD: string;
}

/** Named colourway keys. `ochre` is the default. */
export type Colorway = "ochre" | "olive" | "slate" | "plum";

/** Theme preference: follow the system, or pin light / dark. */
export type ThemePref = "auto" | "light" | "dark";

/** The colourway lookup table — muted mid-century hues that sit beside the
 *  charcoal/cream and the black-and-red ribbon without clashing. */
export const COLORWAYS: Record<Colorway, ColorwayValue> = {
  ochre: { fillL: "#d3a23f", fillD: "#a9801f", inkL: "#936713", inkD: "#dfa843" },
  olive: { fillL: "#97a452", fillD: "#6e7b36", inkL: "#5d6a26", inkD: "#abb863" },
  slate: { fillL: "#6f93ad", fillD: "#4d6c84", inkL: "#3d6178", inkD: "#88aac3" },
  plum: { fillL: "#a97aa6", fillD: "#7d5079", inkL: "#7a4a76", inkD: "#c49bc0" },
};

/** Ordered list of colourways for switchers. */
export const COLORWAY_ORDER: Colorway[] = ["ochre", "olive", "slate", "plum"];
