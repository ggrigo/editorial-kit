import React from "react";
import { cx } from "../cx";
import { useTheme } from "../theme/ThemeProvider";
import type { ThemePref } from "../theme/tokens";

/** Props for {@link ThemeToggle}. */
export interface ThemeToggleProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Labels for the three keys. @default ['Auto','Sun','Moon'] */
  labels?: [string, string, string];
}

const ORDER: ThemePref[] = ["auto", "light", "dark"];

/** A three-key keycap toggle for the theme preference (Auto / Light / Dark).
 *  Reads and writes the surrounding {@link ThemeProvider}; the active key is
 *  pressed-in with the accent ink. */
export function ThemeToggle({
  labels = ["Auto", "Sun", "Moon"],
  className,
  ...rest
}: ThemeToggleProps) {
  const { pref, setPref } = useTheme();
  return (
    <div className={cx("ek-theme-toggle", className)} role="group" aria-label="Theme" {...rest}>
      {ORDER.map((value, i) => (
        <button
          key={value}
          type="button"
          className={cx("ek-kc-btn", pref === value && "ek-kc-btn--pressed")}
          aria-pressed={pref === value}
          onClick={() => setPref(value)}
        >
          {labels[i]}
        </button>
      ))}
    </div>
  );
}
