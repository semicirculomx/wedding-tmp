"use client";

import FormSection from "@components/shared/form-section/form-section";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import { ContactQuery } from "tina/__generated__/types";
import { tinaField, useTina } from "tinacms/dist/react";
import Input from "@components/core/form/input";
import FormItem from "@components/core/form/item";
import Radio from "@components/core/form/radio";
import FormFooter from "@components/shared/form-section/form-footer";
import VisualEdit from "@components/core/visual-edit";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import {
  contactFormSchema,
  type ContactFormData,
} from "@utils/validation/contact";

type ContactFormCmsFields = {
  labels: {
    name: string;
    email: string;
    phone: string;
    guests: string;
    date: string;
    location: string;
    services: string;
    message: string;
  };
  button: {
    idle: string;
    loading: string;
  };
};

const WeddingDatePicker = dynamic(() => import("./wedding-date-picker"), {
  loading: () => (
    <div className="h-[46px] w-full animate-pulse border-b border-primary/10 pb-4 pt-2" />
  ),
  ssr: false,
});

function ContactFormSection(tinaProps: TinaQueryProps<ContactQuery>) {
  const { data } = useTina(tinaProps);
  const router = useRouter();

  const formContent = data.contact.form as ContactQuery["contact"]["form"] &
    ContactFormCmsFields;

  const [error, setError] = useState<string>();

  const {
    handleSubmit,
    register,
    control,
    formState: { isSubmitting, isDirty, isValid },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  async function onSubmit(data: ContactFormData) {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          phone: data.phone.trim(),
          message: data.message.trim(),
          page: "Contacto",
        }),
      });

      const _data = await response.json();

      if (response.ok) {
        setError(undefined);
        router.push("/contacto/ok");
      } else {
        setError(_data.message);
      }
    } catch (e) {
      setError("Ooops! Algo salió mal.");
    }
  }

  const buttonDataTinaField = tinaField(formContent.button, "idle");

  return (
    <FormSection heading={formContent.heading}>
      <div className="relative col-span-5">
        <form
          className="flex flex-col gap-8 py-16"
          onSubmit={handleSubmit(onSubmit)}
          action=""
          method="POST"
        >
          <FormItem>
            <VisualEdit data={formContent} field="labels.name" type="label" />
            <Input type="text" {...register("name", { required: true })} />
          </FormItem>

          <div className="flex flex-col gap-8 tablet:flex-row">
            <FormItem>
              <VisualEdit
                data={formContent}
                field="labels.email"
                type="label"
              />
              <Input {...register("email", { required: true })} />
            </FormItem>
            <FormItem>
              <VisualEdit
                data={formContent}
                field="labels.phone"
                type="label"
              />
              <Input type="tel" {...register("phone")} />
            </FormItem>
          </div>

          <div className="flex flex-col gap-8 tablet:flex-row">
            <div className="flex basis-1/2 gap-8">
              <FormItem>
                <VisualEdit
                  data={formContent}
                  field="labels.guests"
                  type="label"
                />
                <Input type="number" {...register("guests")} />
              </FormItem>
              <FormItem>
                <VisualEdit
                  data={formContent}
                  field="labels.date"
                  type="label"
                />
                <Controller
                  name="date"
                  control={control}
                  defaultValue=""
                  render={({ field }) => (
                    <WeddingDatePicker
                      name={field.name}
                      value={field.value ?? ""}
                      onChange={(newValue) => field.onChange(newValue)}
                      onBlur={field.onBlur}
                    />
                  )}
                />
              </FormItem>
            </div>
            <FormItem className="basis-1/2">
              <VisualEdit
                data={formContent}
                field="labels.location"
                type="label"
              />
              <Input type="text" {...register("location")} />
            </FormItem>
          </div>

          <FormItem className="gap-4">
            <VisualEdit
              data={formContent}
              field="labels.services"
              type="label"
              as="legend"
            />
            <div className="flex flex-wrap gap-2">
              <Radio
                {...register("service")}
                id="service1"
                value="The Total Experience"
              />
              <Radio
                {...register("service")}
                id="service2"
                value="The Wedding Essence"
              />
              <Radio
                {...register("service")}
                id="service3"
                value="The Wedding Day"
              />
              <Radio
                {...register("service")}
                id="service4"
                value="No lo tengo claro"
              />
            </div>
          </FormItem>
          <FormItem>
            <VisualEdit
              data={formContent}
              field="labels.message"
              type="label"
            />
            <Input as="textarea" {...register("message", { required: true })} />
          </FormItem>
          <FormFooter
            error={error}
            isDirty={isDirty}
            isValid={isValid}
            isSubmitting={isSubmitting}
            buttonText={
              isSubmitting
                ? formContent.button.loading
                : formContent.button.idle
            }
            buttonDataTinaField="button"
          />
        </form>
      </div>
    </FormSection>
  );
}

export default ContactFormSection;
