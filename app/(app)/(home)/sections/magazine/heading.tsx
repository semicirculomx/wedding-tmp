"use client";

import TinaHeading from "@components/core/tina-heading";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import { HomeQuery } from "tina/__generated__/types";
import { useTina } from "tinacms/dist/react";

function HeadingMagazineSectionHero(tinaProps: TinaQueryProps<HomeQuery>) {
  const { data } = useTina(tinaProps);

  return (
    <TinaHeading
      {...data.home.magazine}
      className="col-span-4 items-start self-start text-left"
      linkText="Explora"
      linkUrl="/magazine"
    />
  );
}

export default HeadingMagazineSectionHero;
