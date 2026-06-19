import React from "react";
import { cx } from "../cx";

/** Props for {@link Stamp}. */
export interface StampProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Ink colour. @default 'ribbon' (the red ribbon) */
  tone?: "ribbon" | "ink";
  /** Render without the rotation. @default false */
  upright?: boolean;
}

/** A rubber-stamped mark in Special Elite — "DRAFT", "CONFIDENTIAL", a status
 *  overprint. Rotated and ribbon-red by default. */
export function Stamp({ tone = "ribbon", upright = false, className, ...rest }: StampProps) {
  return (
    <span
      className={cx(
        "ek-stamp",
        tone !== "ribbon" && `ek-stamp--${tone}`,
        upright && "ek-stamp--upright",
        className
      )}
      {...rest}
    />
  );
}
