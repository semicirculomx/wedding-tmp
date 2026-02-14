interface Props {
  className?: string;
  onClick?: () => void;
}

export default function HamburgerClose({ className, onClick }: Props) {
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
      <path d="M15 15L25 25.0002" stroke="currentColor" strokeLinecap="round" />
      <path d="M15 25L25 15" stroke="currentColor" strokeLinecap="round" />
    </svg>
  );
}
