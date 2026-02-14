import Link from "next/link";
import MenuItemWrapper from "./menu-item-wrapper";

interface Props {
  href: string;
  children: React.ReactNode;
}

export default function MenuItem({ href, children }: Props) {
  return (
    <MenuItemWrapper href={href}>
      <Link className="flex flex-1 items-center" href={href}>
        {children}
      </Link>
    </MenuItemWrapper>
  );
}
