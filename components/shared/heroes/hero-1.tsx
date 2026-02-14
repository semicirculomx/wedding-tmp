import { Image } from "@unpic/react";

interface Props {
  imageSrc: string;
  imageAlt?: string | null;
  children: React.ReactNode;
}

export default function Hero1({ imageSrc, imageAlt, children }: Props) {
  const resolvedAlt = imageAlt ?? "";

  return (
    <section className="grid-full pb-8 pt-[90px] max-tablet:container max-tablet:gap-y-8 tablet:h-svh tablet:pr-4">
      <div className="z-10 col-span-6 self-end max-tablet:row-start-2 tablet:p-20">
        {children}
      </div>
      <div className="col-span-5 col-start-2 h-[40vh] max-h-full max-tablet:row-start-1 tablet:col-start-8 tablet:h-[calc(100svh_-_104px)]">
        <Image
          alt={resolvedAlt}
          src={imageSrc}
          priority
          layout="fullWidth"
          className="max-h-full rounded"
        />
      </div>
    </section>
  );
}
