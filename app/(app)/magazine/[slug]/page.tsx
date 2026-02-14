import PostContain from "@components/magazine/post/post";
import convertToPlainObject from "@utils/convert-to-plain-object";
import { notFound } from "next/navigation";
import client from "tina/__generated__/databaseClient";
import { generateMetadataHelper } from "@utils/generateMetadataHelper";
import { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 31536000;

async function getSlug(params: Promise<{ slug: string }>) {
  const encodedSlug = (await params).slug;
  return decodeURIComponent(encodedSlug);
}

async function getMagazinePostPageData(slug: string) {
  const data = await client.queries.magazine_post({
    relativePath: `${slug}.md`,
  });

  return convertToPlainObject(data);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = await getSlug(params);
  const data = await getMagazinePostPageData(slug);

  return {
    ...generateMetadataHelper(data?.data.magazine_post.seo || {}),
    alternates: {
      canonical: `https://www.eternaprometida.com/magazine/${slug}`,
    },
  };
}

export async function generateStaticParams() {
  const data = await client.queries.magazine_postConnection();

  return (
    data.data.magazine_postConnection.edges?.map((edge) => ({
      slug: edge?.node?._sys.filename,
    })) ?? []
  );
}

export default async function MagazinePostPage({ params }: Props) {
  const slug = await getSlug(params);
  const props = await getMagazinePostPageData(slug);

  if (!props.data) {
    return notFound();
  }

  return (
    <main>
      <PostContain {...props} />
    </main>
  );
}
