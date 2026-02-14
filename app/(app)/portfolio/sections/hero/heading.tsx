"use client";

import TinaHeading from "@components/core/tina-heading";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import { PortfolioQuery } from "tina/__generated__/types";

const PortfolioHeroHeading = (tinaProps: TinaQueryProps<PortfolioQuery>) => {
  return (
    <TinaHeading
      size="lg"
      className="col-span-6 col-start-4 text-center"
      {...tinaProps.data.portfolio.hero}
    />
  );
};

export default PortfolioHeroHeading;
