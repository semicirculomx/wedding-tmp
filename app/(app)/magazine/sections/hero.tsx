"use client";

import FullImageHero from "@components/shared/heroes/hero-full-image";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import { MagazineQuery } from "tina/__generated__/types";
import { useTina } from "tinacms/dist/react";

function Hero(tinaProps: TinaQueryProps<MagazineQuery>) {
  const { data } = useTina(tinaProps);

  return <FullImageHero columns={4} data={data.magazine.hero} />;
}

export default Hero;
