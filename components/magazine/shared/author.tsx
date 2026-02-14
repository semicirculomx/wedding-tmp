import VisualEdit from "@components/core/visual-edit";
import clsx from "clsx";

interface Props {
  author: {
    name: string;
    picture: {
      src: string;
      alt?: string | null;
    };
  };
  publishDate: string;
  lectureTime: string;
  className?: string;
}

export default function Author({ className, ...props }: Props) {
  return (
    <div className={clsx(["flex gap-4", className])}>
      <VisualEdit
        type="image"
        className="h-12 w-8 rounded-full"
        data={props.author}
        field="picture.src"
        altField="picture.alt"
        width={32}
        height={48}
      />
      <div className="flex flex-col justify-center gap-2">
        <div className="font-text flex h-[10px] items-center text-body-s text-primary">
          <VisualEdit type="string" data={props.author} field="name" />
        </div>
        <div className="font-caption font-medium text-primary/60">
          <VisualEdit type="date" data={props} field="publishDate" />
          {" · "}
          <VisualEdit type="string" data={props} field="lectureTime" />
          {" min"}
        </div>
      </div>
    </div>
  );
}
