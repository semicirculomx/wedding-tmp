"use client";

import { Image } from "@unpic/react";
import clsx from "clsx";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface Props {
  image: {
    src: string;
    alt?: string;
  };
  href: string;
  title: string;
  couple: string;
}

export default function Wedding({ image, title, couple, href }: Props) {
  const [intersected, setIntersected] = useState(false);
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIntersected(true);
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(ref.current as Element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <li
      ref={ref}
      className={clsx(
        "grid-item group relative list-none overflow-hidden rounded transition duration-1000",
        {
          "translate-y-0 opacity-100": intersected,
          "translate-y-[64px] opacity-0": !intersected,
        },
      )}
    >
      <Link href={href}>
        <Image
          alt={image.alt ?? title}
          src={image.src}
          className="transition group-hover:scale-110"
          sizes="(min-width: 1536px) 312px, (min-width: 1280px) 252px, (min-width: 768px) 592px, 512px"
          layout="fullWidth"
        />
        <div className="overlay absolute top-0 z-10 flex h-full w-full flex-col justify-end gap-1 p-4">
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
