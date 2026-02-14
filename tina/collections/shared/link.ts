import { TinaField } from "tinacms";

type LinkField = (options?: {
  label?: string;
  name?: string;
  list?: boolean;
  required?: boolean;
}) => TinaField;

export const buildLinkField: LinkField = ({
  label,
  name,
  list,
  required,
} = {}) => ({
  label: label ?? "Enlace",
  name: name ?? "link",
  type: "object",
  component: "group",
  required: required ?? false,
  itemProps: (item: { label: any }) => ({
    label: item?.label || "Enlace",
  }),
  list: list ?? false,
  fields: [
    {
      type: "string",
      name: "label",
      label: "Texto",
      required: true,
    },
    {
      type: "string",
      name: "href",
      label: "URL",
      required: true,
    },
    {
      type: "string",
      name: "target",
      label: "Destino",
      defaultValue: "_self",
      ui: {
        component: "select",
        options: [
          { label: "Misma pestaña", value: "_self" },
          { label: "Nueva pestaña", value: "_blank" },
        ],
      },
    },
  ],
});
