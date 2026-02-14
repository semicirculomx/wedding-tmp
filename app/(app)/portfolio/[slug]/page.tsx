import Divider from "@components/core/divider";
import Hero from "@components/portfolio/wedding/hero";
import Photos from "@components/portfolio/wedding/photos/photos";
import CtaActionBar from "@components/shared/cta-action-bar";
import convertToPlainObject from "@utils/convert-to-plain-object";
import { notFound } from "next/navigation";
import { client } from "tina/__generated__/databaseClient";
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

async function getPortfolioPostPageData(slug: string) {
  const data = await client.queries.portfolio_post({
    relativePath: `${slug}.md`,
  });

  return convertToPlainObject(data);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = await getSlug(params);
  const data = await getPortfolioPostPageData(slug);

  return {
    ...generateMetadataHelper(data?.data.portfolio_post.seo || {}),
    alternates: {
      canonical: `https://www.eternaprometida.com/portfolio/${slug}`,
    },
  };
}

export async function generateStaticParams() {
  const data = await client.queries.portfolio_postConnection();

  return (
    data.data.portfolio_postConnection.edges?.map((edge) => ({
      slug: edge?.node?._sys.filename,
    })) ?? []
  );
}

export default async function WeddingPage({ params }: Props) {
  const slug = await getSlug(params);
  const props = await getPortfolioPostPageData(slug);

  if (!props.data) {
    return notFound();
  }

  const wedding = props.data.portfolio_post;

  return (
    <main>
      <CtaActionBar
        title="Nos encantaría crear algo único para ti, ¿hablamos?"
        subtitle="Solicita información y presupuesto personalizado"
        cta="Reserva una sesión gratuita"
        ctaUrl="/contacto"
      />
      <Hero {...props} />
      <Photos pictures={wedding.pictures ?? []} />
      <Divider />
    </main>
  );
}
