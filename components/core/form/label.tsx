import clsx from "clsx";
import type { HTMLAttributes } from "react";

type LabelProps = HTMLAttributes<HTMLLabelElement> & { as?: "label" };
type LegendProps = HTMLAttributes<HTMLLegendElement> & { as?: "legend" };

export type Props = LabelProps | LegendProps;

export default function Label({ as = "label", className, ...props }: Props) {
  const classList = clsx([
    "font-body text-body-xs text-primary transition-all duration-200 group-focus-within:text-primary/40",
    className,
  ]);

  switch (as) {
    case "label":
      return <label className={classList} {...(props as LabelProps)} />;
    case "legend":
      return <legend className={classList} {...(props as LegendProps)} />;
  }
}
