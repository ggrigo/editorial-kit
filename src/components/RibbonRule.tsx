import React from "react";
import { cx } from "../cx";

/** Props for {@link RibbonRule}. */
export interface RibbonRuleProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Optional centred Courier label, flanked by ribbon on both sides. */
  label?: string;
  /** Squared, taller band for use as a header/section top stripe. @default false */
  stripe?: boolean;
}

/** The black-and-red ribbon motif — the kit's one recurring divider. Bare it's a
 *  two-tone rule; with a `label` it becomes a captioned section divider. */
export function RibbonRule({ label, stripe = false, className, ...rest }: RibbonRuleProps) {
  if (label) {
    return (
      <div className={cx("ek-ribbon-rule", className)} {...rest}>
        <span className="ek-ribbon" />
        <span className="ek-ribbon-rule__label">{label}</span>
        <span className="ek-ribbon" />
      </div>
    );
  }
  return (
    <div
      className={cx("ek-ribbon", stripe && "ek-ribbon--stripe", className)}
      {...rest}
    />
  );
}
