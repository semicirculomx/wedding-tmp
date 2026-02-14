interface Props {
  name: string;
  label: string;
  value: string;
  price: number;
  id: string;
}

export default function Radio({
  name,
  label,
  value,
  price,
  id,
  ...props
}: Props) {
  return (
    <div className="flex items-center p-4">
      <input
        type="radio"
        id={id}
        name={name}
        value={value}
        className="peer cursor-pointer accent-primary"
        {...props}
      />
      <label
        htmlFor={id}
        className="font-text flex w-full cursor-pointer items-center justify-between pl-2 text-body-s text-primary/60 transition peer-checked:text-primary peer-hover:text-primary"
      >
        {label}
        <span className="font-display text-display-2xs">{price} €</span>
      </label>
    </div>
  );
}
