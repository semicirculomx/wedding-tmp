import { Collection } from "tinacms";
import { faq } from "./shared/faq";
import { buildOpinions } from "./shared/opinions";
import { seo } from "./shared/seo";
import { hero1Field } from "./shared/hero-1-field";
import { buildHeading } from "./shared/heading";
import { imageWithAltField } from "./shared/image-with-alt";

const WeddingMentoringCollection: Collection = {
  name: "wedding_mentoring",
  label: "Wedding mentoring",
  path: "content/wedding-mentoring",
  fields: [
    seo,
    hero1Field,
    {
      label: "Profesional Consulting",
      name: "professional_consulting",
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
    router: () => "/wedding-mentoring",
  },
};

export default WeddingMentoringCollection;
