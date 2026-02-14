import { Collection } from "tinacms";
import { buildHeading } from "./shared/heading";
import { seo } from "./shared/seo";

const ContactCollection: Collection = {
  name: "contact",
  label: "Contacto",
  path: "content/contact",
  fields: [
    seo,

    {
      type: "object",
      name: "form",
      label: "Formulario",
      fields: [
        buildHeading({
          name: "heading",
          label: "Heading",
          extraFields: [
            {
              type: "string",
              name: "video",
              label: "Video",
              required: true,
            },
          ],
        }),

        {
          type: "object",
          name: "labels",
          label: "Etiquetas",
          fields: [
            {
              type: "string",
              name: "name",
              label: "Nombre",
              required: true,
            },
            {
              type: "string",
              name: "email",
              label: "Correo electrónico",
              required: true,
            },
            {
              type: "string",
              name: "phone",
              label: "Teléfono",
              required: true,
            },
            {
              type: "string",
              name: "guests",
              label: "Número de invitados",
              required: true,
            },
            {
              type: "string",
              name: "date",
              label: "Fecha de la boda",
              required: true,
            },
            {
              type: "string",
              name: "location",
              label: "Lugar de la boda",
              required: true,
            },
            {
              type: "string",
              name: "services",
              label: "Servicios",
              required: true,
            },
            {
              type: "string",
              name: "message",
              label: "Mensaje",
              required: true,
            },
          ],
        },
        {
          type: "object",
          name: "button",
          label: "Botón",
          fields: [
            {
              type: "string",
              name: "idle",
              label: "Texto por defecto",
              required: true,
            },
            {
              type: "string",
              name: "loading",
              label: "Texto enviando",
              required: true,
            },
          ],
        },
      ],
    },
  ],
  ui: {
    allowedActions: {
      create: false,
      delete: false,
    },
    router: () => "/contacto",
  },
};

export default ContactCollection;
