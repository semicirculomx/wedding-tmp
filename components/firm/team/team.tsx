"use client";

import Member from "./member";
import { FirmQuery } from "tina/__generated__/types";
import { TinaQueryProps } from "@interfaces/tina-query-props";
import { useTina } from "tinacms/dist/react";
import TinaHeading from "@components/core/tina-heading";

export default function Team(tinaProps: TinaQueryProps<FirmQuery>) {
  const { data } = useTina(tinaProps);

  return (
    <section className="grid-full py-section container flex grid-rows-[repeat(2,auto)] justify-center !gap-y-16 tablet:!gap-y-20">
      <div className="bg-white col-span-6 col-start-1 row-span-2 row-start-1 rounded bg-base-light max-tablet:mx-2 tablet:col-span-10 tablet:col-start-2"></div>

      <TinaHeading
        className="col-span-4 col-start-2 row-start-1 pt-16 text-center tablet:col-start-5 tablet:pt-28"
        {...data.firm.team}
      />
      <div className="grid-full col-span-6 col-start-1 row-start-2 !gap-y-12 pb-28 tablet:col-end-13">
        <Member
          className="col-span-3 tablet:col-span-6 desktop:col-span-3 desktop:col-start-4"
          firstname="Maria Fernanda"
          lastname="Pastor Caballero"
          role="CEO & Directora creativa"
          picture="https://res.cloudinary.com/dkp02dirk/image/upload/m_fernanda_pastor_9c262afd26.png"
          arcInverted
        />
        <Member
          className="col-span-3 tablet:col-span-6 desktop:col-span-3"
          firstname="Brigitte Estefanía"
          lastname="Marín Guzñay"
          role="Producción y montaje"
          picture="https://res.cloudinary.com/dkp02dirk/image/upload/brigitte_marin_412df8e47a.png"
        />
      </div>
    </section>
  );
}
