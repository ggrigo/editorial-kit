import React, { createElement } from "react";
import { cx } from "../cx";

/** Props for {@link Heading}. */
export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  /** Heading level → rendered element (`h1`–`h4`). @default 2 */
  level?: 1 | 2 | 3 | 4;
  /** Visual size, independent of level. @default 'md' */
  size?: "display" | "lg" | "md" | "sm";
  /** Set in Newsreader italic — the kit's display voice. @default false */
  italic?: boolean;
}

/** An editorial heading in Newsreader. Use `size="display"` italic for the big
 *  machine-deck wordmark; smaller sizes for section and card titles. */
export function Heading({
  level = 2,
  size = "md",
  italic = false,
  className,
  ...rest
}: HeadingProps) {
  return createElement(`h${level}`, {
    className: cx(
      "ek-heading",
      `ek-heading--${size}`,
      italic && "ek-heading--italic",
      className
    ),
    ...rest,
  });
}
