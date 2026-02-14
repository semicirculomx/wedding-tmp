import { Collection } from "tinacms";
import { buildHeading } from "./shared/heading";
import { seo } from "./shared/seo";

const LegalPageCollection: Collection = {
  name: "legal_page",
  label: "👩🏼‍⚖️ Páginas legales",
  path: "content/legal-pages",
  fields: [
    seo,
    buildHeading({
      name: "hero",
      label: "Hero",
    }),
    {
      name: "body",
      label: "Contenido",
      type: "rich-text",
      isBody: true,
      required: true,
    },
  ],
  ui: {
    allowedActions: {
      create: false,
      delete: false,
    },
    router: ({ document }) => `/legal/${document._sys.filename}`,
  },
};

export default LegalPageCollection;
