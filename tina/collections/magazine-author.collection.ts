import { Collection } from "tinacms";
import { imageWithAltField } from "./shared/image-with-alt";

const MagazineAuthorCollection: Collection = {
  name: "magazine_author",
  label: "✍🏻 Magazine > Redactores",
  path: "content/magazine/authors",
  fields: [
    {
      type: "string",
      label: "Nombre",
      name: "name",
      required: true,
    },
    imageWithAltField({ name: "picture", label: "Imagen" }),
  ],
  ui: {
    global: true,
  },
};

export default MagazineAuthorCollection;
