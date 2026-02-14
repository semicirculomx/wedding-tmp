import TinaHeading, { TinaHeadingProps } from "@components/core/tina-heading";
import VisualEdit from "@components/core/visual-edit";
import clsx from "clsx";

interface Props {
  columns?: 4 | 6 | 8;
  data: TinaHeadingProps & {
    image: {
      src: string;
      alt?: string | null;
    };
  };
}

const classesByColumns = {
  4: "tablet:col-span-4 tablet:col-start-5",
  6: "tablet:col-span-6 tablet:col-start-4",
  8: "tablet:col-span-8 tablet:col-start-3",
};

export default function FullImageHero({ columns, data }: Props) {
  return (
    <section className="pt-navbar h-svh">
      <div className="relative h-full p-4">
        <div className="relative h-full">
          <VisualEdit
            className="absolute z-0 h-full w-full rounded object-cover"
            type="image"
            layout="fullWidth"
            data={data}
            field="image.src"
            altField="image.alt"
          />
          <div className="tablet:grid-full container relative z-10 flex h-full items-end justify-center py-8 tablet:py-12 desktop:py-16">
            <TinaHeading
              size="lg"
              {...data}
              className={clsx(
                "col-span-6 col-start-4 text-center text-base-light",
                columns && classesByColumns[columns],
              )}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
