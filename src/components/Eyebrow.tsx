import React from "react";
import { cx } from "../cx";

/** Props for {@link Eyebrow}. */
export interface EyebrowProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Colour tone. @default 'accent' */
  tone?: "accent" | "muted" | "ink";
}

/** A small uppercase Courier label — the "// design system · field manual"
 *  marginalia that sits above headings and sections. */
export function Eyebrow({ tone = "accent", className, ...rest }: EyebrowProps) {
  return (
    <span
      className={cx("ek-eyebrow", tone !== "accent" && `ek-eyebrow--${tone}`, className)}
      {...rest}
    />
  );
}
