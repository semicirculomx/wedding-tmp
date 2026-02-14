"use client";

import VisualEdit from "@components/core/visual-edit";
import Divider from "@components/core/divider";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import Link from "next/link";
import { useTina } from "tinacms/dist/react";
import Social from "@components/shared/social";
import Form from "./form";
import { FooterQuery } from "tina/__generated__/types";
import TinaHeading from "@components/core/tina-heading";

export default function Footer(tinaProps: TinaQueryProps<FooterQuery>) {
  const { data } = useTina(tinaProps);
  const footer = data.footer;
  const heading = footer.heading;
  const gallery =
    footer.gallery?.filter(
      (item): item is NonNullable<typeof item> => !!item,
    ) ?? [];
  const navigation =
    footer.navigation?.filter(
      (item): item is NonNullable<typeof item> => !!item,
    ) ?? [];
  const newsletter = footer.newsletter;
  const legalLinks =
    footer.legalLinks?.filter(
      (item): item is NonNullable<typeof item> => !!item,
    ) ?? [];

  const galleryItems = gallery.length > 0 ? [...gallery, ...gallery] : [];

  return (
    <footer className="py-section flex flex-col gap-20 pb-20">
      <div className="container mx-auto desktop:grid desktop:grid-cols-12">
        <TinaHeading
          {...heading}
          className="items-center text-center desktop:col-span-6 desktop:col-start-4"
        />
      </div>

      <div className="no-scrollbar mx-auto flex gap-4 overflow-x-auto px-8">
        {galleryItems.map((item, index) => (
          <div className="shrink-0" key={index}>
            <VisualEdit
              data={item}
              field="image.src"
              altField="image.alt"
              type="image"
              key={`${item.image.src}-${index}`}
              className="rounded"
              width={280}
              height={280}
              sizes="(min-width: 768px) 280px, 144px"
            />
          </div>
        ))}
      </div>

      <Divider />

      <div className="container flex flex-col items-center gap-4 gap-y-16 desktop:flex-row desktop:items-start desktop:gap-x-16">
        <img src="/isotype-bordered.svg" title="" height={96} width={70} />

        <ul className="grid h-fit grid-flow-col grid-rows-[repeat(5,auto)] gap-8 text-center font-body text-body-s text-primary/80 desktop:mx-16 desktop:mt-4 desktop:flex-1 desktop:grid-cols-[repeat(2,auto)] desktop:gap-x-16 desktop:gap-y-2 desktop:text-start">
          {navigation.map((item) => (
            <li className="h-fit" key={`${item.href}-${item.label}`}>
              <Link href={item.href} target={item.target ?? undefined}>
                <VisualEdit
                  data={item}
                  field="label"
                  type="string"
                  className="font-body text-body-s text-primary/80"
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex flex-col items-center gap-6 desktop:flex-1 desktop:items-start">
          <VisualEdit
            data={newsletter}
            field="title"
            type="md"
            className="font-display text-display-xs text-primary"
          />
          <Form />
          <div className="font-body text-body-xs text-primary/60">
            <VisualEdit
              data={newsletter}
              field="consentText"
              type="string"
              className="inline text-primary/60"
            />{" "}
            <a
              className="text-primary/80"
              href={newsletter.policyLink.href}
              target={newsletter.policyLink.target ?? undefined}
            >
              <VisualEdit
                data={newsletter.policyLink}
                field="label"
                type="string"
                className="text-primary/80"
              />
            </a>
          </div>
        </div>
      </div>

      <Divider />

      <div className="container mx-auto flex flex-col items-center justify-center gap-16 desktop:flex-row desktop:justify-between">
        <div className="font-caption font-medium text-primary/40">
          {`© ${new Date().getFullYear()} Eterna Prometida`}
        </div>
        <div className="flex flex-col items-center justify-center gap-6 desktop:flex-row desktop:gap-16">
          {legalLinks.map((item) => (
            <a
              key={`${item.href}-${item.label}`}
              target={item.target ?? undefined}
              className="font-body text-body-s text-primary/60"
              href={item.href}
            >
              <VisualEdit
                data={item}
                field="label"
                type="string"
                className="font-body text-body-s text-primary/60"
              />
            </a>
          ))}
        </div>
        <Social />
      </div>
    </footer>
  );
}
