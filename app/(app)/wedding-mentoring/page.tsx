import Divider from "@components/core/divider";
import ContactButton from "@components/shared/contact-button";
import Faq from "@components/shared/faq/faq";
import Opinions from "@components/shared/opinions/opinions";
import Hero from "@components/wedding-mentoring/hero";
import Plans from "@components/wedding-mentoring/plans/plans";
import ProfessionalConsulting from "@components/wedding-mentoring/professional-consulting";
import convertToPlainObject from "@utils/convert-to-plain-object";
import client from "tina/__generated__/databaseClient";
import { generateMetadataHelper } from "@utils/generateMetadataHelper";
import { Metadata } from "next";

export const revalidate = 31536000;

async function getWeddingMentoringPageData() {
  const rawProps = await client.queries.wedding_mentoring({
    relativePath: "index.md",
  });

  return convertToPlainObject(rawProps);
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getWeddingMentoringPageData();

  return {
    ...generateMetadataHelper(data?.data.wedding_mentoring.seo || {}),
    alternates: {
      canonical: "https://www.eternaprometida.com/wedding-mentoring",
    },
  };
}

export default async function Page() {
  const props = await getWeddingMentoringPageData();

  if (!props.data.wedding_mentoring) {
    return null;
  }

  return (
    <main>
      <ContactButton />
      <Hero {...props} />
      <ProfessionalConsulting {...props} />
      <Divider />
      <Plans />
      <Divider />
      <Opinions {...props} page="wedding_mentoring" />
      <Divider />
      <Faq {...props} page="wedding_mentoring" />
    </main>
  );
}
