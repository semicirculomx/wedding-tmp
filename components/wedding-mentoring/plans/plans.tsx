import Divider from "@components/core/divider";
import UnconnectedHeading from "@components/core/unconnected-heading";
import ItemList from "@components/shared/plans/item-list";
import Plan from "@components/shared/plans/plan";
import MentoringProgramSection from "./mentoring-program-section";

export default function Plans() {
  return (
    <section className="py-section container mx-auto flex flex-col items-center justify-start gap-20">
      <div className="desktop:grid-full flex w-full flex-col gap-12">
        <UnconnectedHeading
          className="col-span-6 col-start-4 items-center text-center"
          subtitle={
            <>
              Impulsa tu negocio y transforma tu visión en resultados inmediatos
              <br />
              ¡Es momento de transformar tus ideas en logros!
            </>
          }
          title={
            <>
              Wedding <i>mentoring</i>
            </>
          }
        />
      </div>

      <div className="desktop:grid-full flex w-full flex-col gap-12">
        <Plan
          className="col-start-2"
          name="mentoring-session"
          onlinePrice={120}
          title={
            <>
              Mentoring <i>session</i>
            </>
          }
          description={
            <>
              Sesión “One to One” donde detectaremos las oportunidades de mejora
              de tu proyecto empresarial. Te aconsejaremos y llevaremos a cabo
              un pequeño análisis para que puedas poner en práctica lo
              conversado.
            </>
          }
          includes={
            <>
              <ul className="w-full">
                <MentoringProgramSection
                  duration="45 min"
                  description="¿Tienes mil ideas en tu cabeza? ¿No estás teniendo una buena rentabilidad? ¿Realizas campañas de publicidad que no te generan ningún retorno? A partir de un formulario inicial trabajaremos en tu plan de negocio dándote soluciones y herramientas fáciles de aplicar "
                  title={
                    <>
                      Sesión de <i>análisis</i>
                    </>
                  }
                ></MentoringProgramSection>
                <Divider className="!px-0 py-6" />
                <MentoringProgramSection
                  duration=""
                  description="No queremos que olvides nada, por eso, te haremos llegar un informe final en pdf donde resumiremos los puntos clave de la sesión así como nuestras recomendaciones más importantes para que puedas aplicarlas por ti mism@."
                  title="Informe resumen"
                ></MentoringProgramSection>
              </ul>
              <Divider className="!px-0 py-6" />
              <ItemList type="more">
                <b>Bonus: &nbsp;</b>
                Queremos que apliques acción por eso, tendrás acceso directo y
                gratuito a nuestra masterclass ¿Cómo ser un Wedding Planner de
                éxito?
              </ItemList>
            </>
          }
        />
        <Plan
          className="col-start-7"
          name="mentoring-program"
          onlinePrice={490}
          title={
            <>
              Mentoring <i>program</i>
            </>
          }
          description={
            <>
              Un programa completo para profesionales a partir del cual podrás
              implementar un plan de acción en tu negocio.
            </>
          }
          includes={
            <>
              <ul className="w-full">
                <MentoringProgramSection
                  duration="60 min"
                  description="Estudiaremos tu situación y la de tu negocio de manera concreta y específica para poder establecer un plan de actuación."
                  title={
                    <>
                      Sesión de <i>análisis</i>
                    </>
                  }
                ></MentoringProgramSection>
                <Divider className="!px-0 py-6" />
                <MentoringProgramSection
                  duration="90 min ⎯ 15 días después"
                  description="Elaboraremos un plan personalizado que podrás implementar desde el minuto uno y empezar a experimentar un cambio positivo en la dirección de tu negocio."
                  title={
                    <>
                      Sesión de <i>acción y desarrollo</i>
                    </>
                  }
                ></MentoringProgramSection>
                <Divider className="!px-0 py-6" />
                <MentoringProgramSection
                  duration="90 min ⎯ 30 días después"
                  description="En esta sesión de control valoraremos el estado de la implementación de los recursos aportados y resolveremos las posibles dudas que hayáis tenido durante el programa."
                  title={
                    <>
                      Sesión de <i>puesta en marcha</i>
                    </>
                  }
                ></MentoringProgramSection>
              </ul>
              <Divider className="!px-0 py-6" />
              <ItemList type="more">
                <b>Bonus: &nbsp;</b>Acceso a nuestra masterclass ¿Cómo ser un
                Wedding Planner de éxito?
              </ItemList>
            </>
          }
        />
      </div>
    </section>
  );
}
