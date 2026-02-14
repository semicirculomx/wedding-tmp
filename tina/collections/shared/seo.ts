import { TinaField } from "tinacms";

export const seo: TinaField = {
  label: "SEO",
  name: "seo",
  type: "object",
  fields: [
    {
      name: "title",
      label: "Título",
      type: "string",
    },
    {
      name: "description",
      label: "Descripción",
      type: "string",
      ui: {
        component: "textarea",
      },
    },
    {
      name: "index",
      label: "Index",
      type: "boolean",
      description: "Indicate if the page should be indexed by robots",
      required: false,
      ui: {
        component: "toggle",
      },
    },
    {
      name: "follow",
      label: "Follow",
      type: "boolean",
      description: "Indicate if the page links should be followed by robots",
      required: false,
      ui: {
        component: "toggle",
      },
    },
  ],
};
