"use client";

import Button from "@components/core/button";
import bookService from "@utils/book-service";
import Radio from "../../wedding-coaching/plans/radio";

interface Props {
  name: string;
  onlinePrice?: number;
  inPersonPrice?: number;
}

export default function PlanForm({ name, onlinePrice, inPersonPrice }: Props) {
  const inputName = `mode-for-${name}`;

  const handleOnSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const mode = formData.get(inputName) as string;

    bookService({
      plan: name,
      mode: mode,
    });
  };

  return (
    <form onSubmit={handleOnSubmit} method="post" action="">
      <div className="flex w-full flex-col divide-y divide-primary/10 rounded border border-primary/10">
        {onlinePrice && (
          <Radio
            id={`${name}-online`}
            name={inputName}
            value={`online`}
            label="Online"
            price={onlinePrice}
          />
        )}
        {inPersonPrice && (
          <Radio
            id={`${name}-in-person`}
            name={inputName}
            value={`in-person`}
            label="Presencial*"
            price={inPersonPrice}
          />
        )}
      </div>
      {inPersonPrice && (
        <p className="font-text pt-4 text-body-xs text-primary/60">
          *En nuestra oficina (C/ Gran Vía del Escultor Francisco Salzillo, 13,
          1º Izq, Murcia)
        </p>
      )}
      <div className="mt-6 flex w-full justify-end">
        <Button as="button" type="submit">
          Reservar ahora
        </Button>
      </div>
    </form>
  );
}
