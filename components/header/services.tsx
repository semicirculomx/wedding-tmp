import Divider from "@components/core/divider";
import Link from "next/link";

interface Props {
  className?: string;
}

export default function Services({ className }: Props) {
  return (
    <div className={className}>
      <div className="max-w space-y-8 rounded-b bg-beige-light p-8 text-left">
        <div>
          <div className="font-text text-body-xs font-semibold text-primary/60">
            Para parejas
          </div>
          <Divider className="!px-0 py-4" />
          <Link
            href="/the-total-experience"
            className="flex flex-1 flex-col gap-2 pb-6"
          >
            <div className="font-text text-body-s font-semibold text-primary/80">
              The Total Experience
            </div>
            <div className="font-body text-body-xs text-primary/60">
              Vuestra boda de principio a fin
            </div>
          </Link>
          <Link
            href="/the-wedding-essence"
            className="flex flex-1 flex-col gap-2 pb-6"
          >
            <div className="font-text text-body-s font-semibold text-primary/80">
              The Wedding Essence
            </div>
            <div className="font-body text-body-xs text-primary/60">
              Conceptualización creativa y diseño del día B
            </div>
          </Link>
          <Link
            href="/the-wedding-day"
            className="flex flex-1 flex-col gap-2 pb-6"
          >
            <div className="font-text text-body-s font-semibold text-primary/80">
              The Wedding Day
            </div>
            <div className="font-body text-body-xs text-primary/60">
              Servicio de coordinación y planificación al detalle del día B
            </div>
          </Link>
          <Link
            href="/wedding-coaching"
            className="flex flex-1 flex-col gap-2 pb-6"
          >
            <div className="font-text text-body-s font-semibold text-primary/80">
              Wedding Coaching
            </div>
            <div className="font-body text-body-xs text-primary/60">
              Servicio de asesorías para novios
            </div>
          </Link>
        </div>
        <div>
          <div className="font-text text-body-xs font-semibold text-primary/60">
            Para profesionales
          </div>
          <Divider className="!px-0 py-4" />
          <Link
            href="/wedding-mentoring"
            className="flex flex-1 flex-col gap-2"
          >
            <div className="font-text text-body-s font-semibold text-primary/80">
              Wedding Mentoring
            </div>
            <div className="font-body text-body-xs text-primary/60">
              Servicio de asesorías para profesionales
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
