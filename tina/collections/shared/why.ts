import { TinaField } from "tinacms";
import { buildHeading } from "./heading";
import { imageWithAltField } from "./image-with-alt";
import { buildLinkField } from "./link";

export const whySectionField: TinaField = {
  label: "Por qué elegirnos",
  name: "why",
  type: "object",
  required: true,
  fields: [
    imageWithAltField({ name: "image", label: "Imagen" }),
    buildHeading({ name: "heading", label: "Encabezado" }),
    {
      type: "rich-text",
      name: "body",
      label: "Contenido",
      required: true,
    },
    buildLinkField({
      name: "link",
      label: "Enlace",
      required: true,
    }),
  ],
};
