"use client";

import TinaHeading from "@components/core/tina-heading";
import { ServicesSection } from "@interfaces/services-section";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import { useTina } from "tinacms/dist/react";
import Items from "./items";

type Props = TinaQueryProps & {
  page: string;
};

export default function Services({ page, ...tinaProps }: Props) {
  const { data } = useTina(tinaProps);

  const { ...props } = data[page].services as ServicesSection;

  return (
    <section className="py-section flex flex-col gap-20">
      <div className="container mx-auto flex flex-col items-center gap-20">
        <div className="tablet:grid-full">
          <TinaHeading
            {...props}
            className="col-span-6 col-start-4 items-center text-center"
          />
        </div>
        <div className="tablet:grid-full hidden tablet:items-center tablet:!gap-y-16 desktop:!gap-y-32">
          <Items {...props} />
        </div>
      </div>
      <div className="no-scrollbar flex space-x-4 overflow-x-auto px-8 tablet:hidden">
        <Items {...props} />
      </div>
    </section>
  );
}
