import clsx from "clsx";
import NextLink, { LinkProps } from "next/link";
import type { AnchorHTMLAttributes } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & LinkProps;

export default function Link({ className, children, ...props }: Props) {
  return (
    <NextLink
      className={clsx([
        "group flex flex-col items-start justify-start gap-2",
        className,
      ])}
      {...props}
    >
      <span className="font-caption font-bold text-secondary">{children}</span>
      <span className="h-px self-stretch border border-secondary-lighter transition-colors group-hover:border-secondary"></span>
    </NextLink>
  );
}
