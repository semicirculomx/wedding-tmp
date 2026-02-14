"use client";

import UnconnectedHeading from "@components/core/unconnected-heading";
import { FaqSection } from "@interfaces/faq-section";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import { useTina } from "tinacms/dist/react";
import FaqItem from "./faq-item";

type Props = TinaQueryProps & {
  page: string;
};

export default function Faq({ page, ...tinaProps }: Props) {
  const { data } = useTina(tinaProps);
  const faq = data[page].faq as FaqSection;

  return (
    <section className="desktop:grid-full py-section container flex flex-col gap-12 tablet:gap-16">
      <UnconnectedHeading
        className="col-start-1 col-end-5"
        caption="Preguntas frecuentes"
        subtitle="¿Tienes alguna duda no resuelta? Estamos aquí para ayudarte, así que no dudes en contactarnos."
        linkText="Envíanos tu consulta"
        linkUrl="/contacto"
        title={
          <span>
            Conócenos más,
            <br />
            <em>decide mejor</em>
          </span>
        }
      />
      <ul className="col-start-6 col-end-12">
        {faq.questions.map((item: FaqSection["questions"][number], index) => (
          <FaqItem key={item.question} index={index} {...item} />
        ))}
      </ul>
    </section>
  );
}
