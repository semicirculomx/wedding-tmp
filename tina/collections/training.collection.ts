import { Collection } from "tinacms";
import { faq } from "./shared/faq";
import { buildHeading } from "./shared/heading";
import { buildOpinions } from "./shared/opinions";
import { seo } from "./shared/seo";

const TrainingCollection: Collection = {
  name: "training",
  label: "Formación",
  path: "content/training",
  fields: [
    seo,
    buildOpinions(),
    buildHeading({
      name: "curriculum",
      label: "Temario",
      extraFields: [
        {
          name: "list",
          label: "Temas",
          type: "object",
          required: true,
          list: true,
          ui: {
            itemProps: (item) => ({ label: item?.title || "Nueva sección" }),
          },
          fields: [
            {
              name: "title",
              label: "Título",
              type: "string",
              required: true,
            },
            {
              name: "sections",
              label: "Secciones",
              type: "string",
              list: true,
              required: true,
            },
          ],
        },
      ],
    }),
    faq,
    buildHeading({ label: "Formulario", name: "form" }),
  ],
  ui: {
    allowedActions: {
      create: false,
      delete: false,
    },
    router: () => "/formacion",
  },
};

export default TrainingCollection;
