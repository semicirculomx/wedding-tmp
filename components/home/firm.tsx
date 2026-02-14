"use client";

import Arc from "@components/core/arc";
import Link from "@components/core/link";
import TinaHeading from "@components/core/tina-heading";
import VisualEdit from "@components/core/visual-edit";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import { useTina } from "tinacms/dist/react";

export default function Firm(props: TinaQueryProps) {
  const { data } = useTina(props);

  return (
    <section className="desktop:grid-full py-section container flex justify-center">
      {/* Card */}
      <div className="bg-white col-span-10 col-start-2 flex flex-col items-start justify-start gap-8 self-stretch rounded bg-base-light p-8 max-tablet:py-16 tablet:flex-row tablet:items-end tablet:p-12 desktop:gap-16 desktop:p-20">
        <div className="flex flex-col items-start justify-start gap-12 tablet:basis-1/2 desktop:gap-20">
          <TinaHeading {...data.home.firm} />
          <div className="flex flex-col items-start justify-start gap-8 self-stretch">
            <div className="font-body text-body-m text-primary/80">
              <VisualEdit data={data.home.firm} field="body" type="md" />
            </div>
            <Link href="/la-firma"> Conoce la firma </Link>
          </div>
        </div>
        <Arc className="tablet:basis-1/2">
          <VisualEdit
            type="image"
            data={data.home.firm}
            field="image.src"
            altField="image.alt"
            width={640}
            aspectRatio={3 / 4}
            className="rounded"
          />
        </Arc>
      </div>
    </section>
  );
}
