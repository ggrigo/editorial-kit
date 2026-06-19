import React, { createElement } from "react";
import { cx } from "../cx";

/** Props for {@link Text}. */
export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  /** Type family. `sans` = IBM Plex Sans (UI), `serif` = Newsreader (editorial),
   *  `mono` = Courier Prime (the typed body). @default 'sans' */
  font?: "sans" | "serif" | "mono";
  /** Size. @default 'md' */
  size?: "sm" | "md" | "lg";
  /** Muted tone for secondary text. @default false */
  muted?: boolean;
  /** Italic. @default false */
  italic?: boolean;
  /** Element to render. @default 'p' */
  as?: "p" | "span" | "div";
}

/** Body copy in any of the kit's three reading faces. Use `mono` for the
 *  typed-page voice, `serif` for editorial deks, `sans` for UI text. */
export function Text({
  font = "sans",
  size = "md",
  muted = false,
  italic = false,
  as = "p",
  className,
  ...rest
}: TextProps) {
  return createElement(as, {
    className: cx(
      "ek-text",
      `ek-text--${font}`,
      `ek-text--${size}`,
      muted && "ek-text--muted",
      italic && "ek-text--italic",
      className
    ),
    ...rest,
  });
}
