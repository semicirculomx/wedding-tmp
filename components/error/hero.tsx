"use client";

import Button from "@components/core/button";
import TinaHeading from "@components/core/tina-heading";
import VisualEdit from "@components/core/visual-edit";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import { Not_FoundQuery } from "tina/__generated__/types";
import { useTina } from "tinacms/dist/react";

export default function ErrorHero(tinaProps: TinaQueryProps<Not_FoundQuery>) {
  const { data } = useTina(tinaProps);

  return (
    <section className="grid-full h-svh pb-8 pt-[90px] max-tablet:container max-tablet:grid-rows-2 tablet:pr-4">
      <div className="col-span-6 flex flex-col items-center gap-8 self-center max-tablet:row-start-2 tablet:p-20">
        <TinaHeading
          size="lg"
          className="text-center"
          {...data.not_found.hero}
        />
        <Button as="a" href="/" className="w-fit" variant="secondary">
          Ir a la home
        </Button>
      </div>
      <VisualEdit
        data={data.not_found.hero}
        field="image.src"
        altField="image.alt"
        type="image"
        className="col-span-5 col-start-2 h-[40vh] max-h-full rounded max-tablet:row-start-1 tablet:col-start-8 tablet:h-[calc(100svh_-_104px)]"
        priority
        layout="fullWidth"
      />
    </section>
  );
}
