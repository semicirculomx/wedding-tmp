import FormSuccess from "@components/shared/form-section/form-success";
import convertToPlainObject from "@utils/convert-to-plain-object";
import { generateMetadataHelper } from "@utils/generateMetadataHelper";
import type { Metadata } from "next";
import { client } from "tina/__generated__/databaseClient";

export const revalidate = 31536000;

async function getContactPageData() {
  const rawProps = await client.queries.contact({
    relativePath: "index.md",
  });

  return convertToPlainObject(rawProps);
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getContactPageData();

  return {
    ...generateMetadataHelper(data?.data.contact.seo || {}),
    alternates: {
      canonical: "https://www.eternaprometida.com/contacto/ok",
    },
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function ContactPage() {
  const props = await getContactPageData();

  return (
    <main>
      <FormSuccess isVisible className="h-screen" />
    </main>
  );
}
