import Post from "@components/shared/magazine/post";
import convertToPlainObject from "@utils/convert-to-plain-object";

import client from "tina/__generated__/databaseClient";

interface Props {
  className?: string;
}

export default async function Posts({ className }: Props) {
  const rawProps = await client.queries.magazine_postConnection({
    sort: "publishDate",
    last: 2,
  });

  const props = convertToPlainObject(rawProps);

  if (!props.data || props.errors?.length) {
    return null;
  }

  return (
    <ul className={className}>
      {props.data.magazine_postConnection.edges?.map((post, index) => (
        <Post
          key={post?.node?.id}
          class="shrink basis-1/2"
          title={post?.node?.title ?? ""}
          picture={{
            src: post?.node?.mainPicture?.src ?? "",
            alt: post?.node?.mainPicture?.alt ?? undefined,
          }}
          href={`/magazine/${post?.node?._sys.filename}`}
          arcInverted={index % 2 === 1}
        />
      ))}
    </ul>
  );
}
