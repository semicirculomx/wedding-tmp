import clsx from "clsx";
import Link from "./link";

interface Props {
  caption?: string;
  linkUrl?: string;
  linkText?: string;
  linkTarget?: string;
  className?: string;
  size?: "md" | "lg";
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
}

export default function UnconnectedHeading({
  caption,
  subtitle,
  linkUrl,
  linkText,
  linkTarget,
  className,
  size = "md",
  title,
}: Props) {
  return (
    <div className={clsx(["flex flex-col gap-8", className])}>
      <div className="flex flex-col gap-4">
        <div className="font-caption font-medium opacity-80">{caption}</div>

        <h2
          className={clsx([
            "font-display",
            size === "lg"
              ? "text-display-l desktop:text-display-2xl"
              : "text-display-s desktop:text-display-m",
          ])}
        >
          {title}
        </h2>

        <div
          className={clsx([
            "opacity-80",
            size === "lg"
              ? "font-display text-display-xs"
              : "font-body text-body-l",
          ])}
        >
          {subtitle}
        </div>
      </div>
      {linkText && linkUrl && (
        <Link className="w-fit" href={linkUrl} target={linkTarget}>
          {linkText}
        </Link>
      )}
    </div>
  );
}
