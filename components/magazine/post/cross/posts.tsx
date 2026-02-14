import Post from "@components/shared/magazine/post";

interface Props {
  className?: string;
  posts: {
    title: string;
    picture: {
      src: string;
      alt?: string | null;
    };
    slug: string;
  }[];
}

export default function Posts({ className, posts }: Props) {
  return (
    <ul className={className}>
      {posts.map((post, index) => (
        <Post
          class="col-span-4"
          title={post.title}
          picture={post.picture}
          href={`/magazine/${post.slug}`}
          arcDisabled={index === 1}
          arcInverted={index === 2}
        />
      ))}
    </ul>
  );
}
