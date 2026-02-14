import Divider from "@components/core/divider";
import ContactButton from "@components/shared/contact-button";
import Faq from "@components/shared/faq/faq";
import Opinions from "@components/shared/opinions/opinions";
import CustomConsulting from "@components/wedding-coaching/custom-consulting";
import Hero from "@components/wedding-coaching/hero";
import Plans from "@components/wedding-coaching/plans/plans";
import convertToPlainObject from "@utils/convert-to-plain-object";
import client from "tina/__generated__/databaseClient";
import { generateMetadataHelper } from "@utils/generateMetadataHelper";
import { Metadata } from "next";

export const revalidate = 31536000;

async function getWeddingCoachingPageData() {
  const data = await client.queries.wedding_coaching({
    relativePath: "index.md",
  });

  return convertToPlainObject(data);
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getWeddingCoachingPageData();

  return {
    ...generateMetadataHelper(data?.data.wedding_coaching.seo || {}),
    alternates: {
      canonical: "https://www.eternaprometida.com/wedding-coaching",
    },
  };
}

export default async function WeddingCoachingPage() {
  const props = await getWeddingCoachingPageData();

  if (!props.data) {
    return null;
  }

  return (
    <main>
      <ContactButton />
      <Hero {...props} />
      <CustomConsulting {...props} />
      <Divider />
      <Plans />
      <Divider />
      <Opinions {...props} page="wedding_coaching" />
      <Divider />
      <Faq {...props} page="wedding_coaching" />
    </main>
  );
}
