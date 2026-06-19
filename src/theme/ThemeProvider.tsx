import React, {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { cx } from "../cx";
import {
  COLORWAYS,
  type Colorway,
  type ColorwayValue,
  type ThemePref,
} from "./tokens";

/** Value exposed by {@link useTheme}. */
export interface ThemeContextValue {
  /** Current theme preference. */
  pref: ThemePref;
  /** Active colourway. */
  colorway: Colorway;
  /** Whether the resolved theme is dark right now (pref, or system when `auto`). */
  resolvedDark: boolean;
  /** Set the theme preference. */
  setPref: (pref: ThemePref) => void;
  /** Set the active colourway. */
  setColorway: (colorway: Colorway) => void;
}

const fallback: ThemeContextValue = {
  pref: "auto",
  colorway: "ochre",
  resolvedDark: false,
  setPref: () => {},
  setColorway: () => {},
};

const ThemeContext = createContext<ThemeContextValue>(fallback);

/** Read the current theme + colourway and the setters. Returns inert defaults
 *  when used outside a {@link ThemeProvider}, so toggles never crash in isolation. */
export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}

function systemDark(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function accentVars(cw: ColorwayValue, dark: boolean): React.CSSProperties {
  return {
    // accent depends on theme + colourway
    ["--ek-accent" as string]: dark ? cw.fillD : cw.fillL,
    ["--ek-accent-ink" as string]: dark ? cw.inkD : cw.inkL,
    // literal light/dark of the active colourway, for dual-value swatch cards
    ["--ek-cw-fill-l" as string]: cw.fillL,
    ["--ek-cw-fill-d" as string]: cw.fillD,
    ["--ek-cw-ink-l" as string]: cw.inkL,
    ["--ek-cw-ink-d" as string]: cw.inkD,
  };
}

/** Props for {@link ThemeProvider}. */
export interface ThemeProviderProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "color"> {
  /** Initial theme preference. @default 'auto' */
  pref?: ThemePref;
  /** Initial colourway. @default 'ochre' */
  colorway?: Colorway;
  /** Paint the full editorial canvas (background + page padding) on the wrapper. @default false */
  surface?: boolean;
  /** Persist preference + colourway to localStorage across reloads. @default false */
  persist?: boolean;
}

const LS_PREF = "ek_theme_pref";
const LS_CW = "ek_colorway";

/** Wraps a subtree in the Editorial Kit theme: sets the palette via `data-ek-theme`,
 *  applies the active colourway's accent CSS variables, and provides {@link useTheme}
 *  to descendant controls ({@link ThemeToggle}, {@link ColorwaySwitcher}). Components
 *  are already styled in light/ochre without it — the provider adds dark mode and
 *  colourway switching. */
export function ThemeProvider({
  pref: prefProp = "auto",
  colorway: colorwayProp = "ochre",
  surface = false,
  persist = false,
  className,
  style,
  children,
  ...rest
}: ThemeProviderProps) {
  const [pref, setPrefState] = useState<ThemePref>(prefProp);
  const [colorway, setColorwayState] = useState<Colorway>(colorwayProp);
  const [resolvedDark, setResolvedDark] = useState<boolean>(() =>
    prefProp === "dark" ? true : prefProp === "light" ? false : systemDark()
  );

  // hydrate from storage once on mount
  useEffect(() => {
    if (!persist || typeof window === "undefined") return;
    try {
      const p = window.localStorage.getItem(LS_PREF) as ThemePref | null;
      const c = window.localStorage.getItem(LS_CW) as Colorway | null;
      if (p) setPrefState(p);
      if (c && c in COLORWAYS) setColorwayState(c);
    } catch {
      /* storage may be unavailable */
    }
  }, [persist]);

  // keep resolvedDark in sync with pref + the system, and follow the system in auto
  useEffect(() => {
    if (pref === "dark") return void setResolvedDark(true);
    if (pref === "light") return void setResolvedDark(false);
    setResolvedDark(systemDark());
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => setResolvedDark(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [pref]);

  const setPref = useCallback(
    (next: ThemePref) => {
      setPrefState(next);
      if (persist && typeof window !== "undefined") {
        try {
          window.localStorage.setItem(LS_PREF, next);
        } catch {
          /* ignore */
        }
      }
    },
    [persist]
  );

  const setColorway = useCallback(
    (next: Colorway) => {
      setColorwayState(next);
      if (persist && typeof window !== "undefined") {
        try {
          window.localStorage.setItem(LS_CW, next);
        } catch {
          /* ignore */
        }
      }
    },
    [persist]
  );

  const ctx = useMemo<ThemeContextValue>(
    () => ({ pref, colorway, resolvedDark, setPref, setColorway }),
    [pref, colorway, resolvedDark, setPref, setColorway]
  );

  const vars = accentVars(COLORWAYS[colorway] ?? COLORWAYS.ochre, resolvedDark);

  return (
    <ThemeContext.Provider value={ctx}>
      <div
        className={cx("ek-root", surface && "ek-root--surface", className)}
        data-ek-theme={pref === "auto" ? undefined : pref}
        style={{ ...vars, ...style }}
        {...rest}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
