interface Props {
  type?: "check" | "more";
  children: React.ReactNode;
}

export default function ItemList({ type = "check", children }: Props) {
  return (
    <li className="font-text flex text-body-xs">
      <img
        className="mr-2 h-4 rounded-full bg-beige-light text-primary"
        src={`/icons/${type}.svg`}
        alt={type}
        width="16"
        height="16"
      />
      <span className="text-left">{children}</span>
    </li>
  );
}
