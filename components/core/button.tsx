import clsx from "clsx";
import Link, { LinkProps } from "next/link";
import { type AnchorHTMLAttributes, type ButtonHTMLAttributes } from "react";

interface CommonProps {
  variant?: "primary" | "secondary";
  size?: "sm" | "lg";
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  CommonProps & { as?: "button" };
type AnchorProps = AnchorHTMLAttributes<HTMLAnchorElement> &
  LinkProps &
  CommonProps & { as?: "a" };

type Props = ButtonProps | AnchorProps;

export default function Button({
  as = "button",
  className,
  variant = "primary",
  size = "lg",
  children,
  ...props
}: Props) {
  const withIcon = variant === "primary" && size === "lg";
  const Tag = as === "button" ? "button" : Link;

  return (
    // @ts-ignore
    <Tag
      className={clsx([
        "group flex w-fit cursor-pointer items-center justify-center rounded-full transition-colors",
        variant === "primary" &&
          "bg-secondary text-base-light hover:bg-secondary-light disabled:bg-secondary-light",
        variant === "secondary" &&
          "border border-secondary-lighter text-secondary hover:bg-secondary-lighter",
        size === "lg" && "h-10 px-5 font-caption font-bold",
        size === "sm" && "h-6 px-2 font-body text-body-xs font-semibold",
        withIcon && "gap-4 pr-2",
        className,
      ])}
      {...props}
    >
      {children}
      {withIcon && (
        <span className="text-base-ligh relative h-6 w-6 overflow-hidden rounded-full bg-base-light/10 bg-opacity-10">
          <img
            src="/icons/arrow-xs.svg"
            width={8}
            height={8}
            className="absolute left-2 top-2 -translate-x-10 transition-transform group-hover:translate-x-0"
          />
          <img
            src="/icons/arrow-xs.svg"
            alt="Go"
            width={8}
            height={8}
            className="absolute left-2 top-2 transition-transform group-hover:translate-x-10"
          />
        </span>
      )}
    </Tag>
  );
}
