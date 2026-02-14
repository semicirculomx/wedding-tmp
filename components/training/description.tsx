import UnconnectedHeading from "@components/core/unconnected-heading";
import { Image } from "@unpic/react";

const pictureSrc =
  "https://res.cloudinary.com/dkp02dirk/image/upload/training_description_b581d97ce7.png";

export default function TrainingDescription() {
  return (
    <section className="py-section container flex flex-col gap-14 tablet:gap-16">
      <div className="desktop:grid-full">
        <UnconnectedHeading
          caption="Descripción"
          className="col-span-6 col-start-4 text-center"
          title={
            <>
              Diseña la estrategia que <i>rentabilizará tu visión creativa</i>
            </>
          }
        />
      </div>
      <div className="desktop:grid-full flex flex-col gap-8 desktop:gap-20">
        <div className="col-span-5 col-start-2">
          <Image
            className="rounded"
            alt="María Fernanda Pastor Caballero, directora de la firma Eterna Prometida"
            src={pictureSrc}
            aspectRatio={509 / 347}
            width={1183}
            sizes="(min-width: 1280px) 443px, (min-width: 768px) 1183px, 100vw"
          />
        </div>
        <div className="col-span-5 text-body-m text-primary/80">
          <p>
            Strategic Wedding Management es un curso dirigido por María Fernanda
            Pastor Caballero, directora de la firma Eterna Prometida. Está
            enfocado a todos aquellos que desean obtener conocimientos
            avanzados, validados por la experiencia de más de una década en este
            campo y aplicarlos con eficacia en el ámbito laboral.
          </p>
          <p>
            Aprenderás de la mano de profesionales en activo las funciones y
            características de la planificación, diseño y coordinación de bodas:
            metodología, herramientas, recursos y el enfoque más meticuloso para
            establecerte y consolidarte en un mercado emergente. Desvelaremos el
            funcionamiento interno del negocio para que optimices el rendimiento
            en costes, tiempo y energía invertida en cada una de las fases.
          </p>
          <p>
            El objetivo es que adquieras la capacitación teórica con ejemplos
            prácticos reales para dimensionar la verdadera magnitud y
            complejidad de cada proyecto y puedas ofrecer un servicio distintivo
            con una amplia proyección de crecimiento.
          </p>
        </div>
      </div>
    </section>
  );
}
