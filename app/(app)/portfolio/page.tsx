import Hero from "./sections/hero/hero";
import convertToPlainObject from "@utils/convert-to-plain-object";
import { client } from "tina/__generated__/databaseClient";
import { generateMetadataHelper } from "@utils/generateMetadataHelper";
import { Metadata } from "next";

export const revalidate = 31536000;

async function getPortfolioPageData() {
  const data = await client.queries.portfolio({
    relativePath: "index.md",
  });

  return convertToPlainObject(data);
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPortfolioPageData();

  return {
    ...generateMetadataHelper(data?.data.portfolio.seo || {}),
    alternates: {
      canonical: "https://www.eternaprometida.com/portfolio",
    },
  };
}

export default async function PortfolioPage() {
  const props = await getPortfolioPageData();

  if (!props.data) {
    return null;
  }

  return (
    <main>
      <Hero {...props} />
    </main>
  );
}
