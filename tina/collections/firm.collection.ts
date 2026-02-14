import { Collection } from "tinacms";
import { buildHeading } from "./shared/heading";
import { hero1Field } from "./shared/hero-1-field";
import { seo } from "./shared/seo";
import { servicesSection } from "./shared/services";
import { imageWithAltField } from "./shared/image-with-alt";

const FirmCollection: Collection = {
  name: "firm",
  label: "La firma",
  path: "content/firm",
  fields: [
    seo,
    hero1Field,
    {
      label: "Esencia",
      name: "essence",
      type: "object",
      required: true,
      fields: [
        buildHeading({ name: "heading", label: "Encabezado" }),
        {
          type: "rich-text",
          name: "title",
          label: "Título",
          required: true,
          isBody: true,
        },
        {
          type: "string",
          name: "subtitle",
          label: "Subtítulo",
          isBody: true,
        },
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
    buildHeading({ name: "team", label: "Equipo" }),
    servicesSection,
  ],
  ui: {
    allowedActions: {
      create: false,
      delete: false,
    },
    router: () => "/la-firma",
  },
};

export default FirmCollection;
