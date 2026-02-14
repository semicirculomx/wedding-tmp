import CoreActionBar from "@components/core/action-bar";

export default function ContactActionBar() {
  return (
    <CoreActionBar>
      <div className="flex h-16 items-center justify-around divide-primary/10">
        <div className="flex h-full flex-col items-center justify-center gap-2 font-body text-body-s leading-[10px] text-primary/80 tablet:basis-1/2 tablet:flex-row tablet:gap-1">
          Llámanos
          <a href="tel:+34676280398" className="font-semibold">
            +34 676 280 398
          </a>
        </div>
        <div className="h-full w-px bg-primary/10"></div>
        <div className="flex h-full flex-col items-center justify-center gap-2 border-primary/10 font-body text-body-s leading-[10px] text-primary/80 tablet:basis-1/2 tablet:flex-row tablet:gap-1">
          Escríbenos
          <a
            href="mailto:hola@eternaprometida.com"
            className="font-semibold text-secondary"
          >
            hola@eternaprometida.com
          </a>
        </div>
      </div>
    </CoreActionBar>
  );
}
