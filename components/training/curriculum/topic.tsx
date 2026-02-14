import VisualEdit from "@components/core/visual-edit";
import clsx from "clsx";
import { TrainingCurriculum } from "tina/__generated__/types";

interface Props {
  topic: TrainingCurriculum["list"][number];
  className: string;
  index: number;
}

export default function Topic({ topic, className, index }: Props) {
  const topicNumber = index + 1;

  return (
    <li className={clsx(["col-span-5 flex flex-col gap-8", className])}>
      <div className="flex flex-col gap-2">
        <div className="color-primary/80 font-caption text-caption">
          {`Tema ${topicNumber}`}
        </div>
        <div className="color-primary font-display text-display-xs">
          <VisualEdit data={topic} field="title" type="string" />
        </div>
      </div>
      <ul className="flex flex-col gap-6">
        {topic.sections.map((_, x) => (
          <li className="color-primary/80 flex gap-2" key={x}>
            <div className="flex h-[20px] w-[32px] shrink-0 items-center justify-center rounded bg-base-light font-caption text-caption">
              {`${topicNumber}.${x + 1}`}
            </div>
            <VisualEdit
              data={topic}
              field={`sections.${x}`}
              type="string"
              className="font-body text-body-m"
            />
          </li>
        ))}
      </ul>
    </li>
  );
}
