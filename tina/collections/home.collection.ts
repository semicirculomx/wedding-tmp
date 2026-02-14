import { Collection, TinaField } from "tinacms";
import { buildHeading } from "./shared/heading";
import { buildOpinions } from "./shared/opinions";
import { seo } from "./shared/seo";
import { servicesSection } from "./shared/services";
import { imageWithAltField } from "./shared/image-with-alt";

const heroField: TinaField = {
  label: "Hero",
  name: "hero",
  type: "object",
  required: true,
  fields: [
    imageWithAltField({ name: "image", label: "Imagen" }),
    {
      type: "rich-text",
      name: "title",
      label: "Título",
      required: true,
      isBody: true,
    },
    {
      type: "rich-text",
      name: "subtitle",
      label: "Subtítulo",
      required: true,
      isBody: true,
    },
  ],
};

const HomeCollection: Collection = {
  name: "home",
  label: "Home",
  path: "content/home",
  fields: [
    seo,
    heroField,
    buildHeading({
      name: "firm",
      label: "Firma",
      extraFields: [
        {
          name: "body",
          label: "Contenido",
          type: "rich-text",
          required: true,
        },
        imageWithAltField({ name: "image", label: "Imagen" }),
      ],
    }),
    servicesSection,
    buildOpinions(),
    buildHeading({ name: "magazine", label: "Magazine" }),
  ],
  ui: {
    allowedActions: {
      create: false,
      delete: false,
    },
    router: () => "/",
  },
};

export default HomeCollection;
