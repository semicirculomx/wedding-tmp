import { Collection } from "tinacms";
import { buildHeading } from "./shared/heading";
import { seo } from "./shared/seo";
import { imageWithAltField } from "./shared/image-with-alt";

const NotFoundCollection: Collection = {
  name: "not_found",
  label: "404",
  path: "content/not-found",
  fields: [
    seo,
    buildHeading({
      name: "hero",
      label: "Hero",
      extraFields: [
        imageWithAltField({
          label: "Imagen",
          name: "image",
          required: true,
        }),
      ],
    }),
  ],
  ui: {
    allowedActions: {
      create: false,
      delete: false,
    },
    router: () => "/404",
  },
};

export default NotFoundCollection;
