"use client";

import TinaHeading from "@components/core/tina-heading";
import Hero1 from "@components/shared/heroes/hero-1";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import { Wedding_MentoringQuery } from "tina/__generated__/types";
import { useTina } from "tinacms/dist/react";

export default function Hero(
  tinaProps: TinaQueryProps<Wedding_MentoringQuery>,
) {
  const { data } = useTina(tinaProps);

  const hero = data.wedding_mentoring.hero;

  return (
    <Hero1
      imageSrc={hero.image?.src ?? ""}
      imageAlt={hero.image?.alt ?? ""}
    >
      <div className="flex flex-col gap-8">
        <TinaHeading size="lg" {...hero} />
      </div>
    </Hero1>
  );
}
