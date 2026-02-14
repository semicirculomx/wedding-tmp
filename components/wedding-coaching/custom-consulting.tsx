"use client";

import VisualEdit from "@components/core/visual-edit";
import TwoColsSection from "@components/shared/two-cols-section";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import { Wedding_CoachingQuery } from "tina/__generated__/types";
import { useTina } from "tinacms/dist/react";

export default function CustomConsulting(
  tinaProps: TinaQueryProps<Wedding_CoachingQuery>,
) {
  const { data } = useTina(tinaProps);
  const { custom_consulting } = data.wedding_coaching;

  return (
    <TwoColsSection
      aspectRatio={429 / 572}
      reverse
      heading={custom_consulting.heading}
      image={custom_consulting.image}
    >
      <div className="mt-20 font-body text-body-m text-primary/80">
        <VisualEdit data={custom_consulting} field="body" type="md" />
      </div>
    </TwoColsSection>
  );
}
