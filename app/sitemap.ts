import type { MetadataRoute } from "next";
import { client } from "../tina/__generated__/databaseClient";
import convertToPlainObject from "../utils/convert-to-plain-object";

async function getMagazinePosts() {
  const data = await client.queries.magazine_postConnection({
    sort: "publishDate",
  });

  return convertToPlainObject(data);
}

async function getPortfolioPosts() {
  const data = await client.queries.portfolio_postConnection({
    sort: "date",
  });

  return convertToPlainObject(data);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [magazinePosts, portfolioPosts] = await Promise.all([
    getMagazinePosts(),
    getPortfolioPosts(),
  ]);

  return [
    {
      url: "https://www.eternaprometida.com",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 1,
    },
    {
      url: "https://www.eternaprometida.com/the-total-experience",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.9,
    },
    {
      url: "https://www.eternaprometida.com/the-wedding-day",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.9,
    },
    {
      url: "https://www.eternaprometida.com/the-wedding-essence",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.9,
    },
    {
      url: "https://www.eternaprometida.com/wedding-coaching",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.9,
    },
    {
      url: "https://www.eternaprometida.com/wedding-mentoring",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.9,
    },
    {
      url: "https://www.eternaprometida.com/la-firma",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: "https://www.eternaprometida.com/magazine",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...(magazinePosts.data.magazine_postConnection.edges ?? []).map((post) => ({
      url: `https://www.eternaprometida.com/magazine/${post?.node?._sys.filename}`,
      lastModified: post?.node?.publishDate,
      changeFrequency: "yearly" as "yearly",
      priority: 0.7,
    })),
    {
      url: "https://www.eternaprometida.com/portfolio",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.8,
    },
    ...(portfolioPosts.data.portfolio_postConnection.edges ?? []).map(
      (post) => ({
        url: `https://www.eternaprometida.com/portfolio/${post?.node?._sys.filename}`,
        lastModified: post?.node?.date,
        changeFrequency: "yearly" as "yearly",
        priority: 0.7,
      }),
    ),
    {
      url: "https://www.eternaprometida.com/contacto",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: "https://www.eternaprometida.com/legal/aviso-legal",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.1,
    },
    {
      url: "https://www.eternaprometida.com/legal/politica-de-privacidad",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.1,
    },
    {
      url: "https://www.eternaprometida.com/legal/politica-de-cookies",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.1,
    },
  ];
}
