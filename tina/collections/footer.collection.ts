import { Collection } from "tinacms";
import { imageWithAltField } from "./shared/image-with-alt";
import { buildHeading } from "./shared/heading";
import { buildLinkField } from "./shared/link";

const FooterCollection: Collection = {
  name: "footer",
  label: "⚙️ Footer",
  path: "content/global",
  fields: [
    buildHeading({ name: "heading", label: "Encabezado" }),
    {
      label: "Galería",
      name: "gallery",
      type: "object",
      list: true,
      required: true,
      ui: {
        itemProps: (item) => ({
          label: item?.image?.alt?.trim() || item?.image?.src || "Imagen",
        }),
      },
      fields: [imageWithAltField({ name: "image", label: "Imagen" })],
    },

    buildLinkField({
      name: "navigation",
      label: "Navegación",
      list: true,
    }),
    {
      label: "Newsletter",
      name: "newsletter",
      type: "object",
      required: true,
      fields: [
        {
          type: "rich-text",
          name: "title",
          label: "Título",
          required: true,
        },
        {
          type: "string",
          name: "consentText",
          label: "Texto de consentimiento",
          ui: {
            component: "textarea",
          },
        },
        buildLinkField({
          name: "policyLink",
          label: "Enlace de privacidad",
          required: true,
        }),
      ],
    },

    buildLinkField({
      name: "legalLinks",
      label: "Enlaces legales",
      list: true,
    }),
  ],
  ui: {
    global: true,
    allowedActions: {
      create: false,
      delete: false,
    },
  },
};

export default FooterCollection;
