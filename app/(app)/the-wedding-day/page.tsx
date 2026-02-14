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

async function getTheWeddingDayPageData() {
  const data = await client.queries.the_wedding_day({
    relativePath: "index.md",
  });

  return convertToPlainObject(data);
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getTheWeddingDayPageData();

  return {
    ...generateMetadataHelper(data?.data.the_wedding_day.seo || {}),
    alternates: {
      canonical: "https://www.eternaprometida.com/the-wedding-day",
    },
  };
}

export default async function TheWeddingDayPage() {
  const props = await getTheWeddingDayPageData();

  if (!props.data) {
    return null;
  }

  return (
    <main>
      <ActionBar />
      <Hero {...props} page="the_wedding_day" />
      <Description {...props} page="the_wedding_day" />
      <Why {...props} page="the_wedding_day" />
      <Divider />
      <Opinions {...props} page="the_wedding_day" />
      <Divider />
      <Faq {...props} page="the_wedding_day" />
      <Divider />
    </main>
  );
}
