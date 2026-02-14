import { TinaField } from "tinacms";
import { buildHeading } from "./heading";
import { imageWithAltField } from "./image-with-alt";

type BuildOpinions = () => TinaField;

export const buildOpinions: BuildOpinions = () =>
  buildHeading({
    label: "Opiniones",
    name: "opinions",
    extraFields: [
      {
        name: "opinions",
        label: "Opiniones",
        type: "object",
        list: true,
        ui: {
          itemProps: (item) => ({ label: item?.couple || "Nueva opinión" }),
        },
        fields: [
          {
            name: "couple",
            label: "Pareja",
            type: "string",
            required: true,
          },
          {
            name: "date",
            label: "Fecha",
            type: "string",
            required: true,
          },
          {
            name: "title",
            label: "Título",
            type: "string",
            required: true,
          },
          {
            name: "body",
            label: "Contenido",
            type: "string",
            required: true,
            ui: {
              component: "textarea",
            },
          },
          imageWithAltField({ name: "photo", label: "Foto" }),
        ],
      },
    ],
  });
