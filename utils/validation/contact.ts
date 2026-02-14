import { z } from "zod";

const PHONE_REGEX = /^\d{9}$/;
const MESSAGE_ALLOWED_CHARACTERS =
  /^[0-9A-Za-zÀ-ÖØ-öø-ÿ\s.,;:!?¡¿()"'“”‘’\-–—_/&%€$#@]+$/;
const MESSAGE_CONTAINS_SPACE = / /;

export const contactFormSchema = z.object({
  name: z.string().trim().min(1, { message: "El nombre es obligatorio." }),
  email: z.string().trim().email({ message: "El email no es válido." }),
  phone: z
    .string()
    .superRefine((value, ctx) => {
      const trimmedValue = value.trim();

      if (trimmedValue.length === 0) {
        return;
      }

      if (!PHONE_REGEX.test(trimmedValue)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "El teléfono debe tener exactamente 9 dígitos.",
        });
      }
    }),
  guests: z.string(),
  date: z.string(),
  location: z.string(),
  service: z.string(),
  message: z.string().superRefine((value, ctx) => {
    const trimmedValue = value.trim();

    if (trimmedValue.length < 30) {
      ctx.addIssue({
        code: z.ZodIssueCode.too_small,
        minimum: 30,
        type: "string",
        inclusive: true,
        message: "El mensaje debe tener al menos 30 caracteres.",
      });
    }

    if (!MESSAGE_ALLOWED_CHARACTERS.test(trimmedValue)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message:
          "El mensaje solo puede contener letras, números, espacios y signos de puntuación habituales.",
      });
    }

    if (!MESSAGE_CONTAINS_SPACE.test(trimmedValue)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "El mensaje debe contener al menos un espacio.",
      });
    }
  }),
});

export const contactRequestSchema = contactFormSchema.extend({
  page: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
export type ContactRequestData = z.infer<typeof contactRequestSchema>;
