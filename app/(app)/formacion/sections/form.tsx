"use client";

import Input from "@components/core/form/input";
import FormItem from "@components/core/form/item";
import Label from "@components/core/form/label";
import FormFooter from "@components/shared/form-section/form-footer";
import FormSection from "@components/shared/form-section/form-section";
import FormSuccess from "@components/shared/form-section/form-success";
import { zodResolver } from "@hookform/resolvers/zod";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { TrainingQuery } from "tina/__generated__/types";
import { useTina } from "tinacms/dist/react";
import { z } from "zod";

const schema = z.object({
  name: z.string(),
  email: z.string().email(),
  phone: z.string(),
  message: z.string(),
});

type FormData = z.infer<typeof schema>;

function TrainingFormSection(tinaProps: TinaQueryProps<TrainingQuery>) {
  const { data } = useTina(tinaProps);

  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string>();

  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting, isDirty, isValid },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data: FormData) {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, page: "Formación" }),
      });

      const _data = await response.json();

      if (response.ok) {
        setSuccess(true);
        setError(undefined);
      } else {
        setError(_data.message);
      }
    } catch (e) {
      setError("Ooops! Algo salió mal.");
    }
  }

  return (
    <FormSection heading={data.training.form}>
      <div className="relative col-span-5">
        <form
          className="flex flex-col gap-8 py-16"
          onSubmit={handleSubmit(onSubmit)}
          method="post"
        >
          <FormItem>
            <Label>Nombre*</Label>
            <Input type="text" {...register("name")} />
          </FormItem>

          <div className="flex flex-col gap-8 tablet:flex-row">
            <FormItem>
              <Label>Correo electrónico*</Label>
              <Input {...register("email")} />
            </FormItem>
            <FormItem>
              <Label>Teléfono</Label>
              <Input type="tel" {...register("phone")} />
            </FormItem>
          </div>

          <FormItem>
            <Label>Mensaje*</Label>
            <Input as="textarea" {...register("message")} />
          </FormItem>
          <FormFooter
            error={error}
            isDirty={isDirty}
            isValid={isValid}
            isSubmitting={isSubmitting}
          />
        </form>
        <FormSuccess
          isVisible={success}
          className="absolute top-0 z-10 h-full"
        />
      </div>
    </FormSection>
  );
}

export default TrainingFormSection;
