import Masonry from "@components/core/masonry/masonry";
import Photo from "./photo";

interface Props {
  pictures: Array<{
    src: string;
    alt?: string | null;
  }>;
}

export default function Photos({ pictures }: Props) {
  return (
    <section className="py-section container">
      <Masonry>
        {pictures.map((picture) => (
          <Photo src={picture.src} alt={picture.alt ?? ""} key={picture.src} />
        ))}
      </Masonry>
    </section>
  );
}
