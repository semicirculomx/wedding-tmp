import Arc from "@components/core/arc";
import { Image } from "@unpic/react";
import clsx from "clsx";
import Link from "next/link";

interface Props {
  class?: string;
  picture: {
    src: string;
    alt?: string | null;
  };
  title: string;
  href: string;
  arcInverted?: boolean;
  arcDisabled?: boolean;
}

export default function Post({
  class: className,
  picture,
  title,
  href,
  arcInverted,
  arcDisabled,
}: Props) {
  const pictureAlt = picture.alt ?? title;

  return (
    <li
      className={clsx([
        "group max-tablet:w-[250px] max-tablet:min-w-[250px]",
        className,
      ])}
    >
      <Link href={href} className="flex flex-col justify-start gap-6">
        <Arc inverted={arcInverted} disabled={arcDisabled}>
          <div className="overflow-hidden rounded">
            <Image
              src={picture.src}
              alt={pictureAlt}
              sizes="(min-width: 768px) 448px, (min-width: 1280px) 384px, 250px"
              className="transition group-hover:scale-110"
              width={448}
              aspectRatio={395 / 526}
            />
          </div>
        </Arc>
        <p className="font-display text-display-xs text-primary">{title}</p>
      </Link>
    </li>
  );
}
