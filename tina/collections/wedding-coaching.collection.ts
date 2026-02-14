import { Collection } from "tinacms";
import { faq } from "./shared/faq";
import { hero1Field } from "./shared/hero-1-field";
import { buildOpinions } from "./shared/opinions";
import { seo } from "./shared/seo";
import { buildHeading } from "./shared/heading";
import { imageWithAltField } from "./shared/image-with-alt";

const WeddingCoachingCollection: Collection = {
  name: "wedding_coaching",
  label: "Wedding coaching",
  path: "content/wedding-coaching",
  fields: [
    seo,
    hero1Field,
    {
      label: "Asesoramiento Profesional",
      name: "custom_consulting",
      type: "object",
      required: true,
      fields: [
        buildHeading({ name: "heading", label: "Encabezado" }),
        {
          type: "rich-text",
          name: "body",
          label: "Contenido",
          required: true,
          isBody: true,
        },
        imageWithAltField({ name: "image", label: "Imagen" }),
      ],
    },
    buildOpinions(),
    faq,
  ],
  ui: {
    allowedActions: {
      create: false,
      delete: false,
    },
    router: () => "/wedding-coaching",
  },
};

export default WeddingCoachingCollection;
