import React from "react";
import { cx } from "../cx";

/** Props for {@link Chip}. */
export interface ChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Colour tone (drives the keyline + text). @default 'ink' */
  tone?: "ink" | "muted" | "accent";
}

/** A bordered Courier tag — the "Model — Warm '26" stamp, a status pill, a small
 *  metadata badge. Outline-only, no fill. */
export function Chip({ tone = "ink", className, ...rest }: ChipProps) {
  return (
    <span
      className={cx("ek-chip", tone !== "ink" && `ek-chip--${tone}`, className)}
      {...rest}
    />
  );
}
