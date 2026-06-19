import React from "react";
import { cx } from "../cx";
import { Swatch } from "./Swatch";
import { useTheme } from "../theme/ThemeProvider";
import { COLORWAYS, COLORWAY_ORDER } from "../theme/tokens";

/** Props for {@link ColorwaySwitcher}. */
export type ColorwaySwitcherProps = React.HTMLAttributes<HTMLDivElement>;

/** The live colourway picker — four swatches (Ochre / Olive / Slate / Plum) in a
 *  cream panel. Reads and writes the surrounding {@link ThemeProvider}; selecting
 *  one recolours every accent in the subtree. */
export function ColorwaySwitcher({ className, ...rest }: ColorwaySwitcherProps) {
  const { colorway, setColorway, resolvedDark } = useTheme();
  return (
    <div className={cx("ek-colorway", className)} role="group" aria-label="Colourway" {...rest}>
      {COLORWAY_ORDER.map((name) => {
        const cw = COLORWAYS[name];
        return (
          <Swatch
            key={name}
            color={resolvedDark ? cw.fillD : cw.fillL}
            active={colorway === name}
            aria-label={name}
            aria-pressed={colorway === name}
            onClick={() => setColorway(name)}
          />
        );
      })}
    </div>
  );
}
