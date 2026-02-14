import { Portfolio_Post } from "tina/__generated__/types";
import Weddings from "./weddings";

interface Props {
  weddings: Portfolio_Post[];
  children: React.ReactNode;
}

export default function Portfolio({ weddings, children }: Props) {
  return (
    <section className="py-section">
      <div className="container">
        <div className="tablet:grid-full">{children}</div>
        <Weddings
          className="tablet:grid-full mt-20 hidden"
          weddings={weddings}
        />
      </div>
      <Weddings
        className="no-scrollbar mt-16 flex space-x-4 overflow-x-auto px-8 tablet:hidden"
        weddings={weddings}
      />
    </section>
  );
}
