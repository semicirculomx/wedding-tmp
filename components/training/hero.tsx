import UnconnectedHeading from "@components/core/unconnected-heading";
import Hero1 from "@components/shared/heroes/hero-1";

export default function TrainingHero() {
  return (
    <Hero1 imageSrc="https://res.cloudinary.com/dkp02dirk/image/upload/training_hero_9d3a2744c8.png">
      <div className="flex flex-col gap-8">
        <UnconnectedHeading
          size="lg"
          caption="Programa de formación Para profesionales"
          title={
            <>
              Strategic Wedding <i>Management</i>
            </>
          }
          subtitle={
            <>
              Convierte tu creatividad en un <i>negocio rentable</i>
            </>
          }
        ></UnconnectedHeading>
      </div>
    </Hero1>
  );
}
