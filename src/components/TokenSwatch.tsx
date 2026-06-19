import React from "react";
import { cx } from "../cx";

/** Props for {@link TokenSwatch}. */
export interface TokenSwatchProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Token name, e.g. `paper`. */
  name: string;
  /** Light-theme value (the large block). */
  light: string;
  /** Dark-theme value (the corner chip). */
  dark: string;
}

const hex = (v: string) => v.replace(/^#/, "");

/** A palette token card: a large block of the light value with the dark value
 *  pinned in the corner, and both hexes labelled below. The unit a colour
 *  specimen grid is built from. */
export function TokenSwatch({ name, light, dark, className, ...rest }: TokenSwatchProps) {
  return (
    <div className={cx("ek-token", className)} {...rest}>
      <div className="ek-token__block" style={{ background: light }} />
      <div className="ek-token__chip" style={{ background: dark }} />
      <div className="ek-token__label">
        <div className="ek-token__name">{name}</div>
        <div className="ek-token__hex">
          {hex(light)} · {hex(dark)}
        </div>
      </div>
    </div>
  );
}
