import { TinaField } from "tinacms";
import { buildHeading } from "./heading";
import { imageWithAltField } from "./image-with-alt";

const buildService = ({
  name,
  label,
}: {
  name: string;
  label: string;
}): TinaField => ({
  type: "object",
  name,
  label,
  required: true,
  fields: [
    imageWithAltField({ name: "image", label: "Imagen" }),
    {
      type: "rich-text",
      name: "title",
      label: "Título",
      required: true,
    },
    {
      type: "string",
      name: "subtitle",
      label: "Subtitle",
      required: true,
    },
  ],
});

export const servicesSection: TinaField = buildHeading({
  label: "Servicios",
  name: "services",
  extraFields: [
    buildService({ name: "the_wedding_essence", label: "The Wedding Essence" }),
    buildService({
      name: "the_total_experience",
      label: "The Total Experience",
    }),
    buildService({ name: "the_wedding_day", label: "The Wedding Day" }),
    buildService({ name: "wedding_coaching", label: "Wedding Coaching" }),
    buildService({ name: "wedding_mentoring", label: "Wedding Mentoring" }),
  ],
});
