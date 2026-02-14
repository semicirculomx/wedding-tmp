import { TinaQueryProps } from "@interfaces/tina-query-props";
import { HomeQuery } from "tina/__generated__/types";
import Posts from "./posts";
import HeadingMagazineSectionHero from "./heading";

export default function Magazine(tinaProps: TinaQueryProps<HomeQuery>) {
  return (
    <section className="py-section flex flex-col gap-20">
      <div className="tablet:grid-full container flex flex-col items-center justify-start">
        <HeadingMagazineSectionHero {...tinaProps} />
        <Posts className="col-span-8 hidden gap-8 tablet:flex desktop:gap-16" />
      </div>
      <Posts className="no-scrollbar flex space-x-8 overflow-x-auto px-8 tablet:hidden" />
    </section>
  );
}
