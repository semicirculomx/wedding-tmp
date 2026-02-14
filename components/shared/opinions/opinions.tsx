"use client";

import TinaHeading from "@components/core/tina-heading";
import { OpinionsSection } from "@interfaces/opinions-section";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import { useTina } from "tinacms/dist/react";
import List from "./opinions-list";

type Props = TinaQueryProps & {
  page: string;
};

export default function Opinions({ page, ...tinaProps }: Props) {
  const { data } = useTina(tinaProps);

  const { opinions, ...props } = data[page].opinions as OpinionsSection;

  return (
    <section className="py-section flex flex-col gap-20">
      <div className="container mx-auto flex flex-col items-center justify-start gap-20">
        <div className="tablet:grid-full">
          <TinaHeading
            {...props}
            className="col-span-6 col-start-4 items-center text-center"
          />
        </div>
        <List items={opinions} class="tablet:grid-full hidden" />
      </div>
      <List
        items={opinions}
        class="no-scrollbar mb-8 flex space-x-8 overflow-x-auto px-8 pb-8 tablet:hidden"
      />
    </section>
  );
}
