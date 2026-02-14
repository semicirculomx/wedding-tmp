import ActionBar from "@components/contact/action-bar";
import Form from "./sections/form";
import convertToPlainObject from "@utils/convert-to-plain-object";
import type { Metadata } from "next";
import { client } from "tina/__generated__/databaseClient";
import { generateMetadataHelper } from "@utils/generateMetadataHelper";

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
      canonical: "https://www.eternaprometida.com/contacto",
    },
  };
}

export default async function ContactPage() {
  const props = await getContactPageData();

  return (
    <main>
      <ActionBar />
      <Form {...props} />
    </main>
  );
}
