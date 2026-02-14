"use client";

import TinaHeading from "@components/core/tina-heading";
import Hero1 from "@components/shared/heroes/hero-1";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import { Portfolio_PostQuery } from "tina/__generated__/types";
import { useTina } from "tinacms/dist/react";

type Props = TinaQueryProps<Portfolio_PostQuery>;

export default function Hero(props: Props) {
  const { data } = useTina(props);
  const { title, couple, photographer, mainPicture } = data.portfolio_post;

  return (
    <Hero1 imageSrc={mainPicture.src} imageAlt={mainPicture.alt ?? title}>
      <div className="flex flex-col gap-8">
        <TinaHeading subtitle={couple} size="lg" title={title}></TinaHeading>
        <p className="font-body text-body-xs text-primary/80">
          Fotografía{" "}
          <span className="font-semibold text-primary">{photographer}</span>
        </p>
      </div>
    </Hero1>
  );
}
