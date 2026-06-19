import React, { forwardRef } from "react";
import { cx } from "../cx";

/** Props for {@link Card}. */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Surface style. `default` is the paper editorial card, `lined` is a typed
   *  page with rule lines, `frame` is the dark painted-steel machine body.
   *  @default 'default' */
  variant?: "default" | "lined" | "frame";
}

/** A surface panel — the editorial card, a lined "typed page", or the charcoal
 *  machine frame. Compose headings, text, and controls inside it. */
export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { variant = "default", className, ...rest },
  ref
) {
  return (
    <div
      ref={ref}
      className={cx(
        "ek-card",
        variant !== "default" && `ek-card--${variant}`,
        className
      )}
      {...rest}
    />
  );
});
