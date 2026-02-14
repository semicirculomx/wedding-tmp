"use client";

import TinaHeading from "@components/core/tina-heading";
import Hero1 from "@components/shared/heroes/hero-1";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import { FirmQuery } from "tina/__generated__/types";
import { useTina } from "tinacms/dist/react";

export default function FirmHero(tinaProps: TinaQueryProps<FirmQuery>) {
  const { data } = useTina(tinaProps);

  const hero = data.firm.hero;
  const image = hero?.image;

  return (
    <Hero1 imageSrc={image?.src ?? ""} imageAlt={image?.alt}>
      <TinaHeading size="lg" {...hero} />
    </Hero1>
  );
}
