import UnconnectedHeading from "@components/core/unconnected-heading";
import Video from "@components/core/video";

export default async function Masterclass() {
  return (
    <section className="py-section container flex flex-col gap-14 tablet:gap-16">
      <div className="desktop:grid-full">
        <UnconnectedHeading
          caption="Masterclass"
          className="col-span-6 col-start-4 text-center"
          title={
            <>
              Descubre los <i>fundamentos</i> de la profesión
            </>
          }
        ></UnconnectedHeading>
      </div>
      <div className="desktop:grid-full">
        <Video
          className="col-span-10 col-start-2 rounded object-cover"
          src="https://res.cloudinary.com/dkp02dirk/video/upload/the_total_experience_9b4c3ed117.mp4"
        />
      </div>
    </section>
  );
}
