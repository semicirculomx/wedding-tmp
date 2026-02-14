"use client";

import VisualEdit from "@components/core/visual-edit";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import { Image, Source } from "@unpic/react";
import { tinaField, useTina } from "tinacms/dist/react";

export default function HomeHero(tinaProps: TinaQueryProps) {
  const { data } = useTina(tinaProps);
  const hero = data?.home?.hero;

  const imageSrc = hero?.image?.src ?? "";
  const imageAlt = hero?.image?.alt ?? "";

  return (
    <section className="text-white relative flex h-svh flex-col justify-end pb-8 tablet:pb-16">
      <picture
        data-tina-field={hero ? tinaField(hero, "image.src") : undefined}
      >
        <Source
          media="(min-width: 768px)"
          src={imageSrc}
          aspectRatio={16 / 9}
          layout="fullWidth"
        />
        <Source src={imageSrc} aspectRatio={9 / 16} layout="fullWidth" />
        <Image
          alt={imageAlt}
          src={imageSrc}
          className="absolute inset-0 size-full object-cover"
          layout="fullWidth"
          priority
        />
      </picture>
      <div className="z-10 flex flex-col items-center gap-8 px-8 text-base-light">
        <div className="inline-flex max-w-[647px] flex-col items-center justify-start gap-8">
          <img
            src="/isotype-bordered.svg"
            alt=""
            height={80}
            width={60}
            // https://tailwind-color-filter-generator.imbios.dev/
            className="brightness-[1.16] contrast-100 hue-rotate-[273deg] invert-[.99] saturate-[.02] sepia-[.08]"
          />
          <div className="flex flex-col items-center justify-center gap-4 text-center">
            <VisualEdit
              data={hero}
              field="title"
              type="md"
              className="self-stretch text-center font-display text-display-l tablet:text-display-2xl"
            />
            <VisualEdit
              data={hero}
              field="subtitle"
              type="md"
              className="self-stretch font-display text-display-xs italic"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
