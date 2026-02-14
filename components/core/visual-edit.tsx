"use client";

import { Image } from "@unpic/react";
import type { ComponentProps } from "react";
import { tinaField } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import Label, { type Props as LabelProps } from "@components/core/form/label";
import Video from "@components/core/video";

import type { ImageProps } from "@unpic/react";

export type VisualEditImage = {
  type: "image";
} & Omit<ImageProps, "src">;

type VisualEditString = {
  type: "string";
};

type VisualEditMd = {
  type: "md";
};

type VisualEditArticle = {
  type: "article";
};

type VisualEditDate = {
  type: "date";
};

type VisualEditLabel = {
  type: "label";
} & Partial<Omit<LabelProps, "className" | "children">>;

type VisualEditVideo = {
  type: "video";
} & Partial<
  Omit<ComponentProps<typeof Video>, "src" | "className" | "children">
>;

type VisualEditProps =
  | VisualEditImage
  | VisualEditString
  | VisualEditMd
  | VisualEditArticle
  | VisualEditDate
  | VisualEditLabel
  | VisualEditVideo;

type CommonProps = {
  field: string;
  data: Record<string, any>;
  className?: string;
  altField?: string;
};

function getNestedValue(obj: Record<string, any>, path: string) {
  return path.split(".").reduce((acc, key) => acc && acc[key], obj);
}

export default function VisualEdit({
  type,
  data,
  field,
  className,
  altField,
  ...props
}: VisualEditProps & CommonProps) {
  const value = getNestedValue(data, field);

  if (!value) {
    return null;
  }

  const dataTinaField = tinaField(data, field);

  switch (type) {
    case "string":
      return (
        <span data-tina-field={dataTinaField} className={className}>
          {value}
        </span>
      );

    case "md":
      return (
        <div data-tina-field={dataTinaField} className={className}>
          <TinaMarkdown content={value} />
        </div>
      );

    case "article":
      return (
        <article data-tina-field={dataTinaField} className={className}>
          <TinaMarkdown
            content={value}
            data-tina-field={dataTinaField}
            components={{
              img: (props) => (
                <Image
                  src={props?.url ?? ""}
                  alt={props?.alt}
                  layout="fullWidth"
                  sizes="(min-width: 1280px) 660px, 100vw"
                />
              ),
            }}
          />
        </article>
      );

    case "image":
      const altValue = altField ? getNestedValue(data, altField) : undefined;
      return (
        // @ts-ignore
        <Image
          data-tina-field={dataTinaField}
          className={`-outline-offset-4 ${className ?? ""}`}
          src={value}
          alt={altValue ?? ""}
          {...props}
        />
      );

    case "date":
      return (
        <span data-tina-field={dataTinaField} className={className}>
          {new Date(value).toLocaleDateString("es-ES", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </span>
      );

    case "label":
      return (
        <Label
          data-tina-field={dataTinaField}
          className={className}
          {...(props as Partial<LabelProps>)}
        >
          {value}
        </Label>
      );

    case "video":
      return (
        <Video
          data-tina-field={dataTinaField}
          className={`-outline-offset-4 ${className ?? ""}`}
          src={value}
          {...(props as Partial<ComponentProps<typeof Video>>)}
        />
      );
  }
}
