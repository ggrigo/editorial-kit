import React from "react";
import { cx } from "../cx";

/** Props for {@link Nameplate}. */
export interface NameplateProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The script name (Newsreader italic). */
  title: string;
  /** Right-aligned uppercase metadata, e.g. a model/serial line. */
  meta?: string;
}

/** The stamped nameplate — an italic Newsreader title with an uppercase Courier
 *  serial line, inside an accent keyline. The machine's chrome wordmark, flattened. */
export function Nameplate({ title, meta, className, ...rest }: NameplateProps) {
  return (
    <div className={cx("ek-nameplate", className)} {...rest}>
      <span className="ek-nameplate__title">{title}</span>
      {meta ? <span className="ek-nameplate__meta">{meta}</span> : null}
    </div>
  );
}
