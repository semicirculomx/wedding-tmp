import { Metadata } from "next";

interface SEOData {
  title?: string | null;
  description?: string | null;
  index?: boolean | null;
  follow?: boolean | null;
}

export function generateMetadataHelper(seoData: SEOData): Metadata {
  return {
    title: seoData.title || "",
    description: seoData.description || "",
    robots: {
      index: seoData.index !== false,
      follow: seoData.follow !== false,
    },
  };
}
