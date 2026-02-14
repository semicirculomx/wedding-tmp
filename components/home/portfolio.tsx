import UnconnectedHeading from "@components/core/unconnected-heading";
import SharedPortfolio from "@components/shared/portfolio/portfolio";
import convertToPlainObject from "@utils/convert-to-plain-object";
import { client } from "tina/__generated__/databaseClient";
import { Portfolio_Post } from "tina/__generated__/types";

export default async function Portfolio() {
  const rawProps = await client.queries.portfolio_postConnection({
    sort: "date",
    last: 3,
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
    <SharedPortfolio
      weddings={
        props.data.portfolio_postConnection.edges?.map(
          (post) => post?.node,
        ) as Portfolio_Post[]
      }
    >
      <UnconnectedHeading
        className="col-span-6 col-start-4 items-center text-center"
        caption="Portfolio"
        subtitle="Experiencias para recordar"
        linkText="Inspírate"
        linkUrl="/portfolio"
        title={
          <>
            Vuestra historia,
            <br />
            <em>nuestro lienzo</em>
          </>
        }
      ></UnconnectedHeading>
    </SharedPortfolio>
  );
}
