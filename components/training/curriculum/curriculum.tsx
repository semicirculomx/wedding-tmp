"use client";

import clsx from "clsx";
import Topic from "./topic";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import { TrainingQuery } from "tina/__generated__/types";
import { useTina } from "tinacms/dist/react";
import TinaHeading from "@components/core/tina-heading";
import { Fragment } from "react";

export default function Curriculum(tinaProps: TinaQueryProps<TrainingQuery>) {
  const { data } = useTina(tinaProps);

  const { list, ...heading } = data.training.curriculum;

  return (
    <section className="py-section container flex flex-col gap-12 tablet:gap-16">
      <div className="desktop:grid-full">
        <TinaHeading
          className="col-span-6 col-start-4 text-center"
          {...heading}
        />
      </div>
      <ul className="desktop:grid-full flex flex-col gap-8">
        {list.map((topic, index) => (
          <Fragment key={index}>
            <Topic
              topic={topic}
              index={index}
              className={clsx([
                {
                  "col-start-2": index % 2 === 0,
                  "col-start-7 -translate-x-8 border-l border-primary/10 pl-8":
                    index % 2 !== 0,
                },
              ])}
            />
            <hr
              className={clsx([
                "col-span-10 col-start-2 border-primary/10",
                {
                  "desktop:hidden": index % 2 === 0,
                  hidden: index === list.length - 1,
                },
              ])}
            />
          </Fragment>
        ))}
      </ul>
    </section>
  );
}
