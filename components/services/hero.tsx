"use client";

import FullImageHero from "@components/shared/heroes/hero-full-image";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import { useTina } from "tinacms/dist/react";

type Props = TinaQueryProps & {
  page: string;
};

function Hero({ page, ...tinaProps }: Props) {
  const { data } = useTina(tinaProps);

  return <FullImageHero columns={8} data={data[page].hero} />;
}

export default Hero;
