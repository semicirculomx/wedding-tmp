import { Collection } from "tinacms";
import { seo } from "./shared/seo";
import { imageWithAltField } from "./shared/image-with-alt";

const PortfolioPostCollection: Collection = {
  name: "portfolio_post",
  label: "🏞️ Portfolio > Posts",
  path: "content/portfolio/posts",
  fields: [
    seo,
    {
      type: "string",
      label: "Título",
      name: "title",
      required: true,
    },
    {
      type: "string",
      label: "Pareja",
      name: "couple",
      required: true,
    },
    {
      type: "string",
      label: "Fotógrafo",
      name: "photographer",
      required: true,
    },
    imageWithAltField({
      name: "mainPicture",
      label: "Imágen principal",
    }),
    imageWithAltField({
      name: "pictures",
      label: "Imágenes",
      list: true,
    }),
    {
      type: "datetime",
      label: "Fecha de publicación",
      name: "date",
      required: true,
    },
  ],
  ui: {
    // BUG tinacms: not working router for portfolio collection
    // router: ({ document }) => {
    //   return `/portfolio/${document._sys.filename.replace(".md", "")}`;
    // },
  },
};

export default PortfolioPostCollection;
