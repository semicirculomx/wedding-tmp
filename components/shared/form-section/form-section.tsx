import TinaHeading, { TinaHeadingProps } from "@components/core/tina-heading";
import VisualEdit from "@components/core/visual-edit";
import Video from "@components/core/video";

type Props = {
  children: React.ReactNode;
  heading: TinaHeadingProps & { video?: string | null };
};

export default function FormSection({ children, heading }: Props) {
  const videoSrc =
    heading?.video ??
    "https://res.cloudinary.com/dkp02dirk/video/upload/contacto_form_ca9405f230.mp4";
  const videoClassName =
    "-z-10 absolute h-full w-full object-cover tablet:min-h-[700px] tablet:h-full desktop:min-h-0";

  return (
    <section
      className="desktop:grid-full py-section container flex flex-col"
      id="contacto"
    >
      <div className="relative col-span-5 col-start-2 overflow-hidden rounded">
        {heading?.video ? (
          <VisualEdit
            type="video"
            data={heading}
            field="video"
            className={videoClassName}
          />
        ) : (
          <Video src={videoSrc} className={videoClassName} />
        )}

        <TinaHeading
          className="overlay top-0 z-10 flex h-full w-full flex-col gap-1 p-8 text-base-light tablet:p-12 desktop:p-20"
          {...heading}
        />
      </div>
      {children}
    </section>
  );
}
