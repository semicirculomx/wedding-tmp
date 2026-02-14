import { Collection } from "tinacms";
import { seo } from "./shared/seo";
import { imageWithAltField } from "./shared/image-with-alt";

const MagazinePostCollection: Collection = {
  name: "magazine_post",
  label: "✍🏻 Magazine > Posts",
  path: "content/magazine/posts",
  fields: [
    seo,
    {
      type: "string",
      label: "Título",
      name: "title",
      required: true,
    },
    imageWithAltField({
      name: "mainPicture",
      label: "Imagen principal",
    }),
    {
      type: "string",
      label: "Tiempo de lectura",
      name: "lectureTime",
      required: true,
    },
    {
      type: "reference",
      label: "Redactor",
      name: "author",
      required: true,
      collections: ["magazine_author"],
    },
    {
      type: "datetime",
      label: "Fecha de publicación",
      name: "publishDate",
      required: true,
    },
    {
      type: "rich-text",
      label: "Cuerpo",
      name: "body",
      isBody: true,
      required: true,
    },
  ],
  ui: {
    router: ({ document }) => {
      return `/magazine/${document._sys.filename.replace(".md", "")}`;
    },
  },
};

export default MagazinePostCollection;
