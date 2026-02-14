import clsx from "clsx";
import Link from "./link";
import VisualEdit from "./visual-edit";

export interface TinaHeadingProps {
  caption?: string | null;
  title?: any;
  subtitle?: any | null;
  linkUrl?: string;
  linkText?: string;
  linkTarget?: "_blank" | "_self";
  className?: string;
  size?: "md" | "lg";
  link?: {
    label: string;
    href: string;
    target?: string | null;
  } | null;
}

export default function TinaHeading(props: TinaHeadingProps) {
  const { linkUrl, linkText, linkTarget, className, size = "md", link } = props;

  return (
    <div className={clsx(["flex flex-col gap-8", className])}>
      <div className="flex flex-col gap-4">
        <VisualEdit
          data={props}
          field="caption"
          type="md"
          className="font-caption font-medium opacity-80"
        />
        <VisualEdit
          data={props}
          field="title"
          type="md"
          className={clsx([
            "font-display",
            size === "lg"
              ? "text-display-l desktop:text-display-2xl"
              : "text-display-s desktop:text-display-m",
          ])}
        />
        <VisualEdit
          data={props}
          field="subtitle"
          type="md"
          className={clsx([
            "opacity-80",
            size === "lg"
              ? "font-display text-display-xs"
              : "font-body text-body-l",
          ])}
        />
      </div>
      {linkText && linkUrl && (
        <Link className="w-fit" href={linkUrl} target={linkTarget}>
          {linkText}
        </Link>
      )}
      {link && (
        <Link
          className="w-fit"
          href={link.href}
          target={link.target ?? "_self"}
        >
          {link.label}
        </Link>
      )}
    </div>
  );
}
