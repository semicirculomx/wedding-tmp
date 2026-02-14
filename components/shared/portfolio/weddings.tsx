import clsx from "clsx";
import { Portfolio_Post } from "tina/__generated__/types";
import Wedding from "./wedding";

interface Props {
  weddings: Portfolio_Post[];
  className?: string;
}

export default function Weddings({ weddings, className }: Props) {
  return (
    <ul className={clsx(["items-center", className])}>
      {weddings.map((wedding) => (
        <Wedding
          key={wedding.id}
          title={wedding.title}
          couple={wedding.couple}
          image={{
            src: wedding.mainPicture?.src ?? "",
            alt: wedding.mainPicture?.alt ?? wedding.couple ?? undefined,
          }}
          href={`/portfolio/${wedding._sys.filename}`}
        />
      ))}
    </ul>
  );
}
