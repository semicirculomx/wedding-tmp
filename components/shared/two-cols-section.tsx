import Arc from "@components/core/arc";
import TinaHeading, { TinaHeadingProps } from "@components/core/tina-heading";
import VisualEdit, { VisualEditImage } from "@components/core/visual-edit";
import clsx from "clsx";

interface Props {
  aspectRatio: number;
  reverse?: boolean;
  children?: React.ReactNode;
  heading: TinaHeadingProps;
  image: React.ComponentProps<typeof VisualEdit>["data"];
}

export default function TwoColsSection({
  reverse = false,
  aspectRatio,
  children,
  heading,
  image,
}: Props) {
  return (
    <section className="desktop:grid-full py-section container flex justify-center">
      <div
        className={clsx([
          "col-span-10 col-start-2 flex flex-col gap-12 rounded bg-base-light px-8 py-16 tablet:gap-16 tablet:px-12 tablet:py-[88px] desktop:items-end desktop:px-20 desktop:py-20",
          { "desktop:flex-row-reverse": reverse, "desktop:flex-row": !reverse },
        ])}
      >
        <div className="flex flex-col desktop:basis-1/2">
          <TinaHeading {...heading} className="max-w-[400px]" />
          {children}
        </div>
        <Arc className="desktop:basis-1/2">
          <VisualEdit
            data={image}
            field="src"
            altField="alt"
            type="image"
            className="rounded"
            sizes="(min-width: 768px) 1120px, (min-width: 1280px) 496px, 608px"
            width={1120}
            aspectRatio={aspectRatio}
          />
        </Arc>
      </div>
    </section>
  );
}
