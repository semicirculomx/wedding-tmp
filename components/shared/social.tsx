import clsx from "clsx";

interface Props {
  className?: string;
}

export default function Social({ className }: Props) {
  return (
    <div
      className={clsx(["flex items-center justify-center gap-4", className])}
    >
      <a
        target="_blank"
        className="opacity-60 transition-opacity hover:opacity-100"
        href="https://www.instagram.com/eternaprometida/"
      >
        <img
          height={24}
          width={24}
          src="/icons/instagram.svg"
          alt="Instagram"
        />
      </a>
      <a
        target="_blank"
        className="opacity-60 transition-opacity hover:opacity-100"
        href="https://www.facebook.com/EternaPrometida/"
      >
        <img height={24} width={24} src="/icons/facebook.svg" alt="Facebook" />
      </a>
      <a
        target="_blank"
        className="opacity-60 transition-opacity hover:opacity-100"
        href="https://www.tiktok.com/@eternaprometida"
      >
        <img height={24} width={24} src="/icons/tiktok.svg" alt="TikTok" />
      </a>
    </div>
  );
}
