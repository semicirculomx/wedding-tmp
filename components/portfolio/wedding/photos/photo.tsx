"use client";

import { Image } from "@unpic/react";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";

interface Props {
  src: string;
  alt?: string | null;
}

export default function Photo({ src, alt }: Props) {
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
        "relative mb-4 list-none overflow-hidden rounded opacity-0 transition duration-1000 tablet:mb-8",
        {
          "translate-y-0 opacity-100": intersected,
          "translate-y-[64px] opacity-0": !intersected,
        },
      )}
    >
      <Image
        alt={alt ?? ""}
        src={src}
        sizes="(min-width: 1280px) 344px, (min-width: 768px) 384px, 344px"
        layout="fullWidth"
      />
    </li>
  );
}
