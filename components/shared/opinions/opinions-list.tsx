import { OpinionsSection } from "@interfaces/opinions-section";
import Item from "./opinions-item";

type Props = {
  class?: string;
  items: OpinionsSection["opinions"];
};

export default function OpinionsList({ class: className, items }: Props) {
  if (!items) {
    return null;
  }

  return (
    <div className={className}>
      {items.map((item) => (
        <Item key={item.title} {...item} />
      ))}
    </div>
  );
}
