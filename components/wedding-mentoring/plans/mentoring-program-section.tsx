interface Props {
  duration: string;
  description: string;
  title: React.ReactNode;
}

export default function MentoringProgramSection({
  duration,
  description,
  title,
}: Props) {
  return (
    <li className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <div className="font-display text-display-2xs text-primary">
          {title}
        </div>
        <div className="font-text text-body-xs text-primary/60">{duration}</div>
      </div>
      <div className="font-text text-body-xs text-primary/80">
        {description}
      </div>
    </li>
  );
}
