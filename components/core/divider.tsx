import clsx from "clsx";

interface Props {
  className?: string;
}

export default function Divider({ className }: Props) {
  return (
    <div className={clsx(["container mx-auto"], className)}>
      <hr className="border-primary/10" />
    </div>
  );
}
