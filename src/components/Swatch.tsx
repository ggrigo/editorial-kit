import React, { forwardRef } from "react";
import { cx } from "../cx";

/** Props for {@link Swatch}. */
export interface SwatchProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "color"> {
  /** The colour the swatch shows (any CSS colour). */
  color: string;
  /** Selected state — draws the ink outline ring. @default false */
  active?: boolean;
}

/** A single square colour chip button — the unit the {@link ColorwaySwitcher} is
 *  built from, also useful standalone for any colour picker. Pass an `aria-label`. */
export const Swatch = forwardRef<HTMLButtonElement, SwatchProps>(function Swatch(
  { color, active = false, className, style, type = "button", ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx("ek-swatch", active && "ek-swatch--active", className)}
      style={{ background: color, ...style }}
      {...rest}
    />
  );
});
