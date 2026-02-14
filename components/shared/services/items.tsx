import { ServicesSection } from "@interfaces/services-section";
import Service from "./service";

type Props = ServicesSection;

export default function Items({
  the_total_experience,
  the_wedding_day,
  the_wedding_essence,
  wedding_coaching,
  wedding_mentoring,
}: Props) {
  return (
    <>
      <Service
        {...the_wedding_essence}
        className="col-span-3 col-start-2"
        serviceUrl="/the-wedding-essence"
      />
      <Service
        {...the_total_experience}
        className="col-span-4 col-start-5"
        serviceUrl="/the-total-experience"
      />
      <Service
        {...the_wedding_day}
        className="col-span-3 col-start-9"
        serviceUrl="/the-wedding-day"
      />
      <Service
        {...wedding_coaching}
        className="col-span-3 col-start-4 self-start"
        serviceUrl="/wedding-coaching"
      />
      <Service
        {...wedding_mentoring}
        className="col-span-3 col-start-7 self-start"
        serviceUrl="/wedding-mentoring"
      />
    </>
  );
}
