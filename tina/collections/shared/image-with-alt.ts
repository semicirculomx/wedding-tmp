import { TinaField } from "tinacms";

type ImageWithAltFieldOptions = {
  name: string;
  label: string;
  required?: boolean;
  list?: boolean;
};

export const imageWithAltField = ({
  name,
  label,
  required = true,
  list,
}: ImageWithAltFieldOptions): TinaField => ({
  type: "object",
  name,
  label,
  required,
  ui: {
    itemProps: (item) => {
      const filename =
        item?.src?.split("/").pop() ||
        item?.src?.match(/[^/]+$/)?.[0] ||
        "Imagen";

      return {
        label: item?.alt?.trim() || filename,
      };
    },
  },
  list,
  fields: [
    {
      type: "image",
      name: "src",
      label: "Imagen",
      required,
    },
    {
      type: "string",
      name: "alt",
      label: "Texto alternativo",
    },
  ],
});
