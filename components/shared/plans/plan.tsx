import CardPlan from "@components/shared/plans/card-plan";
import PlanForm from "./form";

interface Props {
  name: string;
  onlinePrice?: number;
  inPersonPrice?: number;
  className: string;
  title: React.ReactNode;
  description: React.ReactNode;
  includes: React.ReactNode;
}

export default function Plan({
  name,
  onlinePrice,
  inPersonPrice,
  className,
  title,
  description,
  includes,
}: Props) {
  return (
    <CardPlan
      className={className}
      grow
      title={title}
      description={description}
      includes={includes}
      form={
        <PlanForm
          name={name}
          onlinePrice={onlinePrice}
          inPersonPrice={inPersonPrice}
        />
      }
    ></CardPlan>
  );
}
