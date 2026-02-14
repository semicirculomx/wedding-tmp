import clsx from "clsx";

interface Props {
  isVisible: boolean;
  className?: string;
}

export default function FormSuccess({ isVisible, className }: Props) {
  return isVisible ? (
    <div
      className={clsx(
        "flex w-full flex-col items-center justify-center gap-8 bg-beige-light",
        className,
      )}
    >
      <img
        src="/icons/check-light.svg"
        alt="Check"
        className="h-8 w-8 rounded-full bg-secondary p-1"
      />
      <div className="flex flex-col gap-2 text-center text-primary">
        <div className="font-display text-display-2xs italic">¡Perfecto!</div>
        <div className="font-body text-body-s">
          {`En breve nos pondremos en contacto contigo :)`}
        </div>
      </div>
    </div>
  ) : (
    false
  );
}
