import { TinaField } from "tinacms";

export const faq: TinaField = {
  label: "FAQ",
  name: "faq",
  type: "object",
  required: true,
  fields: [
    {
      name: "questions",
      label: "Preguntas",
      type: "object",
      list: true,
      required: true,
      ui: {
        itemProps: (item) => ({ label: item?.question || "Nueva pregunta" }),
      },
      fields: [
        {
          name: "question",
          label: "Pregunta",
          type: "string",
          required: true,
        },
        {
          name: "answer",
          label: "Respuesta",
          type: "string",
          required: true,
        },
      ],
    },
  ],
};
