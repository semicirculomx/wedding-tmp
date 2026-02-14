interface Props {
  className?: string;
  onClick?: () => void;
}

export default function Hamburger({ className, onClick }: Props) {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      onClick={onClick}
    >
      <path d="M11 16H29" stroke="currentColor" strokeLinecap="round" />
      <path d="M11 24H29" stroke="currentColor" strokeLinecap="round" />
    </svg>
  );
}
