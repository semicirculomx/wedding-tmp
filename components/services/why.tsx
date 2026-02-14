"use client";

import Link from "@components/core/link";
import TinaHeading from "@components/core/tina-heading";
import VisualEdit from "@components/core/visual-edit";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import type {
  The_Total_ExperienceQuery,
  The_Wedding_DayQuery,
  The_Wedding_EssenceQuery,
} from "tina/__generated__/types";
import { useTina } from "tinacms/dist/react";

type WhySection =
  | The_Total_ExperienceQuery["the_total_experience"]["why"]
  | The_Wedding_EssenceQuery["the_wedding_essence"]["why"]
  | The_Wedding_DayQuery["the_wedding_day"]["why"];

type Props = TinaQueryProps & {
  page: string;
};

export default function Why({ page, ...tinaProps }: Props) {
  const { data } = useTina(tinaProps);

  const why = data[page].why as WhySection;
  const link = why?.link;

  return (
    <section className="py-section container flex justify-center">
      <div className="bg-white flex flex-col items-start justify-start gap-16 self-stretch rounded bg-base-light p-8 max-tablet:py-16 tablet:p-20 desktop:flex-row desktop:items-end">
        <div className="w-full tablet:basis-1/2">
          <VisualEdit
            data={why}
            field="image.src"
            altField="image.alt"
            type="image"
            className="rounded"
            sizes="(min-width: 1280px) 496px, (min-width: 768px) 1120px, 100vw"
            width={1120}
            aspectRatio={544 / 725}
          />
        </div>
        <div className="flex flex-col items-start justify-start gap-12 tablet:basis-1/2 desktop:gap-20">
          <TinaHeading
            className="items-start text-start"
            {...(why?.heading ?? {})}
          />
          <div className="flex flex-col items-start justify-start gap-8 self-stretch">
            <VisualEdit
              data={why}
              field="body"
              type="md"
              className="font-body text-body-m text-primary text-opacity-80"
            />
            {link?.href ? (
              <Link href={link.href} target={link.target ?? undefined}>
                <VisualEdit data={link} field="label" type="string" />
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
