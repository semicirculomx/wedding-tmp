import UnconnectedHeading from "@components/core/unconnected-heading";
import Posts from "./posts";

interface Props {
  posts: {
    title: string;
    picture: {
      src: string;
      alt?: string | null;
    };
    slug: string;
  }[];
}

export default function Cross({ posts }: Props) {
  return (
    <section className="py-section">
      <div className="container flex flex-col items-center">
        <div className="tablet:grid-full">
          <UnconnectedHeading
            className="col-span-6 col-start-4 items-center text-center"
            caption="Magazine"
            title={
              <>
                <span className="italic">Quizás</span>
                te interese...
              </>
            }
          ></UnconnectedHeading>
        </div>
        <Posts className="tablet:grid-full mt-20 hidden" posts={posts} />
      </div>
      <Posts
        posts={posts}
        className="no-scrollbar mt-16 flex space-x-8 overflow-x-auto px-8 tablet:hidden"
      />
    </section>
  );
}
