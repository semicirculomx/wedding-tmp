import Divider from "@components/core/divider";
import CtaActionBar from "@components/shared/cta-action-bar";
import Faq from "@components/shared/faq/faq";
import Opinions from "@components/shared/opinions/opinions";
import Curriculum from "@components/training/curriculum/curriculum";
import Description from "@components/training/description";
import Form from "./sections/form";
import Hero from "@components/training/hero";
import Masterclass from "@components/training/masterclass";
import convertToPlainObject from "@utils/convert-to-plain-object";
import client from "tina/__generated__/databaseClient";
import { generateMetadataHelper } from "@utils/generateMetadataHelper";
import { Metadata } from "next";

export const revalidate = 31536000;

async function getTrainingPageData() {
  const data = await client.queries.training({
    relativePath: "index.md",
  });

  return convertToPlainObject(data);
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getTrainingPageData();

  return {
    ...generateMetadataHelper(data?.data.training.seo || {}),
    alternates: {
      canonical: "https://www.eternaprometida.com/formacion",
    },
  };
}

export default async function TrainingPage() {
  const props = await getTrainingPageData();

  if (!props.data) {
    return null;
  }

  return (
    <main>
      <CtaActionBar
        title="Próxima convocatoria 2024/2025"
        subtitle="Plazas limitadas"
        cta="Recibe información"
        ctaUrl="#contacto"
      />
      <Hero />
      <Description />
      <Divider />
      <Masterclass />
      <Divider />
      <Opinions {...props} page="training" />
      <Divider />
      <Curriculum {...props} />
      <Divider />
      <Faq {...props} page="training" />
      <Divider />
      <Form {...props} />
    </main>
  );
}
