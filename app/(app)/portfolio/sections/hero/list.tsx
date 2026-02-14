"use client";

import Masonry from "@components/core/masonry/masonry";
import { Portfolio_Post } from "tina/__generated__/types";
import Wedding from "./wedding";

interface Props {
  weddings: Portfolio_Post[];
}

export default function PortfolioList({ weddings }: Props) {
  return (
    <Masonry className="pt-14">
      {weddings.map((wedding) => (
        <Wedding
          key={wedding.id}
          title={wedding.title}
          couple={wedding.couple}
          href={`/portfolio/${wedding._sys.filename}`}
          image={{
            src: wedding.mainPicture?.src ?? "",
            alt: wedding.mainPicture?.alt ?? wedding.title ?? undefined,
          }}
        />
      ))}
    </Masonry>
  );
}
