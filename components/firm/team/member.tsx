import Arc from "@components/core/arc";
import { Image } from "@unpic/react";

interface Props {
  firstname: string;
  lastname: string;
  role: string;
  className?: string;
  picture: string;
  arcInverted?: boolean;
}

export default function Member({
  firstname,
  lastname,
  role,
  className,
  picture,
  arcInverted,
}: Props) {
  return (
    <div
      className={`flex w-full flex-col items-center justify-start gap-8 ${className} `}
    >
      <Arc inverted={arcInverted} className="w-full">
        <Image
          alt={`${firstname} ${lastname}`}
          className="rounded"
          src={picture}
          aspectRatio={280 / 372}
          width={768}
          sizes="(min-width: 1280px) 320px, (min-width: 768px) 600px, 280px"
        />
      </Arc>
      <div className="flex flex-col items-center justify-start gap-2 max-tablet:px-4">
        <div className="text-center font-caption font-medium text-primary">
          {role}
        </div>
        <p className="text-center font-display text-display-2xs text-primary desktop:text-display-xs">
          <em>{firstname}</em>
          <br />
          {lastname}
        </p>
      </div>
    </div>
  );
}
