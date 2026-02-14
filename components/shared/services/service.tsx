import Link from "@components/core/link";
import VisualEdit from "@components/core/visual-edit";
import clsx from "clsx";
import NextLink from "next/link";

type Props = {
  serviceUrl: string;
  className?: string;
  image: {
    src: string;
    alt?: string | null;
  };
  title: string;
  subtitle: string;
};

export default function Service({ serviceUrl, className, ...service }: Props) {
  return (
    <div
      className={clsx([
        "flex flex-col items-center justify-start gap-8 max-tablet:min-w-[250px] tablet:gap-20",
        className,
      ])}
    >
      <NextLink className="group overflow-hidden rounded" href={serviceUrl}>
        <VisualEdit
          type="image"
          data={service}
          field="image.src"
          altField="image.alt"
          className="rounded object-cover transition group-hover:scale-110 tablet:w-full"
          aspectRatio={267 / 341}
          width={426}
        />
      </NextLink>
      <div className="flex flex-col items-center justify-start gap-6 self-stretch">
        <div className="flex flex-col items-center justify-start gap-2 self-stretch">
          <VisualEdit
            type="md"
            data={service}
            field="title"
            className="self-stretch text-center font-display text-display-2xs text-primary desktop:text-display-xs"
          />
          <VisualEdit
            type="string"
            data={service}
            field="subtitle"
            className="text-xs self-stretch text-center font-body text-body-s font-normal text-primary/80"
          />
        </div>
        <Link href={serviceUrl}>Ver programa</Link>
      </div>
    </div>
  );
}
