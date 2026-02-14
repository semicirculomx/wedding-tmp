import clsx from "clsx";

interface Props {
  className?: string;
  children: React.ReactNode;
}

export default function FormItem({ className, children }: Props) {
  return (
    <div className={clsx("group flex w-full flex-col", className)}>
      {children}
    </div>
  );
}
