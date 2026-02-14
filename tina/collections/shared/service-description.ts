import { TinaField } from "tinacms";
import { imageWithAltField } from "./image-with-alt";

type BuildServiceDescriptionOptions = {
  name?: string;
  label?: string;
};

const buildListItemfield = (): TinaField => ({
  type: "object",
  name: "items",
  label: "Elementos",
  list: true,
  required: true,
  ui: {
    itemProps: (item) => ({
      label: item?.text?.trim() || "Elemento",
    }),
  },
  fields: [
    {
      type: "string",
      name: "text",
      label: "Texto",
      required: true,
    },
  ],
});

export const buildServiceDescription = ({
  name = "description",
  label = "Descripción",
}: BuildServiceDescriptionOptions = {}): TinaField => ({
  type: "object",
  name,
  label,
  required: true,
  fields: [
    {
      type: "rich-text",
      name: "title",
      label: "Título",
      required: true,
    },
    {
      type: "rich-text",
      name: "summary",
      label: "Resumen",
      required: true,
    },
    imageWithAltField({ name: "summaryImage", label: "Imagen destacada" }),
    {
      type: "rich-text",
      name: "highlight",
      label: "Texto destacado",
      required: true,
    },
    {
      type: "rich-text",
      name: "body",
      label: "Descripción",
      required: true,
    },
    {
      type: "object",
      name: "includes",
      label: "Incluye",
      required: true,
      fields: [
        {
          type: "string",
          name: "caption",
          label: "Caption",
          required: true,
        },
        buildListItemfield(),
        imageWithAltField({ name: "image", label: "Imagen" }),
      ],
    },
    {
      type: "rich-text",
      name: "additionalInfo",
      label: "Información adicional",
      required: true,
    },
  ],
});
