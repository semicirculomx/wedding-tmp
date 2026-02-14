import Arc from "@components/core/arc";
import { Image } from "@unpic/react";
import clsx from "clsx";
import Link from "next/link";
import Author from "../shared/author";

interface Props {
  picture: {
    src: string;
    alt?: string | null;
  };
  title: string;
  author: {
    name: string;
    picture: {
      src: string;
      alt?: string | null;
    };
  };
  date: string;
  lectureTime: string;
  href: string;
  arcInverted?: boolean;
  arcDisabled?: boolean;
  className?: string;
}

export default function Post({
  picture,
  title,
  author,
  date,
  lectureTime,
  href,
  arcInverted,
  arcDisabled,
  className,
}: Props) {
  return (
    <li
      className={clsx([
        "group col-span-4 max-tablet:col-start-2 tablet:col-span-6",
        className,
      ])}
    >
      <Link
        className="flex flex-col gap-8 desktop:flex-row desktop:gap-16"
        href={href}
      >
        <div className="flex-1">
          <Arc className="flex-1" inverted={arcInverted} disabled={arcDisabled}>
            <div className="overflow-hidden rounded">
              <Image
                src={picture.src}
                alt={picture.alt ?? title}
                className="transition group-hover:scale-110"
                aspectRatio={280 / 372}
                layout="fullWidth"
                sizes="(min-width: 1280px) 280px, 50vw"
              />
            </div>
          </Arc>
        </div>
        <div className="flex flex-1 flex-col justify-center gap-4 tablet:gap-8">
          <h3 className="font-display text-display-2xs text-primary desktop:text-display-xs">
            {title}
          </h3>
          <Author
            author={author}
            publishDate={date}
            lectureTime={lectureTime}
          />
        </div>
      </Link>
    </li>
  );
}
