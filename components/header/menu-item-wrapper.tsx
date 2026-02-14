"use client";

import clsx from "clsx";
import { usePathname } from "next/navigation";

interface Props {
  children: React.ReactNode;
  active?: boolean;
  href?: string;
}

export default function MenuItemWrapper({ children, href, active }: Props) {
  const pathname = usePathname();
  const isActive = href?.startsWith(pathname ?? "") && pathname !== "/";

  return (
    <li className="group flex h-[72px] flex-col items-center justify-between">
      {children}
      <div
        className={clsx([
          "h-[1px] w-0 bg-primary transition-all group-hover:w-full",
          { "w-full": isActive || active },
        ])}
      ></div>
    </li>
  );
}
