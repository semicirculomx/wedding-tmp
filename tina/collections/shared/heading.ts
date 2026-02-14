import { TinaField } from "tinacms";
import { buildLinkField } from "./link";

type BuildHeading = (options: {
  label: string;
  name: string;
  extraFields?: Array<TinaField>;
}) => TinaField;

export const buildHeading: BuildHeading = ({
  label,
  name,
  extraFields = [],
}) => ({
  label,
  name,
  type: "object",
  component: "group",
  required: true,
  fields: [
    {
      type: "rich-text",
      name: "caption",
      label: "Caption",
      isBody: true,
    },
    {
      type: "rich-text",
      name: "title",
      label: "Título",
      required: true,
    },
    {
      type: "rich-text",
      name: "subtitle",
      label: "Subtítulo",
    },
    buildLinkField(),
    ...extraFields,
  ],
});
