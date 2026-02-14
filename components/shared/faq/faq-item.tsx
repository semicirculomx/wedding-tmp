import VisualEdit from "@components/core/visual-edit";
import { FaqSection } from "@interfaces/faq-section";
import clsx from "clsx";
import { useState } from "react";
import { Collapse } from "react-collapse";

interface Props {
  question: FaqSection["questions"][number]["question"];
  answer: FaqSection["questions"][number]["answer"];
  index: number;
}

export default function FaqItem({ index, ...data }: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <li className="group flex gap-4 border-b border-primary/10 py-6">
      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-base-light font-caption font-medium">
        {index + 1}
      </div>
      <div className="flex flex-1 flex-col">
        <button
          className={clsx("text-start transition group-hover:opacity-100", {
            "opacity-100": expanded,
            "opacity-40": !expanded,
          })}
          type="button"
          onClick={() => setExpanded(!expanded)}
        >
          <h3 className="font-display text-display-xs text-primary">
            <VisualEdit data={data} field="question" type="string" />
          </h3>
        </button>
        <Collapse isOpened={expanded}>
          <p className="answer flex flex-col font-body text-body-s text-primary/80">
            <span className="pt-4">
              <VisualEdit data={data} field="answer" type="string" />
            </span>
          </p>
        </Collapse>
      </div>
      <button
        className={clsx("h-4 w-4 py-2 transition group-hover:opacity-100", {
          "opacity-100": expanded,
          "opacity-40": !expanded,
        })}
        onClick={() => setExpanded(!expanded)}
        type="button"
      >
        {expanded && (
          <img src="/icons/plus.svg" width={16} height={16} alt="open" />
        )}
        {!expanded && (
          <img src="/icons/minus.svg" width={16} height={16} alt="close" />
        )}
      </button>
    </li>
  );
}
