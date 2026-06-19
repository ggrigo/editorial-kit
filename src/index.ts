// @ggrigo/editorial-kit — public API.
// Import the stylesheet once in your app: import "@ggrigo/editorial-kit/styles.css";

// Theme
export { ThemeProvider, useTheme } from "./theme/ThemeProvider";
export type { ThemeProviderProps, ThemeContextValue } from "./theme/ThemeProvider";
export {
  COLORWAYS,
  COLORWAY_ORDER,
  type Colorway,
  type ColorwayValue,
  type ThemePref,
} from "./theme/tokens";

// Components
export { Button, type ButtonProps } from "./components/Button";
export { Card, type CardProps } from "./components/Card";
export { Heading, type HeadingProps } from "./components/Heading";
export { Text, type TextProps } from "./components/Text";
export { Eyebrow, type EyebrowProps } from "./components/Eyebrow";
export { Chip, type ChipProps } from "./components/Chip";
export { Stamp, type StampProps } from "./components/Stamp";
export { RibbonRule, type RibbonRuleProps } from "./components/RibbonRule";
export { Keycap, type KeycapProps } from "./components/Keycap";
export { ThemeToggle, type ThemeToggleProps } from "./components/ThemeToggle";
export {
  ColorwaySwitcher,
  type ColorwaySwitcherProps,
} from "./components/ColorwaySwitcher";
export { Swatch, type SwatchProps } from "./components/Swatch";
export { TokenSwatch, type TokenSwatchProps } from "./components/TokenSwatch";
export { Nameplate, type NameplateProps } from "./components/Nameplate";
