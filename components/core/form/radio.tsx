import { forwardRef } from "react";

interface Props {
  id: string;
  name: string;
  value: string;
  [key: string]: any;
}

function Radio(
  { id, name, value, ...props }: Props,
  ref: React.Ref<HTMLInputElement>,
) {
  return (
    <div>
      <input
        ref={ref}
        type="radio"
        id={id}
        name={name}
        value={value}
        className="peer hidden"
        {...props}
      />
      <label
        htmlFor={id}
        className="block cursor-pointer rounded-full border border-primary/10 p-2 font-body text-body-xs font-semibold leading-[7px] text-primary/60 transition-all duration-200 hover:border-[transparent] hover:bg-primary/10 hover:text-primary peer-checked:border-[transparent] peer-checked:bg-primary/10 peer-checked:text-primary"
      >
        {value}
      </label>
    </div>
  );
}

export default forwardRef(Radio);
