import Divider from "@components/core/divider";
import ActionBar from "@components/services/action-bar";
import Description from "@components/services/description";
import Why from "@components/services/why";
import Hero from "@components/services/hero";
import Faq from "@components/shared/faq/faq";
import Opinions from "@components/shared/opinions/opinions";
import convertToPlainObject from "@utils/convert-to-plain-object";
import client from "tina/__generated__/databaseClient";
import { generateMetadataHelper } from "@utils/generateMetadataHelper";
import { Metadata } from "next";

export const revalidate = 31536000;

async function getTheTotalExperiencePageData() {
  const data = await client.queries.the_total_experience({
    relativePath: "index.md",
  });

  return convertToPlainObject(data);
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getTheTotalExperiencePageData();

  return {
    ...generateMetadataHelper(data?.data.the_total_experience.seo || {}),
    alternates: {
      canonical: "https://www.eternaprometida.com/the-total-experience",
    },
  };
}

export default async function TheTotalExperiencePage() {
  const props = await getTheTotalExperiencePageData();

  if (!props.data) {
    return null;
  }

  return (
    <main>
      <ActionBar />
      <Hero {...props} page="the_total_experience" />
      <Description {...props} page="the_total_experience" />
      <Why {...props} page="the_total_experience" />
      <Divider />
      <Opinions {...props} page="the_total_experience" />
      <Divider />
      <Faq {...props} page="the_total_experience" />
      <Divider />
    </main>
  );
}
