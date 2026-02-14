import LegalPage from "@components/legal-page/legal-page";
import convertToPlainObject from "@utils/convert-to-plain-object";
import { client } from "tina/__generated__/databaseClient";
import { generateMetadataHelper } from "@utils/generateMetadataHelper";
import { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 31536000;
export const dynamicParams = false;

async function getLegalPageData(slug: string) {
  const data = await client.queries.legal_page({
    relativePath: `${slug}.md`,
  });

  return convertToPlainObject(data);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;
  const data = await getLegalPageData(slug);

  return {
    ...generateMetadataHelper(data?.data.legal_page.seo || {}),
    alternates: {
      canonical: `https://www.eternaprometida.com/legal/${slug}`,
    },
  };
}

export async function generateStaticParams() {
  const data = await client.queries.legal_pageConnection();

  return (
    data.data.legal_pageConnection.edges?.map((edge) => ({
      slug: edge?.node?._sys.filename,
    })) ?? []
  );
}

export default async function LegalPageRoute({ params }: Props) {
  const slug = (await params).slug;
  const props = await getLegalPageData(slug);

  return <LegalPage {...props} />;
}
