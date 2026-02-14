import Divider from "@components/core/divider";
import clsx from "clsx";

interface Props {
  title: React.ReactNode;
  description: React.ReactNode;
  includes: React.ReactNode;
  form: React.ReactNode;
  grow?: boolean;
  className?: string;
}

export default function CardPlan({
  title,
  description,
  includes,
  grow = false,
  className,

  form,
}: Props) {
  return (
    <div
      className={clsx([
        "bg-white col-span-5 flex flex-col rounded bg-base-light p-12",
        className,
      ])}
    >
      <h3 className="pb-6 font-display text-display-s">{title}</h3>
      <p className="font-text text-body-s">{description}</p>
      <Divider className="!px-0 py-6" />
      <p className="font-text pb-6 text-body-s">El servicio incluye:</p>
      <ul className="space-y-4">{includes}</ul>
      <div className={clsx(["min-h-8", { "flex-1": grow }])}></div>
      {form}
    </div>
  );
}
