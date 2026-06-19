import React, { forwardRef } from "react";
import { cx } from "../cx";

/** Props for {@link Button}. */
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. `primary` fills with the accent ink, `secondary` is an
   *  outline, `ribbon` uses the red ribbon colour. @default 'primary' */
  variant?: "primary" | "secondary" | "ribbon";
  /** Size. @default 'md' */
  size?: "sm" | "md" | "lg";
}

/** A typed-label action button set in Courier Prime. The kit's primary control. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", className, type = "button", ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx("ek-btn", `ek-btn--${variant}`, `ek-btn--${size}`, className)}
      {...rest}
    />
  );
});
