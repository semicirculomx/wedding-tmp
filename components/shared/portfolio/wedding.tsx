import { Image } from "@unpic/react";
import clsx from "clsx";
import Link from "next/link";

interface Props {
  title: string;
  couple: string;
  image: {
    src: string;
    alt?: string | null;
  };
  href: string;
  className?: string;
}

export default function Wedding({
  title,
  couple,
  image,
  href,
  className,
}: Props) {
  return (
    <li
      className={clsx([
        "group relative col-span-4 w-[250px] shrink-0 overflow-hidden rounded tablet:w-full",
        className,
      ])}
    >
      <Link href={href}>
        <Image
          src={image.src}
          alt={image.alt ?? couple}
          className="transition group-hover:scale-110"
          sizes="(min-width: 1280px) 440px, (min-width: 768px) 360px, 250px"
          layout="fullWidth"
        />

        <div className="overlay peer absolute top-0 z-10 flex h-full w-full flex-col justify-end gap-1 p-4">
          <div className="font-display text-display-2xs text-base-light">
            {title}
          </div>
          <div className="font-body text-body-xs text-base-light/80">
            {couple}
          </div>
        </div>
      </Link>
    </li>
  );
}
