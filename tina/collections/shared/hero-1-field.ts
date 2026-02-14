import { TinaField } from "tinacms";
import { buildHeading } from "./heading";
import { imageWithAltField } from "./image-with-alt";

export const hero1Field: TinaField = buildHeading({
  label: "Hero",
  name: "hero",
  extraFields: [
    imageWithAltField({ name: "image", label: "Imagen" }),
  ],
});
