import Video from "@components/core/video";

export default function Quote() {
  return (
    <section className="py-section">
      <div className="h-section relative">
        <div className="absolute z-0 h-full w-full px-4">
          <Video
            className="h-full w-full rounded object-cover"
            src="https://res.cloudinary.com/dkp02dirk/video/upload/v1730647132/1103_wnzzai.mov"
          />
        </div>
        <div className="grid-full container relative z-10 flex h-full items-end justify-center py-8 tablet:py-16">
          <div className="col-span-6 flex flex-col gap-8 text-center text-base-light tablet:col-span-6 tablet:col-start-4">
            <p className="font-display text-display-xs tablet:text-display-s">
              “Eterna Prometida se caracteriza por buscar la sofisticación en
              cada paso, y <em>crear emoción en cada momento</em>”.
            </p>
            <p className="font-caption font-medium">
              Mª Fernanda Pastor Caballero, Directora de la Firma
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
