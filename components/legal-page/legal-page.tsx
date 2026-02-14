"use client";

import TinaHeading from "@components/core/tina-heading";
import VisualEdit from "@components/core/visual-edit";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import { Legal_PageQuery } from "tina/__generated__/types";
import { useTina } from "tinacms/dist/react";

type Props = TinaQueryProps<Legal_PageQuery> & {
  className?: string;
};

export default function LegalPage({ className, ...props }: Props) {
  const { data } = useTina(props);

  return (
    <>
      <section className="mt-navbar p-4">
        <div className="flex justify-center rounded bg-beige-medium py-20">
          <TinaHeading
            className="text-center"
            size="lg"
            {...data.legal_page.hero}
          />
        </div>
      </section>
      <section className="py-section grid-full container">
        <VisualEdit
          className="col-span-6 tablet:col-span-12 desktop:col-span-6 desktop:col-start-4"
          data={data.legal_page}
          field="body"
          type="article"
        />
      </section>
    </>
  );
}
