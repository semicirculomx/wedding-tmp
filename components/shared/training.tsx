import UnconnectedHeading from "@components/core/unconnected-heading";
import { Image } from "@unpic/react";

const pictureSrc =
  "https://res.cloudinary.com/dkp02dirk/image/upload/formacion_1ce27ed8af.png";

export default function Training() {
  return (
    <section className="py-section grid-full container !gap-y-0 desktop:items-center">
      <div className="col-span-5 col-start-1 row-start-1 tablet:col-end-11 desktop:col-end-10">
        <Image
          className="w-full rounded"
          src={pictureSrc}
          alt=""
          sizes="(min-width: 768px) 968px, 289px"
          layout="fullWidth"
        />
      </div>
      <div className="z-10 col-span-5 col-start-2 h-fit rounded bg-base-light p-8 max-desktop:mt-[-64px] max-tablet:mt-[-32px] tablet:col-start-3 tablet:col-end-13 tablet:p-12 desktop:col-start-8 desktop:row-start-1 desktop:p-20">
        <UnconnectedHeading
          caption="Formación"
          subtitle="Nuestro programa Strategic Wedding Management te ayudará a convertir la pasión del artista en la precisión del maestro."
          linkText="Conoce el programa"
          linkUrl="/formacion"
          title={
            <>
              Prepárate para dominar el arte de las
              <span className="italic"> bodas con alma</span>
            </>
          }
        ></UnconnectedHeading>
      </div>
    </section>
  );
}
