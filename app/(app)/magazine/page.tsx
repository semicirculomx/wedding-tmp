import List from "@components/magazine/list/list";
import convertToPlainObject from "@utils/convert-to-plain-object";
import { client } from "tina/__generated__/databaseClient";
import Hero from "./sections/hero";
import { generateMetadataHelper } from "@utils/generateMetadataHelper";
import { Metadata } from "next";

export const revalidate = 31536000;

async function getMagazinePageData() {
  const data = await client.queries.magazine({
    relativePath: "index.md",
  });

  return convertToPlainObject(data);
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getMagazinePageData();

  return {
    ...generateMetadataHelper(data?.data.magazine.seo || {}),
    alternates: {
      canonical: "https://www.eternaprometida.com/magazine",
    },
  };
}

export default async function Magazine() {
  const props = await getMagazinePageData();

  if (!props.data) {
    return null;
  }

  return (
    <main>
      <Hero {...props} />
      <List />
    </main>
  );
}
