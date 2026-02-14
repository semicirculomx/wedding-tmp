"use client";

import VisualEdit from "@components/core/visual-edit";
import TwoColsSection from "@components/shared/two-cols-section";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import { FirmQuery } from "tina/__generated__/types";
import { useTina } from "tinacms/dist/react";

export default function FirmEssence(tinaProps: TinaQueryProps<FirmQuery>) {
  const { data } = useTina(tinaProps);
  const { essence } = data.firm;

  return (
    <TwoColsSection
      aspectRatio={3 / 5}
      heading={essence.heading}
      image={essence.image}
    >
      <>
        <div className="mt-12 font-display text-display-xs text-primary tablet:mt-20">
          <VisualEdit data={essence} field="title" type="md" />
        </div>
        <div className="mt-2 font-caption font-medium text-primary">
          <VisualEdit data={essence} field="subtitle" type="string" />
        </div>
        <div className="mt-8 font-body text-body-m text-primary/80">
          <VisualEdit data={essence} field="body" type="md" />
        </div>
      </>
    </TwoColsSection>
  );
}
