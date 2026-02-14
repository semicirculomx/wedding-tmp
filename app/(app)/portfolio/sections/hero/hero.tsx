import convertToPlainObject from "@utils/convert-to-plain-object";
import { client } from "tina/__generated__/databaseClient";
import { Portfolio_Post, PortfolioQuery } from "tina/__generated__/types";
import PortfolioList from "./list";
import PortfolioHeroHeading from "./heading";
import { TinaQueryProps } from "@interfaces/tina-query-props";

export default async function PortfolioHero(
  tinaProps: TinaQueryProps<PortfolioQuery>,
) {
  const rawProps = await client.queries.portfolio_postConnection({
    sort: "date",
  });

  const props = convertToPlainObject(rawProps);

  if (
    !props?.data ||
    props.data?.portfolio_postConnection.edges?.length === 0 ||
    props.errors?.length
  ) {
    return null;
  }

  return (
    <section className="py-section container flex flex-col justify-between gap-12">
      <div className="mt-navbar tablet:grid-full items-center justify-start">
        <PortfolioHeroHeading {...tinaProps} />
      </div>

      <PortfolioList
        weddings={
          props.data.portfolio_postConnection.edges?.map(
            (wedding) => wedding?.node,
          ) as Portfolio_Post[]
        }
      />
    </section>
  );
}
