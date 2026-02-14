"use client";

import Arc from "@components/core/arc";
import VisualEdit from "@components/core/visual-edit";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import type {
  The_Total_ExperienceQuery,
  The_Wedding_DayQuery,
  The_Wedding_EssenceQuery,
} from "tina/__generated__/types";
import { useTina } from "tinacms/dist/react";

type Props = TinaQueryProps & {
  page: string;
};

export default function Description({ page, ...tinaProps }: Props) {
  const { data } = useTina(tinaProps);

  const description = data[page].description as
    | The_Wedding_EssenceQuery["the_wedding_essence"]["description"]
    | The_Wedding_DayQuery["the_wedding_day"]["description"]
    | The_Total_ExperienceQuery["the_total_experience"]["description"];

  const includes = description.includes ?? null;
  const includesItems = includes?.items?.filter(
    (item): item is NonNullable<typeof item> => Boolean(item?.text?.trim()),
  );

  return (
    <div className="mt-section pb-section mx-4 rounded bg-beige-medium">
      <section className="container flex flex-col gap-y-20 !pt-32 tablet:!pt-56">
        <div className="relative flex justify-center">
          <img
            src="/isotype.svg"
            alt=""
            width="171"
            height="200"
            className="absolute top-1/2 z-0 -translate-y-1/2 tablet:h-[160px] tablet:w-[137px] desktop:h-[200px] desktop:w-[171px]"
          />

          <VisualEdit
            data={description}
            field="title"
            type="md"
            className="z-10 text-center font-display text-display-m text-secondary desktop:text-display-3xl"
          />
        </div>

        <div className="grid-full !gap-y-0 desktop:items-center">
          <div className="relative z-0 col-span-5 col-start-1 row-start-1 h-full tablet:col-start-2 tablet:col-end-11 desktop:col-end-9">
            <div className="absolute z-10 p-8 tablet:p-12 desktop:p-20">
              <VisualEdit
                data={description}
                field="summary"
                type="md"
                className="font-display text-display-xs text-base-light desktop:w-[350px] desktop:text-display-s"
              />
            </div>
            <VisualEdit
              data={description}
              field="summaryImage.src"
              altField="summaryImage.alt"
              type="image"
              className="relative w-full rounded tablet:aspect-[968/688] tablet:h-full desktop:absolute desktop:aspect-auto"
              sizes="(min-width: 768px) 840px, 289px"
              width={968}
              height={688}
              z-index={1}
            />
          </div>
          <div className="z-10 col-span-5 col-start-2 flex h-fit flex-col gap-4 rounded bg-base-light p-8 text-primary/80 max-desktop:mt-[-64px] max-tablet:mt-[-32px] tablet:col-start-5 tablet:col-end-12 tablet:p-12 desktop:col-start-7 desktop:col-end-12 desktop:row-start-1 desktop:my-8 desktop:p-20">
            <VisualEdit
              data={description}
              field="highlight"
              type="md"
              className="font-display text-display-2xs italic"
            />
            <VisualEdit
              data={description}
              field="body"
              type="md"
              className="font-body text-body-s"
            />
          </div>
        </div>

        <div className="tablet:grid-full flex flex-col max-tablet:gap-12 desktop:items-end">
          <div className="flex flex-col gap-8 pl-8 tablet:col-start-3 tablet:col-end-11 desktop:col-end-7">
            <VisualEdit
              data={includes ?? {}}
              field="caption"
              type="string"
              className="font-display text-display-2xs italic text-primary/80"
            />
            <ul className="flex flex-col gap-6 font-body text-body-s text-primary/80">
              {includesItems?.map((item, index) => (
                <li key={`${item.text}-${index}`} className="flex gap-2">
                  <img
                    src="/icons/check.svg"
                    alt=""
                    width="16"
                    height="16"
                    className="h-4 w-4 rounded-full bg-base-light"
                  />
                  <VisualEdit data={item} field="text" type="string" />
                </li>
              ))}
            </ul>
            <VisualEdit
              data={description}
              field="additionalInfo"
              type="md"
              className="font-body text-body-s text-primary/60"
            />
          </div>
          <Arc className="tablet:col-start-3 tablet:col-end-11 desktop:col-start-7">
            <VisualEdit
              data={includes ?? {}}
              field="image.src"
              altField="image.alt"
              type="image"
              className="rounded"
              sizes="(min-width: 1280px) 448px, (min-width: 768px) 800px, 100vw"
              width={800}
              height={1064}
            />
          </Arc>
        </div>
      </section>
    </div>
  );
}
