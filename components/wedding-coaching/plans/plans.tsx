import UnconnectedHeading from "@components/core/unconnected-heading";
import ItemList from "@components/shared/plans/item-list";
import Plan from "../../shared/plans/plan";

export default function Plans() {
  return (
    <section className="py-section container mx-auto flex flex-col items-center justify-start gap-20">
      <UnconnectedHeading
        className="col-span-6 col-start-4 items-center text-center"
        caption="Wedding coaching"
        subtitle="El límite de las posibilidades, tu imaginación"
        title={
          <>
            Libera tu creatividad y <br />
            <em>asegura cada detalle</em>
          </>
        }
      />
      <div className="desktop:grid-full flex w-full flex-col gap-12">
        <Plan
          className="col-start-2"
          name="fundamental-coaching"
          onlinePrice={95}
          inPersonPrice={120}
          title={
            <>
              <i>Fundamental</i> coaching
            </>
          }
          description={
            <>
              Se trata de un servicio rápido y directo para solventar temas
              puntuales.
              <br />
              <br />
              Celebraremos una sesión con una de nuestras coordinadoras para
              resolver dudas, enfoques o planteamientos para que podáis
              cercioraros de tomar la decisión adecuada para cualquier aspecto o
              detalle de vuestra boda.
            </>
          }
          includes={
            <>
              <ItemList>
                <b>1 sesión de 45 minutos</b>
              </ItemList>
              <ItemList>
                1 informe final en PDF con puntos clave de la sesión y
                recomendaciones.
              </ItemList>
              <ItemList type="more">
                <b>Bonus: &nbsp;</b>Guía para novios o descargable plantillas
              </ItemList>
            </>
          }
        />
        <Plan
          className="col-start-7"
          name="premium-coaching"
          onlinePrice={179}
          inPersonPrice={220}
          title={
            <>
              <i>Premium</i> coaching
            </>
          }
          description={
            <>
              Consiste en un servicio ágil pensado para evaluar y resolver
              temáticas en profundidad.
              <br />
              <br />
              Organizaremos dos sesiones con una de nuestras coordinadoras para
              tratar cualquier aspecto de vuestra boda e impulsar la resolución
              de problemas, aportar ideas y consejos o agilizar la toma de
              decisiones.
            </>
          }
          includes={
            <>
              <ItemList>
                <b>2 sesiones de 45 minutos</b>
              </ItemList>
              <ItemList>
                1 informe final en PDF con puntos clave de la sesión y
                recomendaciones.
              </ItemList>
              <ItemList type="more">
                <b>Bonus: &nbsp;</b>Guía para novios o descargable plantillas
              </ItemList>
              <ItemList type="more">
                <b>Bonus: &nbsp;</b>Acceso a nuestra masterclass ¿Me caso, y
                ahora qué?
              </ItemList>
            </>
          }
        />
      </div>
    </section>
  );
}
