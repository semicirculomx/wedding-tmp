import clsx from "clsx";

interface Props {
  inverted?: boolean;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}

export default function Arc({
  inverted,
  disabled,
  className,
  children,
}: Props) {
  let roundedClass = "";
  if (!disabled) {
    if (inverted) {
      roundedClass = "rounded-b-full";
    } else {
      roundedClass = "rounded-t-full";
    }
  }

  return (
    <div className={clsx(["overflow-hidden", roundedClass, className])}>
      {children}
    </div>
  );
}
