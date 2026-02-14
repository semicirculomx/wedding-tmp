// import Divider from "@components/core/divider";
import Essence from "@components/firm/essence";
import Hero from "@components/firm/hero";
import Quote from "@components/firm/quote";
import Team from "@components/firm/team/team";
import ContactButton from "@components/shared/contact-button";
import Services from "@components/shared/services/services";
import convertToPlainObject from "@utils/convert-to-plain-object";
// import Training from "@components/shared/training";
import client from "tina/__generated__/databaseClient";
import { generateMetadataHelper } from "@utils/generateMetadataHelper";
import { Metadata } from "next";

export const revalidate = 31536000;

async function getTheFirmPageData() {
  const data = await client.queries.firm({
    relativePath: "index.md",
  });

  return convertToPlainObject(data);
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getTheFirmPageData();

  return {
    ...generateMetadataHelper(data?.data.firm.seo || {}),
    alternates: {
      canonical: "https://www.eternaprometida.com/la-firma",
    },
  };
}

export default async function FirmPage() {
  const props = await getTheFirmPageData();

  if (!props.data) {
    return null;
  }

  return (
    <main>
      <ContactButton />
      <Hero {...props} />
      <Essence {...props} />
      <Quote />
      <Team {...props} />
      <Services {...props} page="firm" />
      {/* <Divider />
      <Training /> */}
    </main>
  );
}
