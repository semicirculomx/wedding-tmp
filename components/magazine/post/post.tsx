"use client";

import VisualEdit from "@components/core/visual-edit";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import { Magazine_PostQuery } from "tina/__generated__/types";
import { useTina } from "tinacms/dist/react";
import Author from "../shared/author";

export default function Post(props: TinaQueryProps<Magazine_PostQuery>) {
  const { data } = useTina<Magazine_PostQuery>(props);

  return (
    <section className="mt-navbar py-section grid-full container !gap-y-20">
      <div className="col-span-6 flex flex-col items-center gap-8 tablet:col-span-12 desktop:col-span-8 desktop:col-start-3">
        <h1 className="text-center font-display text-display-s text-primary desktop:text-display-m">
          <VisualEdit data={data.magazine_post} field="title" type="string" />
        </h1>
        <Author {...data.magazine_post} />
      </div>
      <div className="col-span-6 tablet:col-span-12 desktop:col-span-10 desktop:col-start-2">
        <VisualEdit
          data={data.magazine_post}
          field="mainPicture.src"
          altField="mainPicture.alt"
          type="image"
          className="rounded"
        />
      </div>

      <VisualEdit
        className="col-span-6 tablet:col-span-12 desktop:col-span-6 desktop:col-start-4"
        data={data.magazine_post}
        field="body"
        type="article"
      />
    </section>
  );
}
