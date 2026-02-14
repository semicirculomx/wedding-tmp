import Divider from "@components/core/divider";
import Firm from "@components/home/firm";
import Hero from "@components/home/hero/hero";
import Magazine from "./sections/magazine/magazine";
import Portfolio from "@components/home/portfolio";
import Press from "@components/home/press";
import Quote from "@components/home/quote";
import ContactButton from "@components/shared/contact-button";
import Opinions from "@components/shared/opinions/opinions";
import Services from "@components/shared/services/services";
// import Training from "@components/shared/training";
import convertToPlainObject from "@utils/convert-to-plain-object";
import client from "tina/__generated__/databaseClient";
import { generateMetadataHelper } from "@utils/generateMetadataHelper";
import { Metadata } from "next";

export const revalidate = 31536000;

async function getHomePageData() {
  const rawProps = await client.queries.home({
    relativePath: "index.md",
  });

  return convertToPlainObject(rawProps);
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getHomePageData();

  return {
    ...generateMetadataHelper(data?.data.home.seo || {}),
    alternates: {
      canonical: "https://www.eternaprometida.com",
    },
  };
}

export default async function Page() {
  const props = await getHomePageData();

  if (!props.data.home) {
    return null;
  }

  return (
    <main>
      <ContactButton />
      <Hero {...props} />
      <Firm {...props} />
      <Divider />
      <Services {...props} page="home" />
      <Divider />
      <Quote />
      <Divider />
      <Portfolio />
      {/* <Divider />
      <Training /> */}
      <Divider />
      <Magazine {...props} />
      <Divider />
      <Opinions {...props} page="home" />
      <Divider />
      <Press />
    </main>
  );
}
