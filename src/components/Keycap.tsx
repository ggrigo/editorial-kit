import React from "react";
import { cx } from "../cx";

/** Props for {@link Keycap}. */
export interface KeycapProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Glyph or short label on the keycap. Ignored when `dotted`. */
  children?: React.ReactNode;
  /** Size. @default 'md' (46px) */
  size?: "sm" | "md" | "lg";
  /** Pressed/active state — fills with the accent ink. @default false */
  pressed?: boolean;
  /** Cap colour. `cream` is the standard key, `accent` is the painted
   *  margin-release key. @default 'cream' */
  tone?: "cream" | "accent";
  /** Render the four-dot margin-release glyph instead of children. @default false */
  dotted?: boolean;
}

/** A domed cream keycap from the machine. Use bare for the keyboard specimen, or
 *  `dotted` for the painted four-dot margin-release key. */
export function Keycap({
  children,
  size = "md",
  pressed = false,
  tone = "cream",
  dotted = false,
  className,
  ...rest
}: KeycapProps) {
  return (
    <div
      className={cx(
        "ek-keycap",
        size !== "md" && `ek-keycap--${size}`,
        pressed && "ek-keycap--pressed",
        tone !== "cream" && `ek-keycap--${tone}`,
        className
      )}
      {...rest}
    >
      {dotted ? (
        <span className="ek-keycap__dots" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </span>
      ) : (
        children
      )}
    </div>
  );
}
