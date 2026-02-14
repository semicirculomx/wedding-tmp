import VisualEdit from "@components/core/visual-edit";
import { OpinionsSection } from "@interfaces/opinions-section";

type Props = {} & NonNullable<OpinionsSection["opinions"]>[number];

export default function OpinionsItem(props: Props) {
  return (
    <div className="col-span-4 flex flex-col gap-16 border-l border-primary/10 pl-8 max-tablet:w-[250px] max-tablet:min-w-[250px]">
      <div className="flex items-center justify-start gap-6">
        <VisualEdit
          className="rounded-full object-cover"
          type="image"
          width={48}
          height={64}
          data={props}
          field="photo.src"
          altField="photo.alt"
        />
        <div className="flex flex-col justify-start gap-1">
          <VisualEdit
            type="string"
            className="font-display text-display-2xs italic text-primary"
            data={props}
            field="couple"
          />
          <VisualEdit
            className="font-caption font-medium text-primary/80"
            data={props}
            field="date"
            type="string"
          />
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <VisualEdit
          className="font-display text-display-xs italic text-primary"
          data={props}
          field="title"
          type="string"
        />
        <VisualEdit
          className="text-left font-body text-body-s text-primary/80"
          data={props}
          field="body"
          type="string"
        />
      </div>
    </div>
  );
}
