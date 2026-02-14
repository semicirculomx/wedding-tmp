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

async function getTheWeddingEssencePageData() {
  const data = await client.queries.the_wedding_essence({
    relativePath: "index.md",
  });

  return convertToPlainObject(data);
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getTheWeddingEssencePageData();

  return {
    ...generateMetadataHelper(data?.data.the_wedding_essence.seo || {}),
    alternates: {
      canonical: "https://www.eternaprometida.com/the-wedding-essence",
    },
  };
}

export default async function TheWeddingEssencePage() {
  const props = await getTheWeddingEssencePageData();

  if (!props.data) {
    return null;
  }

  return (
    <main>
      <ActionBar />
      <Hero {...props} page="the_wedding_essence" />
      <Description {...props} page="the_wedding_essence" />
      <Why {...props} page="the_wedding_essence" />
      <Divider />
      <Opinions {...props} page="the_wedding_essence" />
      <Divider />
      <Faq {...props} page="the_wedding_essence" />
      <Divider />
    </main>
  );
}
