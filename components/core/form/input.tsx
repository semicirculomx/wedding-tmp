import clsx from "clsx";
import {
  forwardRef,
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & { as?: "input" };
type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  as?: "textarea";
};

export type Props = InputProps | TextareaProps;

function Input(
  { as = "input", className, ...props }: Props,
  ref: React.Ref<HTMLInputElement | HTMLTextAreaElement>,
) {
  const classList = clsx([
    "w-full border-b border-primary/10 bg-[transparent] pb-4 pt-2 font-body text-body-m outline-none group-focus-within:border-primary/60 group-hover:border-primary/60",
    as !== "textarea" ? "leading-[11px]" : "",
    className,
  ]);

  switch (as) {
    case "input":
      return (
        <input
          ref={ref as React.Ref<HTMLInputElement>}
          className={classList}
          {...(props as InputProps)}
        />
      );
    case "textarea":
      return (
        <textarea
          ref={ref as React.Ref<HTMLTextAreaElement>}
          className={classList}
          rows={3}
          {...(props as TextareaProps)}
        />
      );
  }
}

export default forwardRef(Input);
