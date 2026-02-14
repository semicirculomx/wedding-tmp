"use client";

import VisualEdit from "@components/core/visual-edit";
import TwoColsSection from "@components/shared/two-cols-section";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import { Wedding_MentoringQuery } from "tina/__generated__/types";
import { useTina } from "tinacms/dist/react";

export default function ProfessionalConsulting(
  tinaProps: TinaQueryProps<Wedding_MentoringQuery>,
) {
  const { data } = useTina(tinaProps);
  const { professional_consulting } = data.wedding_mentoring;

  return (
    <TwoColsSection
      aspectRatio={429 / 572}
      reverse
      heading={professional_consulting.heading}
      image={professional_consulting.image}
    >
      <div className="mt-20 font-body text-body-m text-primary/80">
        <VisualEdit data={professional_consulting} field="body" type="md" />
      </div>
    </TwoColsSection>
  );
}
