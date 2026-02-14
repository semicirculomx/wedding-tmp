import convertToPlainObject from "@utils/convert-to-plain-object";
import { formatDate } from "@utils/dates";
import clsx from "clsx";
import client from "tina/__generated__/databaseClient";
import Post from "./post";

export default async function MagazineList() {
  const rawProps = await client.queries.magazine_postConnection({
    sort: "publishDate",
    last: 10,
  });

  const props = convertToPlainObject(rawProps);

  if (
    !props?.data ||
    props.data?.magazine_postConnection.edges?.length === 0 ||
    props.errors?.length
  ) {
    return null;
  }

  return (
    <section className="py-section container">
      <ul className="grid-full gap-x-0 max-tablet:gap-y-12 desktop:gap-y-8">
        {props.data.magazine_postConnection.edges?.map((post, index) => (
          <>
            <Post
              className={clsx([
                "border-primary/10",
                index % 2 === 0
                  ? "tablet:pr-4 desktop:pr-8"
                  : "tablet:border-l tablet:pl-4 desktop:pl-8",
              ])}
              title={post?.node?.title ?? ""}
              author={
                post?.node?.author ?? {
                  name: "",
                  picture: {
                    src: "",
                    alt: "",
                  },
                }
              }
              picture={{
                src: post?.node?.mainPicture?.src ?? "",
                alt: post?.node?.mainPicture?.alt ?? post?.node?.title ?? "",
              }}
              date={post?.node?.publishDate ?? ""}
              lectureTime={post?.node?.lectureTime ?? "5"}
              href={`/magazine/${post?.node?._sys.filename}`}
              arcDisabled={index % 3 === 1}
              arcInverted={index % 3 === 2}
            />
            <li
              className={clsx([
                "col-span-6 h-px w-full bg-primary/10 tablet:col-span-12",
                index % 2 === 0 && "tablet:hidden",
              ])}
            />
          </>
        ))}
      </ul>
    </section>
  );
}
